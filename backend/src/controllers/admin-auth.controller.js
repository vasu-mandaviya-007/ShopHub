import Users from "../models/user.model.js";
import nodemailer from 'nodemailer';
import jwt from 'jsonwebtoken';
import crypto from 'crypto'; // Node.js built-in module for secure random numbers
import { deleteOldAvatar } from "../utils/delete-image.utils.js";
import sendMail from "../utils/sendMail.js";

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, 
    }
});

// ── 1. SEND OTP ──
export const sendAdminOtp = async (req, res) => {

    try {
        
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ success: false, error: 'Email is required' });
        }

        const user = await Users.findOne({ email });

        // Security: Generic error message to prevent email enumeration
        if (!user || user.role !== 'admin') {
            return res.status(401).json({
                success: false,
                error: 'Invalid credentials or unauthorized access.'
            });
        }

        // Generate Secure 6-digit OTP using crypto
        const generatedOtp = crypto.randomInt(100000, 999999).toString();
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 mins

        // Update user record
        user.otp = generatedOtp;
        user.otpExpiry = otpExpiry; 
        await user.save();

        // Send OTP Email using our utility
        // await transporter.sendMail({
        //     from: process.env.EMAIL_USER,
        //     to: email,
        //     subject: 'Shopix Admin - Login OTP',
        //     html: `<h3>Your Admin Login OTP is: <strong style="color: #0ea5e9;">${generatedOtp}</strong></h3><p>Valid for 10 minutes.</p>`
        // });

        const emailContent = `<h3>Your Admin Login OTP is: <strong style="color: #0ea5e9;">${generatedOtp}</strong></h3><p>Valid for 10 minutes.</p>`;

        await sendMail(email, 'Shopix Admin - Login OTP', emailContent);

        return res.status(200).json({
            success: true,
            message: 'OTP sent successfully to your registered admin email.'
        });

    } catch (err) {
        console.error('Send Admin OTP Error:', err);
        return res.status(500).json({
            success: false,
            error: 'Internal server error. Please try again later.'
        });
    }
};


// ── 2. VERIFY OTP ──
export const verifyAdminOTP = async (req, res) => { 
    try {
        const { email, otp } = req.body;
        if (!email || !otp) {
            return res.status(400).json({ success: false, error: 'Email and OTP are required' });
        }

        // Production Standard: Use Environment Variables for Demo Accounts
        console.log(process.env.DEMO_ADMIN_EMAIL);
        console.log(process.env.DEMO_ADMIN_OTP);
        if (email === process.env.DEMO_ADMIN_EMAIL && otp === process.env.DEMO_ADMIN_OTP) {
            
            const data = { user: { id: 'demo123', role: 'admin', isDemo: true } };
            const token = jwt.sign(data, process.env.JWT_SECRET, { expiresIn: '1d' }); // Short expiry for admin
            return res.json({ success: true, token, role: 'admin', message: 'Demo Login successful.' });
        }

        const user = await Users.findOne({ email });

        // Security: Ensure the user actually has admin rights before logging them in via this route
        if (!user || user.role !== 'admin') {
            return res.status(401).json({ success: false, error: 'Unauthorized access.' });
        }

        if (user.otp !== otp) return res.status(400).json({ success: false, error: 'Invalid OTP.' });
        if (new Date() > user.otpExpiry) return res.status(400).json({ success: false, error: 'OTP has expired.' });

        // Clear OTP after successful verification
        user.otp = null;
        user.otpExpiry = null;
        await user.save();

        const data = { user: { id: user.id, role: user.role } };
        // Admin token expiry should ideally be shorter (e.g., 1d) than standard user tokens
        const token = jwt.sign(data, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.json({ success: true, token, role: user.role, message: 'Login successful.' });

    } catch (err) {

        console.error('Verify OTP Error:', err);
        res.status(500).json({ success: false, error: 'Failed to verify OTP.' });

    }

};


// ── 3. GET PROFILE ──
export const getAdminProfile = async (req, res) => {
    try {
        if (req.user.isDemo) {
            return res.json({
                success: true,
                admin: {
                    name: 'Demo Admin',
                    email: process.env.DEMO_ADMIN_EMAIL,
                    role: 'admin',
                    isDemo: true
                }
            });
        }

        const admin = await Users.findById(req.user.id).select('-otp -otpExpiry -password'); // Ensure password isn't leaked if it exists

        if (!admin) {
            return res.status(404).json({ success: false, error: 'Admin not found.' });
        }
        
        res.json({ success: true, admin });
    } catch (err) {
        console.error('Fetch Admin Error:', err);
        res.status(500).json({ success: false, error: 'Server error while fetching profile.' });
    }
};


// ── 4. UPDATE PROFILE ──
export const updateAdminProfile = async (req, res) => { 
    try {
        // Prevent demo users from updating profile
        if (req.user.isDemo) {
            return res.status(403).json({ success: false, error: 'Demo admins cannot update profiles.' });
        }

        const { name, email, phone, location } = req.body;

        if (!name || !email) {
            return res.status(400).json({ success: false, error: 'Name and email are required.' });
        }

        const existingUser = await Users.findOne({ email, _id: { $ne: req.user.id } });
        if (existingUser) {
            return res.status(409).json({ success: false, error: 'Email is already in use.' }); // 409 Conflict is better here
        }

        const currentUser = await Users.findById(req.user.id);
        if (!currentUser) {
            return res.status(404).json({ success: false, error: 'Admin not found.' });
        }

        const oldAvatarUrl = currentUser.avatar;
        const updates = {};
        
        if (name) updates.name = name.trim();
        if (email) updates.email = email.trim();
        if (phone) updates.phone = phone.trim();
        if (location) updates.location = location.trim();

        if (req.file && req.file.path) {
            updates.avatar = req.file.path; 
        }

        const updatedAdmin = await Users.findByIdAndUpdate(
            req.user.id,
            { $set: updates },
            { new: true, runValidators: true } // Mongoose schema validations run on update
        ).select('-otp -otpExpiry');

        // Background Deletion logic isolated to utility function
        if (req.file && req.file.path && oldAvatarUrl) {
            deleteOldAvatar(oldAvatarUrl);
        }

        res.json({ success: true, admin: updatedAdmin, message: 'Profile updated successfully.' });

    } catch (err) {
        console.error('Update Admin Error:', err);
        res.status(500).json({ success: false, error: 'Server error while updating profile.' });
    }
};



