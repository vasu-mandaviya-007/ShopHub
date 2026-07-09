

// import Stripe from 'stripe';

// import Order from '../models/order.model.js';
// import Cart from '../models/cart.model.js';

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);



// export const createCheckoutSession = async (req, res) => {

//     try {

//         const userId = req.user.id;

//         const { orderId } = req.body;


//         if (!orderId) {
//             return res.status(400).json({ success: false, error: 'orderId is required' });
//         }

//         const order = await Order.findById(orderId);
//         if (!order) {
//             return res.status(404).json({ success: false, error: 'Order not found' });
//         }
//         if (String(order.userId) !== String(userId)) {
//             return res.status(403).json({ success: false, error: 'Not authorized for this order' });
//         }
//         if (order.payment.method !== 'stripe') {
//             return res.status(400).json({ success: false, error: 'This order is not a card payment order' });
//         }
//         if (order.payment.status === 'Paid') {
//             return res.status(400).json({ success: false, error: 'This order has already been paid' });
//         }

//         if (order.payment.stripeSessionId) {
//             try {
//                 const existing = await stripe.checkout.sessions.retrieve(order.payment.stripeSessionId);
//                 if (existing.status === 'open') {
//                     return res.status(200).json({ success: true, checkout_url: existing.url });
//                 }
//             } catch {
//                 // old/invalid session id — fall through and create a fresh one
//             }
//         }

//         // const lineItems = [
//         //     {
//         //         price_data: {
//         //             currency: 'inr',
//         //             product_data: {
//         //                 name: `Order ${order.orderId}`,
//         //                 description: `${order.items.length} item(s)`,
//         //             },
//         //             unit_amount: Math.round(order.pricing.total * 100),
//         //         },
//         //         quantity: 1,
//         //     },
//         // ];



//         // 1. Items ko Stripe ke format me convert karna
//         const lineItems = order.items.map((item) => ({
//             price_data: {
//                 currency: 'inr',
//                 product_data: {
//                     name: item.name,
//                     images: item.image ? [item.image] : [], // Optional
//                 },
//                 unit_amount: Math.round(item.price * 100), // Paise me convert karna (e.g. ₹500 = 50000)
//             },
//             quantity: item.quantity,
//         }));

//         const shipping_cost = order?.pricing?.shippingFee || 0;

//         if (shipping_cost > 0) {
//             line_items.append({
//                 price_data: {
//                     currency: "inr",
//                     product_data: { name: "Shipping Fee" },
//                     unit_amount: int(shipping_cost * 100),
//                 },
//                 quantity: 1,
//             })
//         }

//         const checkoutOptions = {
//             payment_method_types: ['card'],
//             line_items: lineItems,
//             mode: 'payment',
//             // Payment success hone ke baad wapas kahan bhejna hai (Apna frontend URL daalna yahan)
//             success_url: `${process.env.FRONTEND_URL}/order-success?orderId=${orderId}&session_id={CHECKOUT_SESSION_ID}`,
//             cancel_url: `${process.env.FRONTEND_URL}/checkout?orderId=${order._id}`,
//             metadata: { orderId: orderId.toString() },
//             client_reference_id: orderId, // Future tracking ke liye
//             expires_at: Math.floor(Date.now() / 1000) + 30 * 60, // 30 min expiry
//         }

//         // if (cart.coupon && discount_applied > 0) {
//         //     stripe_coupon = stripe.Coupon.create(
//         //         amount_off = int(discount_applied * 100),
//         //         currency = "inr",
//         //         duration = "once",
//         //         name = f"Discount: {cart.coupon.coupon_code}",
//         //     )
//         //     checkout_kwargs["discounts"] = [{ "coupon": stripe_coupon.id }]
//         // }

//         if (order.pricing.promoCode && order.pricing.discountAmt > 0) {
//             const stripeCoupon = await stripe.coupons.create({
//                 amount_off: Math.round(order.pricing.discountAmt * 100), // Paisa
//                 currency: "inr",
//                 duration: "once",
//                 name: `Discount: ${order.pricing.promoCode}`,
//             });

//             checkoutOptions.discounts = [
//                 {
//                     coupon: stripeCoupon.id,
//                 },
//             ];
//         }

//         const stripeSession = await stripe.checkout.sessions.create(checkoutOptions);

//         // 2. Stripe ki hosted checkout window banana
//         // const stripeSession = await stripe.checkout.sessions.create({
//         //     payment_method_types: ['card'],
//         //     line_items: lineItems,
//         //     mode: 'payment',
//         //     // Payment success hone ke baad wapas kahan bhejna hai (Apna frontend URL daalna yahan)
//         //     success_url: `${process.env.FRONTEND_URL}/order-success?orderId=${orderId}&session_id={CHECKOUT_SESSION_ID}`,
//         //     cancel_url: `${process.env.FRONTEND_URL}/checkout?orderId=${order._id}`,
//         //     metadata: { orderId: orderId.toString() },
//         //     client_reference_id: orderId, // Future tracking ke liye
//         //     expires_at: Math.floor(Date.now() / 1000) + 30 * 60, // 30 min expiry
//         // });

//         // await Order.findByIdAndUpdate(orderId, {
//         //     'payment.stripeSessionId': session.id,
//         // });

//         order.payment.stripeSessionId = stripeSession.id;
//         await order.save();

//         // 3. Frontend ko URL bhej do
//         res.status(200).json({
//             success: true,
//             checkout_url: stripeSession.url, // Yahi URL tumhare React code ko chahiye
//         });

//     } catch (error) {
//         console.error('Stripe Checkout Session Error:', error.message);
//         res.status(500).json({ success: false, error: 'Failed to initiate payment' });
//     }
// };


// export const stripeWebhook = async (req, res) => {

//     const sig = req.headers['stripe-signature'];
//     const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

//     let event;

//     try {
//         // 1. Stripe ka signature verify karna (Security check)
//         event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);

//     } catch (err) {

//         console.error(`Webhook Signature Error: ${err.message}`);
//         return res.status(400).send(`Webhook Error: ${err.message}`);

//     }


//     try {



//         // 2. Agar payment success ho gayi hai
//         if (event.type === 'checkout.session.completed') {
//             const session = event.data.object;

//             // Session me se orderId nikalo (Jo humne checkout banate waqt client_reference_id me bheja tha)
//             const orderId = session.client_reference_id;

//             if (orderId) {
//                 try {
//                     // A. Order ko 'Paid' mark karo
//                     const updatedOrder = await Order.findOneAndUpdate(
//                         // Only flip to Paid if not already Paid — makes this
//                         // handler safe against Stripe's at-least-once webhook
//                         // delivery (it can send the same event more than once).
//                         { _id: orderId, 'payment.status': { $ne: 'Paid' } },
//                         {
//                             $set: {
//                                 'payment.status': 'Paid',
//                                 'payment.stripePaymentIntent': session.payment_intent,
//                                 'payment.paidAt': new Date(),
//                                 status: 'Processing',
//                             },
//                         },
//                         { new: true }
//                     );

//                     // B. Order me se userId nikal kar uski Cart khali kar do
//                     if (updatedOrder && updatedOrder.userId) {
//                         await Cart.findOneAndUpdate(
//                             { userId: updatedOrder.userId },
//                             { $set: { items: [], appliedPromoCode: null } }
//                         );
//                         console.log(`✅ Webhook: Order ${orderId} marked as Paid & Cart cleared.`);
//                     }
//                 } catch (dbError) {
//                     console.error("Database error in webhook:", dbError);
//                 }
//             }
//         }

//         if (event.type === 'checkout.session.expired') {

//             const session = event.data.object;
//             await restoreStockAndCancelOrder(session.client_reference_id);
//             // const orderId = session.metadata?.orderId;
//             // const orderId = session.client_reference_id;
//             // if (orderId) {
//             //     await Order.findByIdAndUpdate(orderId, {
//             //         status: 'Cancelled',
//             //         'payment.status': 'Failed',
//             //     });
//             // }
//         }

//         if (event.type === 'checkout.session.async_payment_failed') {
//             const session = event.data.object;
//             await restoreStockAndCancelOrder(session.client_reference_id);
//         }

//         // 3. Stripe ko 200 OK bhejna zaroori hai, varna wo baar-baar request bhejta rahega
//         res.status(200).send();
//     } catch (err) {

//         console.error('Webhook handler error:', err);
//         // Return 500 so Stripe retries the event instead of silently
//         // treating a failed DB write as "handled".
//         res.status(500).send();

//     }

// };


// async function restoreStockAndCancelOrder(orderId) {
//     if (!orderId) return;

//     const order = await Order.findById(orderId);
//     // Guard: don't restore stock twice, and never touch an order that
//     // actually got paid (e.g. if expired/completed events arrive out of order).
//     if (!order || order.status === 'Cancelled' || order.payment.status === 'Paid') {
//         return;
//     }

//     for (const item of order.items) {
//         await Product.updateOne({ _id: item.productId }, { $inc: { stock: item.quantity } });
//     }

//     order.status = 'Cancelled';
//     order.payment.status = 'Failed';
//     await order.save();
// }





import Stripe from 'stripe';
import mongoose from 'mongoose';

import Order from '../models/order.model.js';
import Cart from '../models/cart.model.js';
import Product from '../models/product.model.js';



const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (req, res) => {
    try {
        const userId = req.user.id;
        const { orderId } = req.body;

        // 🔧 FIX: orderId ka ObjectId format validate nahi ho raha tha
        if (!orderId || !mongoose.isValidObjectId(orderId)) {
            return res.status(400).json({ success: false, error: 'Valid orderId is required' });
        }

        const order = await Order.findById(orderId);
        if (!order) {
            return res.status(404).json({ success: false, error: 'Order not found' });
        }
        if (String(order.userId) !== String(userId)) {
            return res.status(403).json({ success: false, error: 'Not authorized for this order' });
        }
        if (order.payment.method !== 'stripe') {
            return res.status(400).json({ success: false, error: 'This order is not a card payment order' });
        }
        if (order.payment.status === 'Paid') {
            return res.status(400).json({ success: false, error: 'This order has already been paid' });
        }

        if (order.payment.stripeSessionId) {
            try {
                const existing = await stripe.checkout.sessions.retrieve(order.payment.stripeSessionId);
                if (existing.status === 'open') {
                    return res.status(200).json({ success: true, checkout_url: existing.url });
                }
            } catch {
                // old/invalid session id — fall through and create a fresh one
            }
        }

        // 1. Items ko Stripe ke format me convert karna
        const lineItems = order.items.map((item) => ({
            price_data: {
                currency: 'inr',
                product_data: {
                    name: item.name,
                    images: item.image ? [item.image] : [],
                },
                unit_amount: Math.round(item.price * 100), // Paise me convert karna
            },
            quantity: item.quantity,
        }));

        // 🔧 CRITICAL FIX: ye poora block Python syntax me likha hua tha
        // (`line_items.append(...)` aur `int(...)` — dono JS me exist hi nahi
        // karte, aur variable naam bhi galat tha `line_items` vs `lineItems`).
        // Iske wajah se jaise hi order me koi shippingFee > 0 hota, ye function
        // "line_items is not defined" ke saath seedha crash ho jaata (500),
        // aur koi bhi Stripe checkout kabhi ban hi nahi paata jab shipping fee lagti.
        const shippingCost = order?.pricing?.shippingFee || 0;
        if (shippingCost > 0) {
            lineItems.push({
                price_data: {
                    currency: 'inr',
                    product_data: { name: 'Shipping Fee' },
                    unit_amount: Math.round(shippingCost * 100),
                },
                quantity: 1,
            });
        }

        const checkoutOptions = {
            payment_method_types: ['card'],
            line_items: lineItems,
            mode: 'payment',
            success_url: `${process.env.FRONTEND_URL}/order-success?orderId=${orderId}&session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.FRONTEND_URL}/checkout?orderId=${order._id}`,
            metadata: { orderId: orderId.toString() },
            client_reference_id: orderId.toString(),
            expires_at: Math.floor(Date.now() / 1000) + 30 * 60, // 30 min expiry
        };

        // 2. Discount ko Stripe coupon ki tarah apply karna
        if (order.pricing.promoCode && order.pricing.discountAmt > 0) {
            const stripeCoupon = await stripe.coupons.create({
                amount_off: Math.round(order.pricing.discountAmt * 100),
                currency: 'inr',
                duration: 'once',
                name: `Discount: ${order.pricing.promoCode}`,
            });

            checkoutOptions.discounts = [{ coupon: stripeCoupon.id }];
        }

        const stripeSession = await stripe.checkout.sessions.create(checkoutOptions);

        order.payment.stripeSessionId = stripeSession.id;
        await order.save();

        // 3. Frontend ko URL bhej do
        return res.status(200).json({
            success: true,
            checkout_url: stripeSession.url,
        });

    } catch (error) {
        console.error('Stripe Checkout Session Error:', error);
        return res.status(500).json({ success: false, error: 'Failed to initiate payment' });
    }
};

export const stripeWebhook = async (req, res) => {
    const sig = req.headers['stripe-signature'];
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

    let event;
    try {
        // ⚠️ IMPORTANT (setup, not a code fix): req.body yahan RAW buffer hona
        // chahiye, JSON-parsed nahi — is route par express.raw({ type:
        // 'application/json' }) use karo, aur ye route express.json() se
        // PEHLE register karo, warna signature verification hamesha fail hogi.
        event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
    } catch (err) {
        console.error(`Webhook Signature Error: ${err.message}`);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    try {
        if (event.type === 'checkout.session.completed') {
            const session = event.data.object;
            const orderId = session.client_reference_id;

            if (orderId) {
                try {
                    const updatedOrder = await Order.findOneAndUpdate(
                        // Only flip to Paid if not already Paid — makes this
                        // handler safe against Stripe's at-least-once webhook delivery.
                        { _id: orderId, 'payment.status': { $ne: 'Paid' } },
                        {
                            $set: {
                                'payment.status': 'Paid',
                                'payment.stripePaymentIntent': session.payment_intent,
                                'payment.paidAt': new Date(),
                                status: 'Processing',
                            },
                        },
                        { new: true }
                    );

                    if (updatedOrder && updatedOrder.userId) {
                        await Cart.findOneAndUpdate(
                            { userId: updatedOrder.userId },
                            { $set: { items: [], appliedPromoCode: null } }
                        );
                        console.log(`Webhook: Order ${orderId} marked as Paid & Cart cleared.`);
                    }
                } catch (dbError) {
                    console.error('Database error in webhook:', dbError);
                }
            }
        }

        if (event.type === 'checkout.session.expired') {
            const session = event.data.object;
            await restoreStockAndCancelOrder(session.client_reference_id);
        }

        if (event.type === 'checkout.session.async_payment_failed') {
            const session = event.data.object;
            await restoreStockAndCancelOrder(session.client_reference_id);
        }

        // Stripe ko 200 OK bhejna zaroori hai, varna wo baar-baar retry karega
        return res.status(200).send();
    } catch (err) {
        console.error('Webhook handler error:', err);
        // 500 so Stripe retries the event instead of silently treating a failed DB write as "handled".
        return res.status(500).send();
    }
};

async function restoreStockAndCancelOrder(orderId) {
    if (!orderId || !mongoose.isValidObjectId(orderId)) return;

    const order = await Order.findById(orderId);
    // Guard: don't restore stock twice, and never touch an order that
    // actually got paid (e.g. if expired/completed events arrive out of order).
    if (!order || order.status === 'Cancelled' || order.payment.status === 'Paid') {
        return;
    }

    for (const item of order.items) {
        await Product.updateOne({ _id: item.productId }, { $inc: { stock: item.quantity } });
    }

    order.status = 'Cancelled';
    order.payment.status = 'Failed';
    await order.save();
}



export const verifyStripePayment = async (req, res) => {
    try {
        const { orderId, session_id } = req.body;
        const userId = req.user.id;

        if (!orderId || !session_id) {
            return res.status(400).json({ success: false, error: 'Missing orderId or session_id' });
        }

        // 🔧 FIX: orderId format validate nahi ho raha tha
        if (!mongoose.isValidObjectId(orderId)) {
            return res.status(400).json({ success: false, error: 'Invalid orderId' });
        }

        const order = await Order.findOne({ _id: orderId, userId });
        if (!order) {
            return res.status(404).json({ success: false, error: 'Order not found' });
        }
        if (order.payment.method !== 'stripe') {
            return res.status(400).json({ success: false, error: 'This order is not a card payment order' });
        }

        // Already verified/paid (e.g. webhook got there first) — nothing to do,
        // just tell the frontend it's good.
        if (order.payment.status === 'Paid') {
            return res.status(200).json({ success: true, message: 'Payment already verified' });
        }

        // 1. Stripe se session ka status pucho
        const session = await stripe.checkout.sessions.retrieve(session_id);

        // 🔒 SECURITY FIX: pehle session_id ka verify hone ke baad ye kabhi check
        // nahi karta tha ki ye session ASLI ME isi order ke liye bana tha ya nahi.
        // Isse ek user apne kisi purane PAID order ka session_id copy karke,
        // apne kisi doosre UNPAID order ke orderId ke saath /verify-payment
        // call kar sakta tha — aur system us doosre order ko bhi "Paid" mark
        // kar deta, bina dubara paisa liye. client_reference_id (jo Stripe
        // session banate waqt humne orderId set kiya tha) se match karke
        // ye confirm karna zaroori hai ki session isi order ka hai.
        if (session.client_reference_id !== String(order._id)) {
            return res.status(400).json({ success: false, error: 'Session does not match this order' });
        }

        // 2. Agar payment sach me aa chuki hai
        if (session.payment_status === 'paid') {

            // 🔧 FIX: pehle `payment_status` (galat, top-level field) update ho
            // raha tha jabki schema me field `payment.status` (nested) hai.
            // Isse ye update kabhi bhi order ki actual payment status change
            // nahi karta tha — order hamesha 'Pending' dikhta rehta admin/webhook
            // se independently, silently broken.
            // Also $ne guard: webhook ke saath race-safe (dono me se jo pehle
            // aaye wahi flip kare).
            const updatedOrder = await Order.findOneAndUpdate(
                { _id: orderId, userId, 'payment.status': { $ne: 'Paid' } },
                {
                    $set: {
                        'payment.status': 'Paid',
                        'payment.stripePaymentIntent': session.payment_intent,
                        'payment.paidAt': new Date(),
                        status: 'Processing',
                    },
                },
                { new: true }
            );

            // User ki cart empty kar do (sirf ek baar, jab ye call actually
            // status flip karta hai)
            if (updatedOrder) {
                await Cart.findOneAndUpdate(
                    { userId },
                    { $set: { items: [], appliedPromoCode: null } }
                );
            }

            return res.status(200).json({ success: true, message: 'Payment verified and order updated' });
        } else {
            // Agar payment fail hui ya pending hai
            return res.status(400).json({ success: false, error: 'Payment not successful yet' });
        }

    } catch (error) {
        console.error('Verify Payment Error:', error);
        return res.status(500).json({ success: false, error: 'Server error during verification' });
    }
};



// export const verifyStripePayment = async (req, res) => {

//     try {

//         const { orderId, session_id } = req.body;
//         const userId = req.user.id;

//         if (!orderId || !session_id) {
//             return res.status(400).json({ success: false, error: 'Missing orderId or session_id' });
//         }

//         // 1. Stripe se session ka status pucho
//         const session = await stripe.checkout.sessions.retrieve(session_id);

//         // 2. Agar payment sach me aa chuki hai
//         if (session.payment_status === 'paid') {

//             // Order ko 'Paid' mark karo
//             await Order.findOneAndUpdate(
//                 { orderId: orderId, userId: userId },
//                 { $set: { payment_status: 'Paid' } }
//             );

//             // User ki cart empty kar do
//             await Cart.findOneAndUpdate(
//                 { userId: userId },
//                 { $set: { items: [] } }
//             );

//             return res.status(200).json({ success: true, message: 'Payment verified and order updated' });
//         } else {
//             // Agar payment fail hui ya pending hai
//             return res.status(400).json({ success: false, error: 'Payment not successful yet' });
//         }

//     } catch (error) {
//         console.error('Verify Payment Error:', error.message);
//         res.status(500).json({ success: false, error: 'Server error during verification' });
//     }
// };





export async function cancelStalePendingOrders() {
    const staleThreshold = new Date(Date.now() - 60 * 60 * 1000); // 1 hour

    const staleOrders = await Order.find({
        'payment.method': 'stripe',
        'payment.status': 'Pending',
        status: { $ne: 'Cancelled' },
        createdAt: { $lt: staleThreshold },
    });

    for (const order of staleOrders) {
        await restoreStockAndCancelOrder(order._id);
    }

    if (staleOrders.length) {
        console.log(`Cleanup: cancelled ${staleOrders.length} stale pending order(s) and restored stock.`);
    }
}