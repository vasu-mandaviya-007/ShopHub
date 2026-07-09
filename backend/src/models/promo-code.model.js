import mongoose from 'mongoose';

const promoCodeSchema = new mongoose.Schema({
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    discountType: { type: String, enum: ['percentage', 'flat'], default: 'percentage' },
    discountValue: { type: Number, required: true },   // 10 = 10% if percentage, or ₹10 if flat
    maxDiscountAmt: { type: Number },                   // caps a percentage discount, optional
    minOrderAmt: { type: Number, default: 0 },
    usageLimit: { type: Number },                       // total redemptions allowed, omit = unlimited
    usedCount: { type: Number, default: 0 },
    expiresAt: { type: Date },
    isActive: { type: Boolean, default: true },
}, { timestamps: true });

const PromoCode = mongoose.model('PromoCode', promoCodeSchema);

export default PromoCode; 