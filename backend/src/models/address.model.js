import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema({
    userId: { type: String, required: true }, // Tumhara auth middleware jo ID deta hai
    label: { type: String, enum: ['Home', 'Work', 'Other'], default: 'Home' },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address1: { type: String, required: true },
    address2: { type: String, default: '' },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pin: { type: String, required: true },
    isDefault: { type: Boolean, default: false },
}, { timestamps: true });

// 🚨 MAGIC: Frontend ko 'address._id' ki jagah seedha 'address.id' chahiye hota hai
// Ye chhota sa code Mongoose ke _id ko automatically id me badal dega jab API response jayega
// addressSchema.set('toJSON', {
//     virtuals: true,
//     transform: function (doc, ret) {
//         delete ret._id;
//         delete ret.__v;
//     }
// });

const Address = mongoose.model('Address', addressSchema);
export default Address;