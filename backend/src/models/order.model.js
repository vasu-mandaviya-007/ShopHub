// import mongoose from "mongoose";

// const OrderSchema = new mongoose.Schema({
//     userId: {
//         type: String,
//         required: true,
//     },
//     orderId: {
//         type: String,
//         required: true,
//         unique: true,
//     },
//     items: [
//         {
//             productId: { type: String, required: true },
//             name: { type: String, required: true },
//             image: { type: String },
//             category: { type: String },
//             price: { type: Number, required: true }, // new_price at time of order
//             quantity: { type: Number, required: true },
//         },
//     ],
//     shipping: {
//         firstName: { type: String, required: true },
//         lastName: { type: String, required: true },
//         email: { type: String, required: true },
//         phone: { type: String, required: true },
//         address1: { type: String, required: true },
//         address2: { type: String, default: '' },
//         city: { type: String, required: true },
//         state: { type: String, required: true },
//         pin: { type: String, required: true },
//     },
//     payment: {
//         method: { type: String, required: true },
//         last4: { type: String, default: '' },  // last 4 digits if card
//         upiId: { type: String, default: '' },
//     },
//     pricing: {
//         subtotal: { type: Number, required: true },
//         discountAmt: { type: Number, default: 0 },
//         promoCode: { type: String, default: '' },
//         discount: { type: Number, default: 0 }, // e.g. 0.10 for 10%
//         shippingFee: { type: Number, required: true },
//         total: { type: Number, required: true },
//     }, 
//     payment_status: {
//         type: String,
//         enum: ['Paid', 'Unpaid', 'Refunded'],
//         default: 'Unpaid',
//     },
//     status: {
//         type: String,
//         enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Returned'],
//         default: 'Pending',
//     },
//     placedAt: {
//         type: Date,
//         default: Date.now,
//     },
// });

// const Order = mongoose.model('Order', OrderSchema);

// export default Order;



import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
    productId: { type: String, required: true },
    name: { type: String, required: true },
    image: { type: String },
    category: { type: String },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
});

const pricingSchema = new mongoose.Schema({
    mrptotal: { type: Number, required: true },
    mrpDiscount: { type: Number, required: true },
    subtotal: { type: Number, required: true },
    discountAmt: { type: Number, default: 0 },
    promoCode: { type: String, default: '' },
    discount: { type: Number, default: 0 },   // fraction e.g. 0.1 = 10%
    taxAmount: { type: Number, default: 0 },
    taxRate: { type: Number, default: 0 },
    shippingFee: { type: Number, default: 0 },
    codFee: { type: Number, default: 0 },
    total: { type: Number, required: true },
}, { _id: false });

const shippingSchema = new mongoose.Schema({
    firstName: String,
    lastName: String,
    address1: String,
    address2: String,
    city: String,
    state: String,
    pin: String,
    phone: String,
    email: String,
    label: String,
}, { _id: false });

const paymentSchema = new mongoose.Schema({
    method: { type: String, enum: ['stripe', 'cod'], required: true },
    status: { type: String, enum: ['Pending', 'Paid', 'Failed', 'Refunded'], default: 'Pending' },
    stripeSessionId: { type: String },   // Stripe checkout session id
    stripePaymentIntent: { type: String }, // pi_xxx, populated by webhook
    paidAt: { type: Date },
}, { _id: false });

const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    orderId: {
        type: String,
        required: true,
        unique: true,
    },
    items: { type: [orderItemSchema], required: true },
    shipping: { type: shippingSchema, required: true },
    pricing: { type: pricingSchema, required: true },
    payment: { type: paymentSchema, required: true },
    status: {
        type: String,
        enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
        default: 'Pending',
    },
    deliveredAt: { type: Date },
    idempotencyKey: { type: String, unique: true },
}, { timestamps: true });


const Order = mongoose.model('Order', orderSchema);

export default Order; 