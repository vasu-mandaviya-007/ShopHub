import express from "express";
import { addtocart, removefromcart, updateQuantity, getCart, applyPromoToCart, removePromoFromCart } from "../controllers/cart.controller.js";
import fetchUser from "../middleware/fetchUser.js"; // Direct import, no duplicate logic

const router = express.Router();

router.post("/addtocart", fetchUser, addtocart);
router.post("/removefromcart", fetchUser, removefromcart);
router.post("/updateQuantity", fetchUser, updateQuantity);
router.post("/getcartitem", fetchUser, getCart);
router.post('/apply-promo', fetchUser, applyPromoToCart); 
router.delete('/remove-promo', fetchUser, removePromoFromCart); 

export default router;    