import express from 'express';
import {
  createProduct,
  getProducts,
  getProductById,
  updateProductById,
  deleteProductById,
  bulkCreateProducts
} from '../controllers/productController.js';
import { PRODUCT } from '../constants/routeConstant.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post(PRODUCT.add, protect, authorize(['admin']), createProduct);
router.post(PRODUCT.bulk_add, protect, authorize(['admin']), bulkCreateProducts);

router.get(PRODUCT.all, protect, authorize(['admin', 'user']), getProducts);
router.get(PRODUCT.by_id, protect, authorize(['admin', 'user']), getProductById);

router.put(PRODUCT.update_id, protect, authorize(['admin']), updateProductById);

router.delete(PRODUCT.delete_id, protect, authorize(['admin']), deleteProductById);

export default router;
