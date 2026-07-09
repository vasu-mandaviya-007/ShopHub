import express from 'express';
import { createCheckoutSession, verifyStripePayment } from '../controllers/stripe.controller.js';
import fetchUser from '../middleware/fetchUser.js';


const router = express.Router();  

// Security ke liye route par fetchUser lagaya hai, taaki sirf logged-in user hi payment intent bana sake
router.post('/create-checkout-session', fetchUser, createCheckoutSession);

router.post('/verify-payment', fetchUser, verifyStripePayment);

export default router; 