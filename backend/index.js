
// ===================================> IMPORTS & CONFIG <=================================== //
import express from "express";
import cors from "cors";
import "dotenv/config"; // Env variables load karne ke liye
import getConnection from "./src/config/db.config.js";
import cookieParser from 'cookie-parser';


// ---- Routers (Client) ----
import authRoute from "./src/routes/auth.route.js";
import userRoute from "./src/routes/user.route.js";
import productRoute from "./src/routes/product.route.js";
import cartRoute from "./src/routes/cart.route.js";
import orderRoute from "./src/routes/order.route.js";
import addressRoute from "./src/routes/address.route.js";
import stripeRoute from "./src/routes/stripe.route.js";
import promoRoutes from "./src/routes/promot.route.js"

// ---- Routers (Admin) ----
import adminAuthRoute from "./src/routes/admin-auth.route.js";
import adminSettingsRoute from "./src/routes/admin-settings.route.js";
import dashboardRoute from "./src/routes/dashboard.route.js";
import { stripeWebhook } from "./src/controllers/stripe.controller.js"; 


// Initialization
const app = express();
const port = process.env.PORT || 3001;

// CORS Setup (Vercel deployment friendly)
const allowedOrigins = process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : [];



app.post('/api/stripe/webhook', express.raw({ type: 'application/json' }), stripeWebhook);


app.use(cookieParser());
// app.use(cors({ origin: process.env.CLIENT_URL, credentials: true })); // wildcard '*' nahi chalega cookie ke sath

// ===================================> MIDDLEWARES <=================================== //
app.use(
    cors({
        origin: allowedOrigins,
        methods: ["POST", "GET", "PUT", "DELETE", "PATCH"],
        credentials: true,
    })
);

app.use(express.json());

// ===================================> DATABASE CONNECTION <=================================== //
getConnection();

// ===================================> HEALTH CHECK ROUTE <=================================== //
app.get("/", (req, res) => {
    res.status(200).json({ status: "Success", message: "Shopix API is running smoothly 🚀" });
});

// ===================================> API ROUTES (CLIENT) <=================================== //
// Standardizing all client-facing routes with '/api/v1/...' or just '/api/...'
app.use("/api/auth", authRoute);           // Handles: /login, /signup, /verify, etc.
app.use("/api/users", userRoute);       // Replaced "/account" for standard naming
app.use("/api/products", productRoute); 
app.use("/api/cart", cartRoute);
app.use("/api/orders", orderRoute);
app.use("/api/address", addressRoute);
app.use("/api/stripe", stripeRoute);
app.use('/api/promo', promoRoutes);

// ===================================> API ROUTES (ADMIN) <=================================== //
// Isolating all admin routes under '/api/admin/...'
app.use("/api/admin/auth", adminAuthRoute);
app.use("/api/admin/settings", adminSettingsRoute);
app.use("/api/admin/dashboard", dashboardRoute);


// ===================================> GLOBAL ERROR HANDLER <=================================== //
// Agar user kisi aisi API par hit kare jo exist nahi karti (404 Fallback)
app.use((req, res, next) => {
    res.status(404).json({ success: false, error: "API Route Not Found!" });
});


// ===================================> SERVER START <=================================== //
app.listen(port, (error) => {
    if (!error) {
        console.log(`✅ Server is running on port ${port}`);
    } else {
        console.error("❌ Server Error :", error);
    }
}); 