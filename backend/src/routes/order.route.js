
import express from 'express';
import { placeOrder, getUserOrders, getSingleOrder, getAllOrders, updateOrder, deleteOrder, addDummyOrder, getOrder, cancelOrder } from '../controllers/order.controller.js';
import fetchUser from '../middleware/fetchUser.js'; // Clean and centralized
import Order from '../models/order.model.js';
import mongoose from 'mongoose';
import fetchAdmin from '../middleware/fetchAdmin.js';
import readOnlyGuard from '../middleware/readOnlyGuard.js';

const router = express.Router();

// ── Admin Routes ────────────────────────────────────────────────────────────────────
 
 
// ── 1. GET ALL ORDERS ──
router.get('/allorders', fetchAdmin, getAllOrders);

// ── 2. UPDATE ORDER STATUS & PAYMENT ──
router.put('/update/:id', fetchAdmin, readOnlyGuard, updateOrder);

// ── 3. DELETE ORDER ──
router.delete('/delete/:id', fetchAdmin, readOnlyGuard, deleteOrder);

// ── (Optional) CREATE DUMMY ORDER FOR TESTING ──
router.post('/add-dummy', fetchAdmin, readOnlyGuard, addDummyOrder);




// ── Client Routes ────────────────────────────────────────────────────────────────────


// Place a new order  →  POST /orders/place
router.post('/place', fetchUser, placeOrder);

// PATCH /api/orders/:id/cancel
router.patch('/:id/cancel', fetchUser, cancelOrder);

// Get all orders for logged-in user  →  GET /orders/myorders
router.get('/myorders', fetchUser, getUserOrders);

// Get single order by orderId  →  GET /orders/:orderId
router.get('/:orderId', fetchUser, getSingleOrder);

// router.get('/:id', getOrder);


export default router;