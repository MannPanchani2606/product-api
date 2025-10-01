import express from 'express';
import { getCart, addToCart, removeFromCart } from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';
import { CART } from '../constants/routeConstant.js';

const router = express.Router();

router.get(CART.all, protect, getCart);

router.post(CART.add, protect, addToCart);
router.post(CART.remove, protect, removeFromCart);

export default router;
