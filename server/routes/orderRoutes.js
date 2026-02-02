import express from 'express';
import { getOrders, getOrderById, createOrder, updateOrderStatus, getTopSellers } from '../controllers/orderController.js';

const router = express.Router();

router.get('/', getOrders);
router.get('/top-sellers', getTopSellers);
router.get('/:id', getOrderById);
router.post('/', createOrder);
router.patch('/:id/status', updateOrderStatus);

export default router;
