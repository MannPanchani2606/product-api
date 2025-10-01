import express from 'express';
import { generateInvoice } from '../controllers/invoiceController.js';
import { protect } from '../middleware/authMiddleware.js';
import { INVOICE } from '../constants/routeConstant.js';

const router = express.Router();

router.get(INVOICE.pdf, protect, generateInvoice);

export default router;
