

// import Users from '../models/user.model.js';
// import jwt from 'jsonwebtoken';
// import bcrypt from 'bcrypt';
// import Otp from '../models/otp.model.js';
// import crypto from 'crypto';
// import sendMail from '../utils/sendMail.js';

// // =================> LOGIN <================= //
// export const login = async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         // 1. Missing Input Error (400 Bad Request)
//         if (!email || !password) {
//             return res.status(400).json({ success: false, error: 'Email and password are required' });
//         }

//         // 2. Case-insensitive email check
//         const user = await Users.findOne({ email: email.toLowerCase().trim() });

//         if (!user) {
//             return res.status(401).json({ success: false, error: 'Invalid email or password' }); // Don't reveal exactly which one is wrong for security
//         }

//         const passcompare = await bcrypt.compare(password, user.password);

//         if (!passcompare) {
//             return res.status(401).json({ success: false, error: 'Invalid email or password' });
//         }

//         const data = { user: { id: user.id } };
//         const token = jwt.sign(data, process.env.JWT_SECRET || 'secret_ecom', { expiresIn: '7d' });

//         return res.status(200).json({ success: true, token });

//     } catch (error) {
//         console.error("Login Error:", error);
//         return res.status(500).json({ success: false, error: 'Internal Server Error' });
//     }
// };

// // =================> REGISTER <================= //
// export const register = async (req, res) => {
//     try {
//         const { username, email, password } = req.body;

//         if (!username || !email || !password) {
//             return res.status(400).json({ success: false, error: "All fields are required" });
//         }

//         let check = await Users.findOne({ email: email.toLowerCase().trim() });

//         if (check) {
//             // 409 Conflict is better here, but 400 is also acceptable
//             return res.status(409).json({ success: false, error: "User already exists with this email" });
//         }

//         let cart = {};
//         for (let i = 0; i < 300; i++) {
//             cart[i] = 0;
//         }

//         const hashedpass = await bcrypt.hash(password, 10);

//         const user = new Users({
//             name: username.trim(),
//             email: email.toLowerCase().trim(),
//             password: hashedpass,
//             cartData: cart,
//         });

//         await user.save();

//         const data = { user: { id: user.id } };
//         const token = jwt.sign(data, process.env.JWT_SECRET || 'secret_ecom', { expiresIn: '7d' });

//         // 201 Created (Resource banne par 201 use hota hai, 200 nahi)
//         res.status(201).json({ success: true, token });

//     } catch (error) {
//         console.error("Register Error:", error);
//         res.status(500).json({ success: false, error: "Internal Server Error" });
//     }
// };

// // =================> FORGET PASSWORD <================= //
// export const forgetPass = async (req, res) => {
//     try {
//         const { email } = req.body;

//         if (!email) {
//             return res.status(400).json({ success: false, error: "Email is required." });
//         }

//         const formattedEmail = email.toLowerCase().trim();
//         const user = await Users.findOne({ email: formattedEmail });

//         // ── SECURITY FIX: Prevent Email Enumeration ──
//         // Agar user nahi mila, tab bhi success message bhejo taaki hacker guess na kar paye
//         // Note: OTP actual me generate nahi hoga backend me, bas response jayega
//         if (!user) {
//             return res.status(200).json({
//                 success: true,
//                 message: "If an account with that email exists, an OTP has been sent."
//             });
//         }

//         let check = await Otp.findOne({ email: formattedEmail });

//         if (!check) {
//             check = new Otp({
//                 email: formattedEmail,
//                 otp: { otp: null, sendtime: null, token: null },
//             });
//         } 

//         // ── RATE LIMITING (Spam Prevention) ──
//         // if (check.otp.otp && check.otp.sendtime && check.otp.sendtime > Date.now()) {
//         //     const waitTime = new Date(check.otp.sendtime).toLocaleTimeString();
//         //     return res.status(429).json({
//         //         success: false,
//         //         error: `Please wait until ${waitTime} to request another OTP.`,
//         //     });
//         // }

//         // ── PRODUCTION STANDARD OTP GENERATION ──
//         const generatedOtp = crypto.randomInt(100000, 999999).toString();
//         const token = crypto.randomBytes(32).toString("hex");

//         check.otp.otp = generatedOtp;
//         check.otp.sendtime = Date.now() + 3 * 60 * 1000; // 3 minutes expiry
//         check.otp.token = token;

//         await check.save();

//         // ── PROFESSIONAL EMAIL TEMPLATE ──
//         const emailHtml = `
//             <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
//                 <h2>Password Reset Request</h2>
//                 <p>Hello,</p>
//                 <p>We received a request to reset the password for your <strong>Shopix</strong> account.</p>
//                 <p>Your verification OTP is: <strong style="font-size: 24px; color: #0ea5e9; letter-spacing: 2px;">${generatedOtp}</strong></p>
//                 <p style="color: #666; font-size: 14px;">This OTP is valid for 3 minutes. If you did not request this, please ignore this email.</p>
//             </div>
//         `;

//         // ── ISOLATED EMAIL ERROR HANDLING ──
//         try {
//             await sendMail(formattedEmail, 'ShopHub - Password Reset OTP', emailHtml);
//         } catch (emailError) {
//             console.error("Failed to send OTP email:", emailError);
//             // Agar email fail hota hai, toh API yaha se 500 return karegi,
//             // Par main execution block break nahi hoga.
//             return res.status(500).json({
//                 success: false,
//                 error: "Failed to send email. Please try again later."
//             });
//         }

//         // Success Response
//         res.status(200).json({
//             success: true,
//             message: "If an account with that email exists, an OTP has been sent.", // Kept generic
//             token, // Token sent to frontend to pass in verifyOtp
//         });

//     } catch (error) {
//         console.error("Error in forgetPass:", error);
//         res.status(500).json({ success: false, error: "An internal server error occurred." });
//     }
// };


// // =================> VERIFY OTP <================= //
// export const verifyOtp = async (req, res) => {
//     // 🚨 FIX: Token is mandatory to prevent OTP collisions across different users
//     const { otp, token } = req.body;

//     if (!otp || !token) {
//         return res.status(400).json({ success: false, error: 'OTP and session token are required' });
//     }

//     try {
//         const finduser = await Otp.findOne({ 'otp.otp': otp, 'otp.token': token });

//         if (!finduser) {
//             return res.status(400).json({ success: false, error: 'Invalid OTP' });
//         }

//         if (new Date(finduser.otp.sendtime).getTime() < Date.now()) {
//             return res.status(400).json({ success: false, error: 'OTP has expired. Please request a new one.' });
//         }

//         // Keep the token alive for the updatePass step, just nullify the OTP itself
//         finduser.otp.otp = null;
//         await finduser.save();

//         res.status(200).json({
//             success: true,
//             message: 'OTP verified successfully',
//         });

//     } catch (err) {
//         console.error('Error verifying OTP:', err);
//         res.status(500).json({ success: false, error: 'Internal server error' });
//     }
// };

// // =================> UPDATE PASSWORD <================= //
// export const updatePass = async (req, res) => {
//     const { password, token } = req.body;

//     if (!password || !token) {
//         return res.status(400).json({ success: false, error: "New password and session token are required" });
//     }

//     // Password strength check (Optional but good for security)
//     if (password.length < 6) {
//         return res.status(400).json({ success: false, error: "Password must be at least 6 characters long" });
//     }

//     try {
//         const otpRecord = await Otp.findOne({ 'otp.token': token });

//         if (!otpRecord) {
//             // 401/403 is better here as the session is invalid/unauthorized
//             return res.status(401).json({ success: false, error: "Invalid or expired session token" });
//         }

//         // Session valid for 10 minutes total from OTP request
//         if (new Date(otpRecord.otp.sendtime).getTime() + 10 * 60 * 1000 < Date.now()) {
//             return res.status(401).json({ success: false, error: "Session expired. Please start over." });
//         }

//         const user = await Users.findOne({ email: otpRecord.email });
//         if (!user) {
//             return res.status(404).json({ success: false, error: "User account not found" });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);
//         user.password = hashedPassword;

//         // Complete Cleanup
//         otpRecord.otp.token = null;
//         otpRecord.otp.sendtime = null;
//         otpRecord.otp.otp = null;

//         await user.save();
//         await otpRecord.save();

//         res.status(200).json({ success: true, message: "Password updated successfully" });
//     } catch (err) {
//         console.error("Error updating password:", err);
//         res.status(500).json({ success: false, error: "An internal server error occurred" });
//     }
// };

// // =================> GET OTP TIMER <================= //
// export const getOtpTimer = async (req, res) => {
//     const { token } = req.body;

//     if (!token) {
//         return res.status(400).json({ success: false, error: 'Session token is required' });
//     }

//     try {
//         const finduser = await Otp.findOne({ 'otp.token': token });

//         if (!finduser) {
//             return res.status(404).json({ success: false, error: 'Session not found or expired' });
//         }

//         res.status(200).json({
//             success: true,
//             sendtime: finduser.otp.sendtime,
//         });

//     } catch (err) {
//         console.error("Error in getOtpTimer:", err);
//         return res.status(500).json({ success: false, error: 'Internal server error' });
//     }
// };






import Users from '../models/user.model.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import Otp from '../models/otp.model.js';
import crypto from 'crypto';
import sendMail from '../utils/sendMail.js';
import { emailPattern, passwordPattern, usernamePattern } from '../utils/patterns.js';

const isProd = process.env.NODE_ENV === 'production';

const RESET_COOKIE = 'resetToken';
const RESET_COOKIE_OPTS = {
    httpOnly: true,
    secure: isProd,          // must be true in prod (HTTPS only)
    sameSite: 'strict',
    maxAge: 3 * 60 * 1000,   // 3 minutes, same as OTP expiry
    path: '/',
};

// =================> LOGIN <================= //
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, error: 'Email and password are required' });
        }

        const user = await Users.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.status(401).json({ success: false, error: 'Invalid email or password' });
        }

        const passcompare = await bcrypt.compare(password, user.password);
        if (!passcompare) {
            return res.status(401).json({ success: false, error: 'Invalid email or password' });
        }

        const data = { user: { id: user.id } };
        const token = jwt.sign(data, process.env.JWT_SECRET, { expiresIn: '7d' });
        // NOTE: never fall back to a hardcoded secret like 'secret_ecom' in prod —
        // if JWT_SECRET is missing, fail loudly instead of silently using a weak default.
        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET is not set!');
            return res.status(500).json({ success: false, error: 'Server misconfiguration' });
        }

        return res.status(200).json({ success: true, token });

    } catch (error) {
        console.error("Login Error:", error);
        return res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
};

// =================> REGISTER <================= //
export const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ success: false, error: "All fields are required" });
        }

        // 🚨 FIX: server-side validation — frontend validation is bypassable
        if (!usernamePattern.test(username.trim())) {
            return res.status(400).json({ success: false, error: "Username must be at least 3 alphanumeric characters" });
        }
        if (!emailPattern.test(email.trim())) {
            return res.status(400).json({ success: false, error: "Invalid email address" });
        }
        if (!passwordPattern.test(password)) {
            return res.status(400).json({ success: false, error: "Password must be at least 8 characters with a number and a letter" });
        }

        const existing = await Users.findOne({ email: email.toLowerCase().trim() });
        if (existing) {
            return res.status(409).json({ success: false, error: "User already exists with this email" });
        }

        const cart = {};
        for (let i = 0; i < 300; i++) cart[i] = 0;

        const hashedpass = await bcrypt.hash(password, 10);

        const user = new Users({
            name: username.trim(),
            email: email.toLowerCase().trim(),
            password: hashedpass,
            cartData: cart,
        });

        await user.save();

        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET is not set!');
            return res.status(500).json({ success: false, error: 'Server misconfiguration' });
        }

        const token = jwt.sign({ user: { id: user.id } }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.status(201).json({ success: true, token });

    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({ success: false, error: "Internal Server Error" });
    }
};

// =================> FORGET PASSWORD <================= //
export const forgetPass = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ success: false, error: "Email is required." });
        }

        const formattedEmail = email.toLowerCase().trim();
        const user = await Users.findOne({ email: formattedEmail });

        // Prevent email enumeration — same response either way
        if (!user) {
            return res.status(200).json({
                success: true,
                message: "If an account with that email exists, an OTP has been sent."
            });
        }

        let record = await Otp.findOne({ email: formattedEmail });
        if (!record) {
            record = new Otp({ email: formattedEmail, otp: { otp: null, sendtime: null, token: null }, verified: false });
        }

        // ── RATE LIMITING (recommended) ──
        // Consider adding express-rate-limit on this route (e.g. 5 requests / 15 min per IP)
        // to stop OTP-spam abuse regardless of what's checked here.
        if (record.otp.otp && record.otp.sendtime && record.otp.sendtime > Date.now()) {

            const remainingSeconds = Math.ceil((record.otp.sendtime - Date.now()) / 1000);

            const minutes = Math.floor(remainingSeconds / 60);
            const seconds = remainingSeconds % 60;

            let timeText = "";
            if (minutes > 0) timeText += `${minutes} min `;
            if (seconds > 0) timeText += `${seconds} sec`;

            return res.status(429).json({
                success: false,
                error: `Please wait ${timeText.trim()} seconds before requesting another OTP.`,
            });
        }

        const generatedOtp = crypto.randomInt(100000, 999999).toString();
        const token = crypto.randomBytes(32).toString("hex");

        record.otp.otp = generatedOtp;
        record.otp.sendtime = Date.now() + 3 * 60 * 1000;
        record.otp.token = token;
        record.verified = false; // reset verification flag on every new OTP
        await record.save();

        const emailHtml = `
            <!DOCTYPE html>
            <html>
            <body style="margin:0; padding:0; background-color:#f4f4f5; font-family: Arial, Helvetica, sans-serif;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f5; padding: 40px 0;">
                <tr>
                <td align="center">
                    <table role="presentation" width="480" cellpadding="0" cellspacing="0" style="background-color:#ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.06);">

                    <!-- Header with gradient -->
                    <tr>
                        <td style="background: linear-gradient(135deg, #3b82f6, #22d3ee); padding: 32px 40px; text-align: center;">
                        <h1 style="margin:0; color:#ffffff; font-size: 22px; letter-spacing: 0.5px;">ShopHub</h1>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding: 40px;">
                        <h2 style="margin:0 0 12px; color:#18181b; font-size: 20px;">Password Reset Request</h2>
                        <p style="margin:0 0 20px; color:#52525b; font-size: 15px; line-height: 1.6;">
                            Hi there, we received a request to reset the password for your ShopHub account. Use the OTP below to continue.
                        </p>

                        <!-- OTP box -->
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin: 24px 0;">
                            <tr>
                            <td align="center" style="background-color:#f0f9ff; border: 1px solid #bae6fd; border-radius: 12px; padding: 20px;">
                                <span style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color:#0ea5e9;">
                                ${generatedOtp}
                                </span>
                            </td>
                            </tr>
                        </table>

                        <p style="margin:0 0 8px; color:#71717a; font-size: 13px;">
                            This OTP is valid for <strong>3 minutes</strong>.
                        </p>
                        <p style="margin:0; color:#71717a; font-size: 13px;">
                            If you didn't request this, you can safely ignore this email.
                        </p>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="padding: 20px 40px; background-color:#fafafa; text-align:center; border-top: 1px solid #f4f4f5;">
                        <p style="margin:0; color:#a1a1aa; font-size: 12px;">
                            © ${new Date().getFullYear()} ShopHub. All rights reserved.
                        </p>
                        </td>
                    </tr>

                    </table>
                </td>
                </tr>
            </table>
            </body>
            </html>
        `;

        try {
            await sendMail(formattedEmail, 'ShopHub - Password Reset OTP', emailHtml);
        } catch (emailError) {
            console.error("Failed to send OTP email:", emailError);
            return res.status(500).json({ success: false, error: "Failed to send email. Please try again later." });
        }

        // 🚨 SECURITY FIX: token no longer goes in the JSON body / localStorage.
        // It's set as an httpOnly cookie — JavaScript on the client can never read it.
        res.cookie(RESET_COOKIE, token, RESET_COOKIE_OPTS);

        res.status(200).json({
            success: true,
            message: "If an account with that email exists, an OTP has been sent.",
        });

    } catch (error) {
        console.error("Error in forgetPass:", error);
        res.status(500).json({ success: false, error: "An internal server error occurred." });
    }
};

// =================> VERIFY OTP <================= //
export const verifyOtp = async (req, res) => {
    const { otp } = req.body;
    const token = req.cookies?.[RESET_COOKIE]; // 🚨 read from httpOnly cookie, not body

    if (!otp || !token) {
        return res.status(400).json({ success: false, error: 'OTP and a valid session are required' });
    }

    try {
        const record = await Otp.findOne({ 'otp.otp': otp, 'otp.token': token });
        if (!record) {
            return res.status(400).json({ success: false, error: 'Invalid OTP' });
        }

        if (new Date(record.otp.sendtime).getTime() < Date.now()) {
            return res.status(400).json({ success: false, error: 'OTP has expired. Please request a new one.' });
        }

        record.otp.otp = null;   // OTP consumed, one-time use
        record.verified = true;  // 🚨 mark this reset session as OTP-verified
        await record.save();

        res.status(200).json({ success: true, message: 'OTP verified successfully' });

    } catch (err) {
        console.error('Error verifying OTP:', err);
        res.status(500).json({ success: false, error: 'Internal server error' });
    }
};

// =================> UPDATE PASSWORD <================= //
export const updatePass = async (req, res) => {
    const { password } = req.body;
    const token = req.cookies?.[RESET_COOKIE]; // 🚨 from cookie, not body

    if (!password || !token) {
        return res.status(400).json({ success: false, error: "New password and a valid session are required" });
    }
    if (!passwordPattern.test(password)) {
        return res.status(400).json({ success: false, error: "Password must be at least 8 characters with a number and a letter" });
    }

    try {
        const otpRecord = await Otp.findOne({ 'otp.token': token });
        if (!otpRecord) {
            return res.status(401).json({ success: false, error: "Invalid or expired session" });
        }

        // 🚨 defense in depth: can't skip straight to update-pass without verifying OTP first
        if (!otpRecord.verified) {
            return res.status(401).json({ success: false, error: "OTP not verified for this session" });
        }

        if (new Date(otpRecord.otp.sendtime).getTime() + 10 * 60 * 1000 < Date.now()) {
            return res.status(401).json({ success: false, error: "Session expired. Please start over." });
        }

        const user = await Users.findOne({ email: otpRecord.email });
        if (!user) {
            return res.status(404).json({ success: false, error: "User account not found" });
        }

        user.password = await bcrypt.hash(password, 10);

        otpRecord.otp.token = null;
        otpRecord.otp.sendtime = null;
        otpRecord.otp.otp = null;
        otpRecord.verified = false;

        await user.save();
        await otpRecord.save();

        res.clearCookie(RESET_COOKIE, { path: '/' }); // 🚨 session over, wipe the cookie
        res.status(200).json({ success: true, message: "Password updated successfully" });

    } catch (err) {
        console.error("Error updating password:", err);
        res.status(500).json({ success: false, error: "An internal server error occurred" });
    }
};

// =================> GET OTP TIMER <================= //
export const getOtpTimer = async (req, res) => {
    const token = req.cookies?.[RESET_COOKIE]; // 🚨 from cookie

    if (!token) {
        return res.status(400).json({ success: false, error: 'No active session found' });
    }

    try {
        const record = await Otp.findOne({ 'otp.token': token });
        if (!record) {
            return res.status(404).json({ success: false, error: 'Session not found or expired' });
        }

        res.status(200).json({ success: true, sendtime: record.otp.sendtime });

    } catch (err) {
        console.error("Error in getOtpTimer:", err);
        return res.status(500).json({ success: false, error: 'Internal server error' });
    }
};