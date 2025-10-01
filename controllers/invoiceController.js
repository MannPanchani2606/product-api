import PDFDocument from 'pdfkit';
import Order from '../models/Order.js';
import fs from 'fs';
import path from 'path';

// Generate invoice PDF
const generateInvoice = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId).populate('items.product').populate('user');
    if (!order) return res.status(404).json({ message: 'Order not found' });

    // PDF document
    const doc = new PDFDocument();
    const invoiceName = `invoice-${order._id}.pdf`;
    const invoicePath = path.join('invoices', invoiceName);

    // Ensure invoices folder exists
    if (!fs.existsSync('invoices')) fs.mkdirSync('invoices');

    const writeStream = fs.createWriteStream(invoicePath);
    doc.pipe(writeStream);

    // Invoice content
    doc.fontSize(20).text('Invoice', { underline: true });
    doc.text(`Order ID: ${order._id}`);
    doc.text(`Customer: ${order.user.name} (${order.user.email})`);
    doc.text(`Date: ${new Date().toLocaleDateString()}`);
    doc.moveDown();

    doc.text('Products:');
    order.items.forEach(item => {
      doc.text(`${item.product.title} - ${item.quantity} x $${item.price} = $${item.quantity * item.price}`);
    });

    doc.moveDown();
    doc.text(`Total Amount: $${order.totalAmount}`);
    doc.text(`Status: ${order.status}`);

    doc.end();

    // Return PDF download
    writeStream.on('finish', () => {
      res.download(invoicePath, invoiceName);
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { generateInvoice };