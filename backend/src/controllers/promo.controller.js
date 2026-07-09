
import Cart from '../models/cart.model.js';
import PromoCode from '../models/promo-code.model.js';
import Product from '../models/product.model.js';

class AppError extends Error {
    constructor(message, statusCode = 400) {
        super(message);
        // 🔥 FIX: removed console.log here — it was logging every expected
        // user-facing error (invalid code, empty cart, etc.) as noise.
        // Unexpected errors are already logged via console.error in the
        // catch blocks below; this constructor shouldn't log at all.
        this.statusCode = statusCode;
    }
}

export { AppError };

export async function validatePromoCode(code, subtotal, session) {

    const query = PromoCode.findOne({ code: code.toUpperCase(), isActive: true });

    if (session) query.session(session);

    const promo = await query;

    if (!promo) {
        throw new AppError('Invalid promo code', 400);
    }
    if (promo.expiresAt && promo.expiresAt < new Date()) {
        throw new AppError('This promo code has expired', 400);
    }
    if (promo.usageLimit != null && promo.usedCount >= promo.usageLimit) {
        throw new AppError('This promo code has reached its usage limit', 400);
    }
    if (promo.minOrderAmt && subtotal < promo.minOrderAmt) {
        throw new AppError(`Minimum order of ₹${promo.minOrderAmt} required for this promo`, 400);
    }

    let discountAmt =
        promo.discountType === 'percentage'
            ? Math.floor((subtotal * promo.discountValue) / 100)
            : promo.discountValue;

    if (promo.discountType === 'percentage' && promo.maxDiscountAmt) {
        discountAmt = Math.min(discountAmt, promo.maxDiscountAmt);
    }
    // Never let a flat discount exceed the subtotal itself.
    discountAmt = Math.min(discountAmt, subtotal);

    return { promo, discountAmt, appliedPromoCode: promo.code };
}


export async function consumePromoCode(code, subtotal, session) {

    const promo = await PromoCode.findOne({ code: code.toUpperCase(), isActive: true }).session(session || null);

    if (!promo) {
        throw new AppError('Invalid promo code', 400);
    }
    if (promo.expiresAt && promo.expiresAt < new Date()) {
        throw new AppError('This promo code has expired', 400);
    }
    if (promo.minOrderAmt && subtotal < promo.minOrderAmt) {
        throw new AppError(`Minimum order of ₹${promo.minOrderAmt} required for this promo`, 400);
    }

    // Atomic check-and-increment: only succeeds if usedCount is still below
    // usageLimit (or usageLimit is null, meaning unlimited) at the moment
    // of the update, not at the moment we last read it.
    const filter = {
        _id: promo._id,
        $or: [
            { usageLimit: null },
            { $expr: { $lt: ["$usedCount", "$usageLimit"] } }
        ]
    };

    const updatedPromo = await PromoCode.findOneAndUpdate(
        filter,
        { $inc: { usedCount: 1 } },
        { new: true, session: session || null }
    );

    if (!updatedPromo) {
        throw new AppError('This promo code has reached its usage limit', 400);
    }

    let discountAmt =
        updatedPromo.discountType === 'percentage'
            ? Math.floor((subtotal * updatedPromo.discountValue) / 100)
            : updatedPromo.discountValue;

    if (updatedPromo.discountType === 'percentage' && updatedPromo.maxDiscountAmt) {
        discountAmt = Math.min(discountAmt, updatedPromo.maxDiscountAmt);
    }
    discountAmt = Math.min(discountAmt, subtotal);

    return { promo: updatedPromo, discountAmt, appliedPromoCode: updatedPromo.code };
}





export const createPromoCode = async (req, res) => {
    try {
        const {
            code,
            discountType,
            discountValue,
            maxDiscountAmt,
            minOrderAmt,
            usageLimit,
            expiresAt,
        } = req.body;

        if (!code || !code.trim() || !discountType || discountValue == null) {
            return res.status(400).json({
                success: false,
                error: 'code, discountType, and discountValue are required',
            });
        }
        if (code.trim().length > 20) {
            return res.status(400).json({ success: false, error: 'Promo code must be 20 characters or fewer' });
        }
        if (!['percentage', 'flat'].includes(discountType)) {
            return res.status(400).json({ success: false, error: "discountType must be 'percentage' or 'flat'" });
        }
        if (discountType === 'percentage' && (discountValue <= 0 || discountValue > 100)) {
            return res.status(400).json({ success: false, error: 'Percentage discount must be between 1 and 100' });
        }
        if (discountType === 'flat' && discountValue <= 0) {
            return res.status(400).json({ success: false, error: 'Flat discount must be greater than 0' });
        }
        if (maxDiscountAmt != null && maxDiscountAmt < 0) {
            return res.status(400).json({ success: false, error: 'Max discount amount cannot be negative' });
        }
        if (minOrderAmt != null && minOrderAmt < 0) {
            return res.status(400).json({ success: false, error: 'Minimum order amount cannot be negative' });
        }
        // 🔥 FIX: usageLimit wasn't validated at all — an admin could set it
        // to 0 or a negative number, which would silently make the code
        // unusable (or behave unpredictably in validatePromoCode's
        // usedCount < usageLimit check) with no warning at creation time.
        if (usageLimit != null && usageLimit <= 0) {
            return res.status(400).json({ success: false, error: 'Usage limit must be greater than 0' });
        }

        const existing = await PromoCode.findOne({ code: code.toUpperCase() });
        if (existing) {
            return res.status(409).json({ success: false, error: 'A coupon with this code already exists' });
        }

        const promo = await PromoCode.create({
            code: code.toUpperCase(),
            discountType,
            discountValue,
            maxDiscountAmt: maxDiscountAmt || undefined,
            minOrderAmt: minOrderAmt || 0,
            usageLimit: usageLimit || undefined,
            expiresAt: expiresAt ? new Date(expiresAt) : undefined,
            isActive: true,
        });

        res.status(201).json({ success: true, promo });
    } catch (err) {
        console.error('createPromoCode error:', err);
        res.status(500).json({ success: false, error: 'Failed to create promo code' });
    }
};


export const updatePromoCode = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            code,
            discountType,
            discountValue,
            maxDiscountAmt,
            minOrderAmt,
            usageLimit,
            expiresAt,
        } = req.body;

        if (!code || !code.trim() || !discountType || discountValue == null) {
            return res.status(400).json({
                success: false,
                error: 'code, discountType, and discountValue are required',
            });
        }
        if (code.trim().length > 20) {
            return res.status(400).json({ success: false, error: 'Promo code must be 20 characters or fewer' });
        }
        if (!['percentage', 'flat'].includes(discountType)) {
            return res.status(400).json({ success: false, error: "discountType must be 'percentage' or 'flat'" });
        }
        if (discountType === 'percentage' && (discountValue <= 0 || discountValue > 100)) {
            return res.status(400).json({ success: false, error: 'Percentage discount must be between 1 and 100' });
        }
        if (discountType === 'flat' && discountValue <= 0) {
            return res.status(400).json({ success: false, error: 'Flat discount must be greater than 0' });
        }
        if (maxDiscountAmt != null && maxDiscountAmt < 0) {
            return res.status(400).json({ success: false, error: 'Max discount amount cannot be negative' });
        }
        if (minOrderAmt != null && minOrderAmt < 0) {
            return res.status(400).json({ success: false, error: 'Minimum order amount cannot be negative' });
        }
        if (usageLimit != null && usageLimit <= 0) {
            return res.status(400).json({ success: false, error: 'Usage limit must be greater than 0' });
        }

        // Check for existing code, ignoring the current promo's own ID
        const existing = await PromoCode.findOne({
            code: code.toUpperCase(),
            _id: { $ne: id },
        });
        if (existing) {
            return res.status(409).json({ success: false, error: 'A coupon with this code already exists' });
        }

        const promo = await PromoCode.findByIdAndUpdate(
            id,
            {
                code: code.toUpperCase(),
                discountType,
                discountValue,
                maxDiscountAmt: maxDiscountAmt || undefined,
                minOrderAmt: minOrderAmt || 0,
                usageLimit: usageLimit || undefined,
                expiresAt: expiresAt ? new Date(expiresAt) : undefined,
            },
            { new: true, runValidators: true }
        );

        if (!promo) {
            return res.status(404).json({ success: false, error: 'Promo code not found' });
        }

        res.status(200).json({ success: true, promo });
    } catch (err) {
        console.error('updatePromoCode error:', err);
        res.status(500).json({ success: false, error: 'Failed to update promo code' });
    }
};


export const listPromoCodes = async (req, res) => {
    try {
        const promos = await PromoCode.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, promos });
    } catch (err) {
        console.error('listPromoCodes error:', err);
        res.status(500).json({ success: false, error: 'Failed to fetch promo codes' });
    }
};


export const activatePromoCode = async (req, res) => {
    try {
        const promo = await PromoCode.findByIdAndUpdate(
            req.params.id,
            { isActive: true },
            { new: true }
        );
        if (!promo) {
            return res.status(404).json({ success: false, error: 'Promo code not found' });
        }
        res.status(200).json({ success: true, promo });
    } catch (err) {
        console.error('activatePromoCode error:', err);
        res.status(500).json({ success: false, error: 'Failed to activate promo code' });
    }
};


export const deactivatePromoCode = async (req, res) => {
    try {
        const promo = await PromoCode.findByIdAndUpdate(
            req.params.id,
            { isActive: false },
            { new: true }
        );
        if (!promo) {
            return res.status(404).json({ success: false, error: 'Promo code not found' });
        }
        res.status(200).json({ success: true, promo });
    } catch (err) {
        console.error('deactivatePromoCode error:', err);
        res.status(500).json({ success: false, error: 'Failed to deactivate promo code' });
    }
};


// 🔥 NEW: this had no controller at all before — the frontend's
// deletePromoCode() call had nothing on the server to hit.
export const deletePromoCode = async (req, res) => {
    try {
        const promo = await PromoCode.findByIdAndDelete(req.params.id);
        if (!promo) {
            return res.status(404).json({ success: false, error: 'Promo code not found' });
        }
        res.status(200).json({ success: true, promo });
    } catch (err) {
        console.error('deletePromoCode error:', err);
        res.status(500).json({ success: false, error: 'Failed to delete promo code' });
    }
};







// export const createPromoCode = async (req, res) => {
//     try {
//         const {
//             code,
//             discountType,
//             discountValue,
//             maxDiscountAmt,
//             minOrderAmt,
//             usageLimit,
//             expiresAt,
//         } = req.body;

//         if (!code || !discountType || discountValue == null) {
//             return res.status(400).json({
//                 success: false,
//                 error: 'code, discountType, and discountValue are required',
//             });
//         }
//         if (!['percentage', 'flat'].includes(discountType)) {
//             return res.status(400).json({ success: false, error: "discountType must be 'percentage' or 'flat'" });
//         }
//         if (discountType === 'percentage' && (discountValue <= 0 || discountValue > 100)) {
//             return res.status(400).json({ success: false, error: 'Percentage discount must be between 1 and 100' });
//         }
//         // 🔥 FIX: flat discounts had no validation at all — an admin could
//         // create a promo with discountValue <= 0, which validatePromoCode
//         // would then apply as a zero or negative discount, effectively
//         // increasing the customer's total instead of reducing it.
//         if (discountType === 'flat' && discountValue <= 0) {
//             return res.status(400).json({ success: false, error: 'Flat discount must be greater than 0' });
//         }
//         // Extra guard: maxDiscountAmt / minOrderAmt shouldn't be negative either.
//         if (maxDiscountAmt != null && maxDiscountAmt < 0) {
//             return res.status(400).json({ success: false, error: 'Max discount amount cannot be negative' });
//         }
//         if (minOrderAmt != null && minOrderAmt < 0) {
//             return res.status(400).json({ success: false, error: 'Minimum order amount cannot be negative' });
//         }

//         const existing = await PromoCode.findOne({ code: code.toUpperCase() });
//         if (existing) {
//             return res.status(409).json({ success: false, error: 'A coupon with this code already exists' });
//         }

//         const promo = await PromoCode.create({
//             code: code.toUpperCase(),
//             discountType,
//             discountValue,
//             maxDiscountAmt: maxDiscountAmt || undefined,
//             minOrderAmt: minOrderAmt || 0,
//             usageLimit: usageLimit || undefined,
//             expiresAt: expiresAt ? new Date(expiresAt) : undefined,
//             isActive: true,
//         });

//         res.status(201).json({ success: true, promo });
//     } catch (err) {
//         console.error('createPromoCode error:', err);
//         res.status(500).json({ success: false, error: 'Failed to create promo code' });
//     }
// };



// export const updatePromoCode = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const {
//             code,
//             discountType,
//             discountValue,
//             maxDiscountAmt,
//             minOrderAmt,
//             usageLimit,
//             expiresAt,
//         } = req.body;

//         // 1. Basic Validation (Ekdum Create jaisa)
//         if (!code || !discountType || discountValue == null) {
//             return res.status(400).json({
//                 success: false,
//                 error: 'code, discountType, and discountValue are required',
//             });
//         }

//         if (!['percentage', 'flat'].includes(discountType)) {
//             return res.status(400).json({ success: false, error: "discountType must be 'percentage' or 'flat'" });
//         }

//         if (discountType === 'percentage' && (discountValue <= 0 || discountValue > 100)) {
//             return res.status(400).json({ success: false, error: 'Percentage discount must be between 1 and 100' });
//         }

//         if (discountType === 'flat' && discountValue <= 0) {
//             return res.status(400).json({ success: false, error: 'Flat discount must be greater than 0' });
//         }

//         if (maxDiscountAmt != null && maxDiscountAmt < 0) {
//             return res.status(400).json({ success: false, error: 'Max discount amount cannot be negative' });
//         }

//         if (minOrderAmt != null && minOrderAmt < 0) {
//             return res.status(400).json({ success: false, error: 'Minimum order amount cannot be negative' });
//         }

//         // 2. Check for existing code, BUT ignore the current promo's ID
//         const existing = await PromoCode.findOne({
//             code: code.toUpperCase(),
//             _id: { $ne: id } // Mongo query: id should NOT equal the current id
//         });

//         if (existing) {
//             return res.status(409).json({ success: false, error: 'A coupon with this code already exists' });
//         }

//         // 3. Update the document
//         const promo = await PromoCode.findByIdAndUpdate(
//             id,
//             {
//                 code: code.toUpperCase(),
//                 discountType,
//                 discountValue,
//                 maxDiscountAmt: maxDiscountAmt || undefined,
//                 minOrderAmt: minOrderAmt || 0,
//                 usageLimit: usageLimit || undefined,
//                 expiresAt: expiresAt ? new Date(expiresAt) : undefined,
//             },
//             { new: true, runValidators: true } // Return updated document
//         );

//         if (!promo) {
//             return res.status(404).json({ success: false, error: 'Promo code not found' });
//         }

//         res.status(200).json({ success: true, promo });
//     } catch (err) {
//         console.error('updatePromoCode error:', err);
//         res.status(500).json({ success: false, error: 'Failed to update promo code' });
//     }
// };


// export const listPromoCodes = async (req, res) => {
//     try {
//         const promos = await PromoCode.find().sort({ createdAt: -1 });
//         res.status(200).json({ success: true, promos });
//     } catch (err) {
//         console.error('listPromoCodes error:', err);
//         res.status(500).json({ success: false, error: 'Failed to fetch promo codes' });
//     }
// };


// export const activatePromoCode = async (req, res) => {
//     try {
//         const promo = await PromoCode.findByIdAndUpdate(
//             req.params.id,
//             { isActive: true },
//             { new: true }
//         );
//         if (!promo) {
//             return res.status(404).json({ success: false, error: 'Promo code not found' });
//         }
//         res.status(200).json({ success: true, promo });
//     } catch (err) {
//         console.error('activatePromoCode error:', err);
//         res.status(500).json({ success: false, error: 'Failed to activate promo code' });
//     }
// };


// export const deactivatePromoCode = async (req, res) => {
//     try {
//         const promo = await PromoCode.findByIdAndUpdate(
//             req.params.id,
//             { isActive: false },
//             { new: true }
//         );
//         if (!promo) {
//             return res.status(404).json({ success: false, error: 'Promo code not found' });
//         }
//         res.status(200).json({ success: true, promo });
//     } catch (err) {
//         console.error('deactivatePromoCode error:', err);
//         res.status(500).json({ success: false, error: 'Failed to deactivate promo code' });
//     }
// };