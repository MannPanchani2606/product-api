import dotenv from 'dotenv';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Stripe from 'stripe';

dotenv.config();

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is missing in .env');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Create order and payment intent
const createOrder = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) return res.status(400).json({ message: 'Cart is empty' });

    const totalAmount = cart.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

    // Create Stripe payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: totalAmount * 100,
      currency: 'usd',
    });

    // Create order in DB
    const order = await Order.create({
      user: req.user._id,
      items: cart.items.map(i => ({ product: i.product._id, quantity: i.quantity, price: i.product.price })),
      totalAmount,
      paymentIntentId: paymentIntent.id,
    });

    res.json({ clientSecret: paymentIntent.client_secret, orderId: order._id });
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.log(error);
    
  }
};


// Stripe webhook to update payment status
const stripeWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    const order = await Order.findOne({ paymentIntentId: paymentIntent.id });
    if (order) {
      order.status = 'paid';
      await order.save();
    }
  }

  res.json({ received: true });
};

// Get all orders for logged-in user
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.product');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Serve invoice PDF
import PDFDocument from "pdfkit";
const getInvoice = async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId).populate('items.product');
    if (!order) return res.status(404).json({ message: "Order not found" });

    const doc = new PDFDocument();
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename=invoice-${order._id}.pdf`);

    doc.fontSize(20).text("Invoice", { align: "center" });
    doc.moveDown();
    doc.text(`Order ID: ${order._id}`);
    doc.text(`Date: ${order.createdAt.toDateString()}`);
    doc.text(`Total Amount: $${order.totalAmount}`);
    doc.moveDown();

    order.items.forEach(item => {
      doc.text(`${item.product.title} - ${item.quantity} x $${item.price}`);
    });

    doc.end();
    doc.pipe(res);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export { createOrder, stripeWebhook, getOrders, getInvoice };
