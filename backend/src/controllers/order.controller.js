import Order from '../models/order.model.js';
import Cart from '../models/cart.model.js';
import PromoCode from '../models/promo-code.model.js';
import Address from "../models/address.model.js";
import Product from "../models/product.model.js";
import mongoose from 'mongoose';
import Settings from '../models/settings.model.js';
import { validatePromoCode } from './promo.controller.js';

const generateOrderId = () => {
    const ts = Date.now().toString(36).toUpperCase();
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `ORD-${ts}-${rand}`;
};

// Small helper so we can distinguish "expected" errors (400/409, shown to
// user) from genuine server errors (500, generic message only) in one catch block.
class AppError extends Error {
    constructor(message, statusCode = 400) {
        super(message);
        console.log(message);

        this.statusCode = statusCode;
    }
}

const placeOrder = async (req, res) => {
    // 🔧 FIX: pehle poore function ka koi top-level try/catch nahi tha
    // (upar `// try {` comment out thi). Iska matlab agar shippingAddressId
    // galat format ka ObjectId hota, ya Settings/Address lookup fail hota,
    // to ye uncaught error ban ke request hang/crash kar sakta tha.
    try {
        const userId = req.user.id;
        const { shippingAddressId, payment, idempotencyKey } = req.body;

        if (!idempotencyKey) {
            return res.status(400).json({ success: false, error: 'Missing idempotency key' });
        }

        // 🔧 FIX: shippingAddressId ka ObjectId format validate nahi ho raha tha,
        // isse mongoose CastError uncaught throw hota
        if (!shippingAddressId || !mongoose.isValidObjectId(shippingAddressId)) {
            return res.status(400).json({ success: false, error: 'Invalid or missing shipping address' });
        }

        if (!payment?.method || !['cod', 'stripe'].includes(payment.method)) {
            return res.status(400).json({ success: false, error: 'Invalid payment method' });
        }

        // 🔧 FIX: idempotency check ab userId se scoped hai, taaki agar kabhi
        // dusre user ka idempotencyKey collide ho jaye to unka order kabhi
        // wapas na mile
        const existingOrder = await Order.findOne({ idempotencyKey, userId });
        if (existingOrder) {
            return res.status(200).json({
                success: true,
                orderId: existingOrder._id,
                total: existingOrder.pricing.total,
                alreadyProcessed: true,
            });
        }

        const address = await Address.findOne({ _id: shippingAddressId, userId });
        if (!address) {
            return res.status(400).json({ success: false, error: 'Invalid shipping address' });
        }

        const settings = await Settings.findOne();
        const storeData = settings?.store || {};

        const TAX_RATE_PERCENT = storeData.taxRate ?? 18;
        const FREE_SHIPPING_THRESHOLD = storeData.freeShipAmt ?? 999;
        const MIN_ORDER_AMOUNT = storeData.minOrderAmt ?? 0;
        const SHIPPING_FEE = storeData.shippingFee ?? 50;
        const COD_HANDLING_FEE = 29;

        const session = await mongoose.startSession();

        try {
            session.startTransaction();

            const cart = await Cart.findOne({ userId }).session(session);

            if (!cart || cart.items.length === 0) {
                throw new AppError("Cart is empty", 400);
            }

            let subtotal = 0;
            let mrpTotal = 0;
            const orderItems = [];

            for (const cartItem of cart.items) {
                const product = await Product.findById(cartItem.productId).session(session);

                if (!product) {
                    throw new AppError('One of the items in your cart is no longer available', 400);
                }

                if (product.stock < cartItem.quantity) {
                    throw new AppError(`${product.name} only has ${product.stock} left in stock`, 400);
                }

                orderItems.push({
                    productId: product._id,
                    name: product.name,
                    image: product.image,
                    category: product.category,
                    price: product.new_price,
                    mrp: product.old_price ?? product.new_price,
                    quantity: cartItem.quantity,
                });

                subtotal += product.new_price * cartItem.quantity;
                mrpTotal += (product.old_price ?? product.new_price) * cartItem.quantity;

                const decrementResult = await Product.updateOne(
                    { _id: product._id, stock: { $gte: cartItem.quantity } },
                    { $inc: { stock: -cartItem.quantity } },
                    { session }
                );

                if (decrementResult.matchedCount === 0) {
                    throw new AppError(`${product.name} just went out of stock`, 409);
                }
            }

            if (subtotal < MIN_ORDER_AMOUNT) {
                throw new AppError(`Minimum order amount must be ₹${MIN_ORDER_AMOUNT}`, 400);
            }

            let discountAmt = 0;
            let appliedPromoCode = '';

            if (cart.appliedPromoCode) {
                const result = await validatePromoCode(cart.appliedPromoCode, subtotal, session);
                // 🔧 FIX: discount kabhi bhi subtotal se zyada nahi honi chahiye,
                // warna total negative ja sakta hai
                discountAmt = Math.min(result.discountAmt, subtotal);
                appliedPromoCode = result.appliedPromoCode;
                await PromoCode.updateOne(
                    { _id: result.promo._id },
                    { $inc: { usedCount: 1 } },
                    { session }
                );
            }
 
            const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
            const codFee = payment.method === 'cod' ? COD_HANDLING_FEE : 0;
            
            const discountedSubtotal = subtotal - discountAmt;

            // Reverse Tax Calculation — tax discountedSubtotal me already included hai
            const taxRateMultiplier = 1 + (TAX_RATE_PERCENT / 100);
            const taxAmount = Math.round(discountedSubtotal - (discountedSubtotal / taxRateMultiplier));

            const total = discountedSubtotal + shippingFee + codFee;

            const orderId = generateOrderId();
            const [order] = await Order.create(
                [
                    {
                        userId, 
                        orderId,
                        items: orderItems,
                        shipping: address.toObject ? address.toObject() : address,
                        payment: { method: payment.method, status: 'Pending' },
                        pricing: {
                            mrptotal: mrpTotal,
                            mrpDiscount: mrpTotal - subtotal,
                            subtotal,
                            discountAmt,
                            promoCode: appliedPromoCode,
                            taxAmount,
                            taxRate: TAX_RATE_PERCENT,
                            shippingFee,
                            codFee,
                            total,
                        },
                        idempotencyKey,
                        status: payment.method === 'cod' ? 'Processing' : 'Pending',
                    },
                ],
                { session }
            );

            if (payment.method === 'cod') {
                cart.items = [];
                cart.appliedPromoCode = null; // 🔧 FIX: promo bhi clear karo, warna next order pe reuse ho jayega
                await cart.save({ session });
            }

            await session.commitTransaction();

            return res.status(200).json({
                success: true,
                orderId: order._id,
                message: 'Order placed successfully',
                total: order.pricing.total,
            });

        } catch (err) {
            // 🔧 FIX: abortTransaction khud fail ho sakta hai (e.g. transaction
            // already ended) — usko try/catch me wrap kiya taaki original error
            // mask na ho
            try {
                await session.abortTransaction();
            } catch (abortErr) {
                console.error('abortTransaction failed:', abortErr);
            }

            if (err instanceof AppError) {
                return res.status(err.statusCode).json({ success: false, error: err.message });
            }

            console.error('placeOrder error:', err);
            return res.status(500).json({ success: false, error: 'Failed to place order' });

        } finally {
            session.endSession();
        }

    } catch (outerErr) {
        // Isse pehle wale validations (Address/Settings lookup, invalid
        // ObjectId, etc.) me se agar kuch throw ho, wo yahan safely catch hoga
        console.error('placeOrder error (pre-transaction):', outerErr);
        return res.status(500).json({ success: false, error: 'Failed to place order' });
    }
};


// const placeOrder = async (req, res) => {

//     // try {

//     const userId = req.user.id;
//     // const { items, shipping, payment, pricing } = req.body;
//     const { shippingAddressId, payment, promoCode, idempotencyKey } = req.body;


//     // if (!items?.length) return res.status(400).json({ success: false, error: 'Cart is empty' });
//     // if (!shipping) return res.status(400).json({ success: false, error: 'Shipping details missing' });
//     // if (!payment?.method) return res.status(400).json({ success: false, error: 'Payment method missing' });
//     // if (!pricing?.total) return res.status(400).json({ success: false, error: 'Pricing details missing' });

//     if (!idempotencyKey) {
//         return res.status(400).json({ success: false, error: 'Missing idempotency key' });
//     }
//     if (!shippingAddressId) {
//         return res.status(400).json({ success: false, error: 'Shipping address required' });
//     }
//     if (!payment?.method || !['cod', 'stripe'].includes(payment.method)) {
//         return res.status(400).json({ success: false, error: 'Invalid payment method' });
//     }


//     const existingOrder = await Order.findOne({ idempotencyKey });
//     if (existingOrder) {
//         return res.status(200).json({
//             success: true,
//             orderId: existingOrder._id,
//             total: existingOrder.pricing.total,
//             alreadyProcessed: true,
//         });
//     }

//     const address = await Address.findOne({ _id: shippingAddressId, userId });

//     if (!address) {
//         return res.status(400).json({ success: false, error: 'Invalid shipping address' });
//     }


//     const settings = await Settings.findOne();

//     // Fallback object in case DB is empty
//     const storeData = settings?.store || {};

//     // Extract exact fields from your schema
//     const TAX_RATE_PERCENT = storeData.taxRate ?? 18;
//     const FREE_SHIPPING_THRESHOLD = storeData.freeShipAmt ?? 999;
//     const MIN_ORDER_AMOUNT = storeData.minOrderAmt ?? 0;
//     const SHIPPING_FEE = storeData.shippingFee ?? 50; 


//     const session = await mongoose.startSession();

//     try {

//         session.startTransaction();

//         const cart = await Cart.findOne({ userId }).session(session);

//         if (!cart || cart.items.length === 0) {
//             throw new AppError("Cart is empty", 400);
//         }

//         let subtotal = 0;
//         let mrpTotal = 0;

//         const orderItems = [];

//         for (const cartItem of cart.items) {

//             const product = await Product.findById(cartItem.productId).session(session)

//             if (!product) {
//                 throw new AppError('One of the items in your cart is no longer available', 400);
//             }

//             if (product.stock < cartItem.quantity) {
//                 throw new AppError(`${product.name} only has ${product.stock} left in stock`, 400);
//             }

//             orderItems.push({
//                 productId: product._id,
//                 name: product.name,
//                 image: product.image,
//                 category: product.category,
//                 price: product.new_price,
//                 mrp: product.old_price || product.new_price,
//                 quantity: cartItem.quantity,
//             })

//             subtotal += product.new_price * cartItem.quantity;
//             mrpTotal += (product.old_price || product.new_price) * cartItem.quantity;

//             const decrementResult = await Product.updateOne(
//                 { _id: product._id, stock: { $gte: cartItem.quantity } },
//                 { $inc: { stock: -cartItem.quantity } },
//                 { session }
//             )

//             if (decrementResult.matchedCount === 0) {
//                 throw new AppError(`${product.name} just went out of stock`, 409);
//             }

//         }

//         if (subtotal < MIN_ORDER_AMOUNT) {
//             throw new AppError(`Minimum order amount must be ₹${MIN_ORDER_AMOUNT}`, 400);
//         }

//         let discountAmt = 0;
//         let appliedPromoCode = '';

//         if (cart.appliedPromoCode) {
//             const result = await validatePromoCode(cart.appliedPromoCode, subtotal, session);
//             discountAmt = result.discountAmt;
//             appliedPromoCode = result.appliedPromoCode;
//             await PromoCode.updateOne(
//                 { _id: result.promo._id },
//                 { $inc: { usedCount: 1 } },
//                 { session }
//             );
//         }

//         const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

//         const discountedSubtotal = subtotal - discountAmt;

//         // Reverse Tax Calculation (Extracting tax from the total)
//         // Formula: Amount - (Amount / (1 + (TaxRate / 100)))
//         const taxRateMultiplier = 1 + (TAX_RATE_PERCENT / 100); // e.g., 1.18
//         const taxAmount = Math.round(discountedSubtotal - (discountedSubtotal / taxRateMultiplier));

//         // 🔥 Total me tax ADD NAHI HOGA, kyunki wo discountedSubtotal me already hai.
//         // Sirf shipping upar se add hogi.
//         const total = discountedSubtotal + shippingFee;

//         // const taxableAmount = subtotal - discountAmt;
//         // const taxAmount = Math.round(taxableAmount * (TAX_RATE_PERCENT / 100));
//         // const total = taxableAmount + shippingFee;


//         const orderId = generateOrderId();
//         const [order] = await Order.create(
//             [
//                 {
//                     userId,
//                     orderId,
//                     items: orderItems,
//                     shipping: address.toObject ? address.toObject() : address,
//                     payment: { method: payment.method, status: 'Pending' },
//                     pricing: {
//                         mrptotal: mrpTotal,
//                         mrpDiscount: mrpTotal - subtotal,
//                         subtotal,
//                         discountAmt,
//                         promoCode: appliedPromoCode,
//                         taxAmount,
//                         taxRate: TAX_RATE_PERCENT,
//                         shippingFee,
//                         total,
//                     },
//                     idempotencyKey,
//                     status: payment.method === 'cod' ? 'Processing' : 'Pending',
//                 },
//             ],
//             { session }
//         );

//         if (payment.method === 'cod') {
//             cart.items = [];
//             await cart.save({ session });
//         }

//         await session.commitTransaction();

//         return res.status(200).json({
//             success: true,
//             orderId: order._id,
//             message: 'Order placed successfully',
//             total: order.pricing.total,
//         });

//     } catch (err) {

//         await session.abortTransaction();

//         if (err instanceof AppError) {
//             return res.status(err.statusCode).json({ success: false, error: err.message });
//         }
//         console.error('placeOrder error:', err);

//         return res.status(500).json({ success: false, error: 'Failed to place order' });

//     } finally {

//         session.endSession();

//     }




//     //     const orderId = generateOrderId();

//     //     const order = new Order({
//     //         userId,
//     //         orderId,

//     //         items,
//     //         shipping,

//     //         payment: {
//     //             method: payment.method,
//     //             status: 'Pending',
//     //         },

//     //         pricing: {
//     //             mrptotal: pricing.mrpTotal || pricing.subtotal,
//     //             mrpDiscount: pricing.mrpDiscount || pricing.mrpTotal - pricing.subtotal || 0,
//     //             subtotal: pricing.subtotal,
//     //             discountAmt: pricing.discountAmt || 0,
//     //             promoCode: pricing.promoCode || '',
//     //             discount: pricing.discount || 0,
//     //             shippingFee: pricing.shippingFee,
//     //             total: pricing.total,
//     //         },

//     //         // status: 'placed',
//     //         // payment_status: 'Unpaid', // Basic logic
//     //         status: payment.method === 'cod' ? 'Processing' : 'Pending',

//     //     });

//     //     // inside your order-creation controller, before saving the order:
//     //     if (pricing.promoCode) {
//     //         const promo = await PromoCode.findOne({ code: pricing.promoCode.toUpperCase(), isActive: true });
//     //         if (!promo) return res.status(400).json({ success: false, error: 'Invalid promo code.' });
//     //         // ...re-run the same expiry / usageLimit / minOrderAmt checks as above...

//     //         await PromoCode.updateOne({ _id: promo._id }, { $inc: { usedCount: 1 } });
//     //         // use the server-recomputed discountAmt in pricing, not whatever the client sent
//     //     }

//     //     await order.save();

//     //     if (payment.method === "cod") {
//     //         await Cart.findOneAndUpdate(
//     //             { userId },
//     //             { $set: { items: [] } },
//     //         );
//     //     }

//     //     res.status(200).json({ success: true, orderId: order._id, message: 'Order placed successfully' });

//     // } catch (error) {
//     //     console.error('placeOrder error:', error);
//     //     res.status(500).json({ success: false, error: 'Failed to place order' });
//     // }
// };


const cancelOrder = async (req, res) => {
    await Order.findOneAndUpdate(
        { _id: req.params.id, userId: req.user.id, status: 'Pending' },
        { status: 'Cancelled', 'payment.status': 'Failed' }
    );
    res.json({ success: true });
}

const getUserOrders = async (req, res) => {

    try {

        const userId = req.user.id;

        const orders = await Order.find({
            userId, $or: [
                { 'payment.status': "Paid" },
                { 'payment.method': "cod" }
            ]
        }).sort({ createdAt: -1 });

        res.status(200).json({ success: true, orders });

    } catch (error) {

        console.error('getUserOrders error:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch orders' });

    }
};

const getSingleOrder = async (req, res) => {
    try {
        const userId = req.user.id;
        const { orderId } = req.params;

        const order = await Order.findOne({ _id: orderId, userId });
        if (!order) return res.status(404).json({ success: false, error: 'Order not found' });

        res.status(200).json({ success: true, order });
    } catch (error) {
        console.error('getSingleOrder error:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch order' });
    }
};



// Admin Controllers

const getAllOrders = async (req, res) => {

    try {
        // Sort by id descending (Newest orders first)
        const orders = await Order.find({}).sort({ id: -1 });
        res.json({
            success: true,
            orders: orders
        });
    } catch (err) {
        console.error('GET /allorders error:', err);
        res.status(500).json({ success: false, error: 'Failed to fetch orders.' });
    }

}



// const getAllOrders = async (req, res) => {

//     try {

//         const { search = '', status, page = 1, limit = 20 } = req.query;

//         const filter = {};

//         // ── Search across order id, customer name, email, phone ──
//         if (search.trim()) {
//             const regex = new RegExp(search.trim(), 'i'); // case-insensitive partial match
//             filter.$or = [
//                 { orderId: regex },   // remove this line if you don't have an orderId field
//                 { 'shipping.firstName': regex },
//                 { 'shipping.lastName': regex },
//                 { 'shipping.email': regex },
//                 { 'shipping.phone': regex },
//             ];

//             // If your order id is purely numeric (e.g. `id: 1042`), also try an exact number match:
//             if (!isNaN(search.trim())) {
//                 filter.$or.push({ id: Number(search.trim()) });
//             }
//         }

//         // ── Status filter ──
//         if (status && status !== 'all') {
//             filter.status = status;
//         }

//         const pageNum = Math.max(1, Number(page));
//         const limitNum = Math.min(100, Math.max(1, Number(limit))); // cap at 100 per page
//         const skip = (pageNum - 1) * limitNum;

//         const [orders, total] = await Promise.all([
//             Order.find(filter)
//                 .sort({ id: -1 })          // kept exactly as you had it — newest first
//                 .skip(skip)
//                 .limit(limitNum),
//             Order.countDocuments(filter),
//         ]);

//         res.json({
//             success: true,
//             orders,
//             pagination: {
//                 total,
//                 page: pageNum,
//                 limit: limitNum,
//                 totalPages: Math.ceil(total / limitNum),
//             },
//         });

//     } catch (err) {
//         console.error('GET /allorders error:', err);
//         res.status(500).json({ success: false, error: 'Failed to fetch orders.' });
//     }

// };


const updateOrder = async (req, res) => {
    try {
        const orderId = req.params.id;
        const { status, payment_status } = req.body;

        const updates = {};

        if (status) {
            updates.status = status;

            // 🔥 NAYA LOGIC: Agar order deliver ho gaya, toh date save kar lo
            if (status === 'Delivered') {
                updates.deliveredAt = new Date();
            }
        }

        if (payment_status) {
            updates['payment.status'] = payment_status; // Dot notation for nested field

            // Agar Admin manual Paid mark kar raha hai (jaise COD delivery ke baad)
            if (payment_status === 'Paid') {
                updates['payment.paidAt'] = new Date();
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ success: false, error: 'No fields to update.' });
        }

        const updatedOrder = await Order.findOneAndUpdate(
            { _id: orderId },
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!updatedOrder) {
            return res.status(404).json({ success: false, error: 'Order not found.' });
        }

        res.json({
            success: true,
            message: 'Order updated successfully.',
            order: updatedOrder,
        });

    } catch (err) {
        console.error('PUT /update/:id error:', err);
        res.status(500).json({ success: false, error: 'Failed to update order.' });
    }
};

const deleteOrder = async (req, res) => {

    try {

        const orderId = req.params.id;

        const deletedOrder = await Order.findOneAndDelete({ _id: orderId });

        if (!deletedOrder) {
            return res.status(404).json({ success: false, error: 'Order not found.' });
        }

        res.json({
            success: true,
            message: 'Order deleted successfully.',
        });

    } catch (err) {
        console.error('DELETE /delete/:id error:', err);
        res.status(500).json({ success: false, error: 'Failed to delete order.' });
    }
};

const getOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ error: 'Order not found.' });
        res.json(order);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch order.' });
    }
}


const addDummyOrder = async (req, res) => {
    try {
        const newOrder = new Order({
            customer_name: 'Vasu Mandaviya',
            customer_email: 'vasu@example.com',
            total_amount: 14500,
            payment_status: 'Paid',
            status: 'Processing'
        });
        await newOrder.save();
        res.json({ success: true, order: newOrder });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}


export { placeOrder, cancelOrder, getUserOrders, getSingleOrder, getAllOrders, updateOrder, deleteOrder, addDummyOrder, getOrder };



























