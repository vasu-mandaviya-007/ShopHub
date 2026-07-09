import Users from '../models/user.model.js';
import bcrypt from 'bcrypt';

 

// Backend: getAllCustomers controller
export const getAllCustomers = async (req, res) => {
    try {
        // Aggregation pipeline to join Users with Orders
        const users = await Users.aggregate([
            {
                $match: { role: "user" } // Sirf customers ko fetch karo
            },
            {
                // Orders collection se data uthao (Assuming aapke order collection ka naam 'orders' hai)
                $lookup: {
                    from: "orders",
                    localField: "_id",        // User ka ID
                    foreignField: "userId",   // Order me jo user ka ID save hota hai
                    as: "customerOrders"
                }
            },
            {
                $addFields: {
                    // 1. Total Orders count (Cancelled ko chhod kar)
                    totalOrders: {
                        $size: {
                            $filter: {
                                input: "$customerOrders",
                                as: "order",
                                cond: { $ne: ["$$order.status", "Cancelled"] }
                            }
                        }
                    },
                    // 2. Total Spent (Sirf Paid ya Delivered COD)
                    totalSpent: {
                        $sum: {
                            $map: {
                                input: {
                                    $filter: {
                                        input: "$customerOrders",
                                        as: "order",
                                        cond: {
                                            $or: [
                                                { $and: [{ $eq: ["$$order.payment.method", "stripe"] }, { $eq: ["$$order.payment.status", "Paid"] }] },
                                                { $and: [{ $eq: ["$$order.payment.method", "cod"] }, { $eq: ["$$order.status", "Delivered"] }] }
                                            ]
                                        }
                                    }
                                },
                                as: "validOrder",
                                in: "$$validOrder.pricing.total" // Ya jo bhi field me order ka total save hota hai
                            }
                        }
                    }
                }
            },
            {
                // Faltu ka heavy data (orders array) hata do taaki API fast rahe
                $project: {
                    customerOrders: 0
                }
            },
            {
                $sort: { createdAt: -1 }
            }
        ]);

        res.json({
            success: true,
            users: users
        });
    } catch (err) {
        console.error('GET /allusers error:', err);
        res.status(500).json({ success: false, error: 'Failed to fetch customers.' });
    }
};

export const updateCustomer = async (req, res) => {
    try {
        const userId = req.params.id;
        const { name, email, phone, status } = req.body;

        // Security/Validation: Prevent MongoDB CastError if ID is malformed
        if (!mongoose.isValidObjectId(userId)) {
            return res.status(400).json({ success: false, error: 'Invalid customer ID format.' });
        }

        const updates = {};
        if (name) updates.name = name.trim();
        if (email) updates.email = email.trim().toLowerCase();
        if (phone !== undefined) updates.phone = phone.trim();
        if (status) updates.status = status;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ success: false, error: 'No fields provided to update.' });
        }

        // Check if the new email is already taken by another user
        if (email) {
            const existingUser = await Users.findOne({ email: updates.email, _id: { $ne: userId } });
            if (existingUser) {
                // Changed to 409 Conflict which is standard for duplicate resources
                return res.status(409).json({ success: false, error: 'Email is already in use by another customer.' });
            }
        }

        const updatedUser = await Users.findByIdAndUpdate(
            userId,
            { $set: updates },
            { new: true, runValidators: true }
        ).select('-password -otp -otpExpiry'); // Ensuring all sensitive fields are excluded

        if (!updatedUser) {
            return res.status(404).json({ success: false, error: 'Customer not found.' });
        }

        res.json({
            success: true,
            message: 'Customer updated successfully.',
            user: updatedUser,
        });

    } catch (err) {
        console.error('PUT /admin/update/:id error:', err);
        res.status(500).json({ success: false, error: 'Failed to update customer.' });
    }
};

// ── DELETE /admin/delete/:id ───────────────────────────────────────────────
export const deleteCustomer = async (req, res) => {
    try {
        const userId = req.params.id;

        if (!mongoose.isValidObjectId(userId)) {
            return res.status(400).json({ success: false, error: 'Invalid customer ID format.' });
        }

        // NOTE FOR PRODUCTION E-COMMERCE: 
        // It's highly recommended to use "Soft Delete" (updating a status like isActive: false)
        // instead of actual deletion if the customer has existing order history.
        const deletedUser = await Users.findByIdAndDelete(userId);

        if (!deletedUser) {
            return res.status(404).json({ success: false, error: 'Customer not found.' });
        }

        res.json({
            success: true,
            message: 'Customer deleted successfully.',
        });

    } catch (err) {
        console.error('DELETE /admin/delete/:id error:', err);
        res.status(500).json({ success: false, error: 'Failed to delete customer.' });
    }
}; 

// ── GET /account/profile ──────────────────────────────────────────────────────
export const getProfile = async (req, res) => {
    try {
        // req.user.id comes from auth middleware, so it's usually safe, but good to ensure
        const user = await Users.findById(req.user.id).select('-password -otp -otpExpiry');

        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }

        res.json({ success: true, user });
    } catch (err) {
        console.error('getProfile error:', err);
        res.status(500).json({ success: false, error: 'Server error while fetching profile.' });
    }
};

// ── PUT /account/update ──────────────────────────────────────────────────────
export const updateProfile = async (req, res) => {
    try {
        const { name, phone } = req.body;

        const updates = {};
        if (name?.trim()) updates.name = name.trim();
        if (phone?.trim()) updates.phone = phone.trim();

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ success: false, error: 'No valid fields provided for update.' });
        }

        const user = await Users.findByIdAndUpdate(
            req.user.id,
            { $set: updates },
            { new: true, runValidators: true, select: '-password -otp -otpExpiry' }
        );

        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }

        res.json({ success: true, user, message: 'Profile updated successfully.' });
    } catch (err) {
        console.error('updateProfile error:', err);
        res.status(500).json({ success: false, error: 'Server error while updating profile.' });
    }
};

// ── POST /account/changepassword ──────────────────────────────────────────────
export const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ success: false, error: 'Both current and new passwords are required' });
        }

        // E-commerce security standard: Passwords should be at least 8 characters
        if (newPassword.length < 8) {
            return res.status(400).json({ success: false, error: 'New password must be at least 8 characters long.' });
        }

        const user = await Users.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }

        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, error: 'Current password is incorrect' });
        }

        // Prevent reusing the same old password
        const isSamePassword = await bcrypt.compare(newPassword, user.password);
        if (isSamePassword) {
            return res.status(400).json({ success: false, error: 'New password cannot be the same as the old password.' });
        }

        const saltRounds = 10;
        const hashed = await bcrypt.hash(newPassword, saltRounds);

        user.password = hashed;
        await user.save();

        res.json({ success: true, message: 'Password updated successfully' });
    } catch (err) {
        console.error('changePassword error:', err);
        res.status(500).json({ success: false, error: 'Server error while changing password.' });
    }
};



// const updateCustomer = async (req, res) => {
//     try {
//         const userId = req.params.id;
//         const { name, email, phone, status } = req.body;

//         const updates = {};
//         if (name) updates.name = name.trim();
//         if (email) updates.email = email.trim().toLowerCase();
//         if (phone !== undefined) updates.phone = phone.trim();
//         if (status) updates.status = status;

//         if (Object.keys(updates).length === 0) {
//             return res.status(400).json({ success: false, error: 'No fields to update.' });
//         }

//         // Check if the new email is already taken by another user
//         if (email) {
//             const existingUser = await Users.findOne({ email: updates.email, _id: { $ne: userId } });
//             if (existingUser) {
//                 return res.status(400).json({ success: false, error: 'Email is already in use by another customer.' });
//             }
//         }

//         const updatedUser = await Users.findByIdAndUpdate(
//             userId,
//             { $set: updates },
//             { new: true, runValidators: true }
//         ).select('-password'); // Exclude password from the response

//         if (!updatedUser) {
//             return res.status(404).json({ success: false, error: 'Customer not found.' });
//         }

//         res.json({
//             success: true,
//             message: 'Customer updated successfully.',
//             user: updatedUser,
//         });

//     } catch (err) {
//         console.error('PUT /admin/update/:id error:', err);
//         res.status(500).json({ success: false, error: 'Failed to update customer.' });
//     }
// }


// const deleteCustomer = async (req, res) => {
//     try {
//         const userId = req.params.id;

//         const deletedUser = await Users.findByIdAndDelete(userId);

//         if (!deletedUser) {
//             return res.status(404).json({ success: false, error: 'Customer not found.' });
//         }

//         res.json({
//             success: true,
//             message: 'Customer deleted successfully.',
//         });

//     } catch (err) {
//         console.error('DELETE /admin/delete/:id error:', err);
//         res.status(500).json({ success: false, error: 'Failed to delete customer.' });
//     }
// }




// // ── GET /account/profile ──────────────────────────────────────────────────────
// const getProfile = async (req, res) => {
//     try {
//         const user = await Users.findById(req.user.id).select('-password');
//         if (!user) return res.status(404).json({ success: false, error: 'User not found' });
//         res.json({ success: true, user });
//     } catch (err) {
//         console.error('getProfile error:', err);
//         res.status(500).json({ success: false, error: 'Server error' });
//     }
// };

// // ── POST /account/update ──────────────────────────────────────────────────────
// const updateProfile = async (req, res) => {
//     try {
//         const { name, phone } = req.body;

//         const updates = {};
//         if (name?.trim()) updates.name = name.trim();
//         if (phone?.trim()) updates.phone = phone.trim();

//         const user = await Users.findByIdAndUpdate(
//             req.user.id,
//             { $set: updates },
//             { new: true, select: '-password' }
//         );

//         if (!user) return res.status(404).json({ success: false, error: 'User not found' });
//         res.json({ success: true, user });
//     } catch (err) {
//         console.error('updateProfile error:', err);
//         res.status(500).json({ success: false, error: 'Server error' });
//     }
// };

// // ── POST /account/changepassword ──────────────────────────────────────────────
// const changePassword = async (req, res) => {
//     try {
//         const { currentPassword, newPassword } = req.body;

//         if (!currentPassword || !newPassword)
//             return res.status(400).json({ success: false, error: 'Both fields are required' });

//         if (newPassword.length < 6)
//             return res.status(400).json({ success: false, error: 'New password must be at least 6 characters' });

//         const user = await Users.findById(req.user.id);
//         if (!user) return res.status(404).json({ success: false, error: 'User not found' });

//         const match = await bcrypt.compare(currentPassword, user.password);
//         if (!match)
//             return res.status(401).json({ success: false, error: 'Current password is incorrect' });

//         const hashed = await bcrypt.hash(newPassword, 10);
//         user.password = hashed;
//         await user.save();

//         res.json({ success: true, message: 'Password updated successfully' });
//     } catch (err) {
//         console.error('changePassword error:', err);
//         res.status(500).json({ success: false, error: 'Server error' });
//     }
// };

// export { getProfile, updateProfile, changePassword, getAllCustomers, updateCustomer, deleteCustomer };