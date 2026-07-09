import mongoose from 'mongoose';
import Cart from '../models/cart.model.js';
import Product from '../models/product.model.js';
import { AppError, validatePromoCode } from './promo.controller.js';
// import { AppError, validatePromoCode } from './promo.controller.js'; 


// Helper Function (Ab isme DB query nahi hogi)
const computeCartPricing = async (cart) => {
     let subtotal = 0;
     const populatedItems = [];

     for (const item of cart.items) {
          // Kyunki humne getCart me populate kar liya hai, 
          // item.productId ab ek actual Product object ban chuka hai.
          const product = item.productId;

          if (!product) {
               // Orphaned item — frontend ko bhejo taaki wo "no longer available" dikha sake
               populatedItems.push({
                    _id: item._id,
                    quantity: item.quantity,
                    product: null,
               });
               continue;
          }

          subtotal += product.new_price * item.quantity;

          // Frontend ko exactly wahi format do jo use chahiye ({ product, quantity })
          populatedItems.push({
               _id: item._id,
               quantity: item.quantity,
               product: product
          });
     }

     let discountAmt = 0;
     let promoCode = cart.appliedPromoCode || null;

     if (promoCode) {
          try {
               // Tumhari pehle banayi validatePromoCode API
               const result = await validatePromoCode(promoCode, subtotal);
               discountAmt = result.discountAmt;
          } catch {
               // Promo no longer valid — clear it quietly.
               cart.appliedPromoCode = null;
               await cart.save();
               promoCode = null;
               discountAmt = 0;
          }
     }

     return { items: populatedItems, subtotal, promoCode, discountAmt };
} 

// Main API
export const getCart = async (req, res) => {
     try {
          const userId = req.user.id;

          // 🔥 MAGIC YAHAN HAI: Ek hi query me Cart + Products le aao
          const cart = await Cart.findOne({ userId }).populate('items.productId');

          if (!cart || cart.items.length === 0) {
               return res.status(200).json({
                    success: true,
                    cartData: {
                         items: [],
                         subtotal: 0,
                         appliedPromoCode: null,
                         promoDiscountAmt: 0
                    }
               });
          }

          const pricing = await computeCartPricing(cart);

          // 🔥 Clean, Explicit, aur Frontend se matching Response
          return res.status(200).json({
               success: true,
               cartData: {
                    items: pricing.items,
                    subtotal: pricing.subtotal,
                    appliedPromoCode: pricing.promoCode,
                    promoDiscountAmt: pricing.discountAmt
               }
          });

     } catch (err) {
          console.error('getCart error:', err);
          res.status(500).json({ success: false, error: 'Failed to load cart' });
     }
};


// POST /api/cart/promo   body: { code }
export const applyPromoToCart = async (req, res) => {

     try {

          const userId = req.user.id;
          const { code } = req.body;

          if (!code) {
               return res.status(400).json({ success: false, error: 'Promo code is required' });
          }

          const cart = await Cart.findOne({ userId });
          if (!cart || cart.items.length === 0) {
               return res.status(400).json({ success: false, error: 'Cart is empty' });
          }

          let subtotal = 0;
          for (const item of cart.items) {
               const product = await Product.findById(item.productId);
               if (!product) continue;
               subtotal += product.new_price * item.quantity;
          }

          // Validate BEFORE saving — a rejected code should never get written
          // onto the cart.
          const { discountAmt, appliedPromoCode } = await validatePromoCode(code, subtotal);

          cart.appliedPromoCode = appliedPromoCode;
          await cart.save();

          res.status(200).json({ success: true, code: appliedPromoCode, discountAmt, subtotal });
     } catch (err) {
          if (err instanceof AppError) {
               return res.status(err.statusCode).json({ success: false, error: err.message });
          }
          console.error('applyPromoToCart error:', err);
          res.status(500).json({ success: false, error: 'Failed to apply promo code' });
     }
};


// DELETE /api/cart/promo 
export const removePromoFromCart = async (req, res) => {

     try {

          const userId = req.user.id;
          await Cart.findOneAndUpdate({ userId }, { $set: { appliedPromoCode: null } });
          res.status(200).json({ success: true });

     } catch (err) {

          console.error('removePromoFromCart error:', err);
          res.status(500).json({ success: false, error: 'Failed to remove promo code' });

     }

};



const MAX_QTY_PER_ITEM = 5; // ek product ki max quantity cart me

// ── ADD TO CART ──
export const addtocart = async (req, res) => {
     try {
          const userId = req.user.id;
          const { itemId } = req.body;

          // 1. Validation: itemId valid ObjectId hona chahiye
          if (!itemId || !mongoose.isValidObjectId(itemId)) {
               return res.status(400).json({ success: false, error: "Invalid or missing Product ID" });
          }

          // 2. (Recommended) Product actually exist karta hai ya nahi, DB me check karo
          const productExists = await Product.findById(itemId);
          if (!productExists) {
               return res.status(404).json({ success: false, error: "Product not found" });
          }

          let userCart = await Cart.findOne({ userId });

          if (!userCart) {
               userCart = new Cart({ userId, items: [] });
          }

          const itemIndex = userCart.items.findIndex(
               (item) => item.productId.toString() === itemId.toString()
          );

          if (itemIndex > -1) {
               // 3. Max quantity check — item pehle se hai
               if (userCart.items[itemIndex].quantity >= MAX_QTY_PER_ITEM) {
                    return res.status(400).json({
                         success: false,
                         error: `You can only add up to ${MAX_QTY_PER_ITEM} units of this item`,
                    });
               }
               userCart.items[itemIndex].quantity += 1;
          } else {
               // Naya item — seedha 1 se start, MAX_QTY_PER_ITEM se zyada ka sawaal hi nahi
               userCart.items.push({ productId: itemId, quantity: 1 });
          }

          await userCart.save();

          return res.status(200).json({ success: true, message: "Item added to cart", cart: userCart });
     } catch (error) {
          console.error("AddToCart Error:", error);
          return res.status(500).json({ success: false, error: "Internal Server Error" });
     }
};

// ── REMOVE ENTIRE ITEM FROM CART ──
export const removefromcart = async (req, res) => {
     try {
          const userId = req.user.id;
          const { itemId } = req.body;

          if (!itemId || !mongoose.isValidObjectId(itemId)) {
               return res.status(400).json({ success: false, error: "Invalid or missing Product ID" });
          }

          const userCart = await Cart.findOne({ userId });

          if (!userCart) {
               return res.status(404).json({ success: false, error: "Cart Not Found" });
          }

          const initialLength = userCart.items.length;

          userCart.items = userCart.items.filter(
               (item) => item.productId.toString() !== itemId.toString()
          );

          if (userCart.items.length === initialLength) {
               return res.status(404).json({ success: false, error: "Item not found in your cart" });
          }

          await userCart.save();
          return res.status(200).json({ success: true, message: "Item completely removed from cart", cart: userCart });
     } catch (error) {
          console.error("RemoveFromCart Error:", error);
          return res.status(500).json({ success: false, error: "Internal Server Error" });
     }
};

// ── UPDATE QUANTITY (increment / decrement) ──
export const updateQuantity = async (req, res) => {
     try {
          const userId = req.user.id;
          const { itemId, action } = req.body;

          // 1. itemId validation (pehle missing tha)
          if (!itemId || !mongoose.isValidObjectId(itemId)) {
               return res.status(400).json({ success: false, error: "Invalid or missing Product ID" });
          }

          // 2. action validation (pehle missing tha — warna galat value silently ignore ho rahi thi)
          if (!["increment", "decrement"].includes(action)) {
               return res.status(400).json({ success: false, error: "Action must be 'increment' or 'decrement'" });
          }

          const userCart = await Cart.findOne({ userId });

          if (!userCart) {
               return res.status(404).json({ success: false, error: "Cart Not Found" });
          }

          const item = userCart.items.find(
               (item) => item.productId.toString() === itemId.toString()
          );

          if (!item) {
               return res.status(404).json({ success: false, error: "Item not found in cart" });
          }

          if (action === "increment") {
               // 3. Max quantity check
               if (item.quantity >= MAX_QTY_PER_ITEM) {
                    return res.status(400).json({
                         success: false,
                         error: `You can only add up to ${MAX_QTY_PER_ITEM} units of this item`,
                    });
               }
               item.quantity += 1;
          } else if (action === "decrement") {
               if (item.quantity > 1) {
                    item.quantity -= 1;
               } else {
                    userCart.items = userCart.items.filter(
                         (item) => item.productId.toString() !== itemId.toString()
                    );
               }
          }

          await userCart.save();
          return res.status(200).json({ success: true, cart: userCart });
     } catch (err) {
          console.error("Update Quantity Error:", err);
          return res.status(500).json({ success: false, error: "Internal Server Error" });
     }
};