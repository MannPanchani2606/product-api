import express from 'express';
import { createOrder, stripeWebhook, getOrders, getInvoice } from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';
import { ORDER } from '../constants/routeConstant.js';

const router = express.Router();

router.post(ORDER.create, protect, createOrder);
router.post(ORDER.webhook, express.raw({ type: 'application/json' }), stripeWebhook);

router.get(ORDER.history, protect, getOrders);
router.get(ORDER.invoice, protect, getInvoice);

export default router;
