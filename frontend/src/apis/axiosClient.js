
import axios from "axios";
import { showToast } from "../components/showToast";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
});

// Flag to prevent multiple toasts (jo humne admin panel me fix kiya tha)
let isNavigatingToLogin = false;

// ── REQUEST INTERCEPTOR ──
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('auth-token');
        if (token) {
            config.headers['auth-token'] = token;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// ── RESPONSE INTERCEPTOR ──
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const status = error.response?.status;
        const requestUrl = error.config?.url || "";

        // Array me wo saare routes jahan 401 error se logout NAHI karna hai
        const excludedRoutes = [
            '/login',
            '/admin/auth/login',
            '/register',
            '/forgotPass',
            '/getOtpTimer',
            '/updatePassword',
            '/changepassword',
        ];

        const isExcludedRoute = excludedRoutes.some(route => requestUrl.includes(route));

        // 🚨 NAYA LOGIC: Check for both Expired Token (401) OR Deleted User (404 on profile route)
        const isTokenExpiredError = status === 401 && !isExcludedRoute;
        const isUserDeletedError = status === 404 && requestUrl.includes('/profile');

        // Agar token invalid hai YA user database se delete ho chuka hai
        if (isTokenExpiredError || isUserDeletedError) {

            // Multiple toasts ko block karne ke liye flag check
            if (isNavigatingToLogin) {
                return new Promise(() => { });
            }

            isNavigatingToLogin = true;
            console.error("Session Invalid or User Deleted! Logging out...");

            // Token uda do
            localStorage.removeItem('auth-token');

            // Error ke hisab se sahi message dikhao
            if (isUserDeletedError) {
                showToast("Account no longer exists. Logging out...", "error");
            } else {
                showToast("Session expired. Please log in again.", "error");
            }

            // Redirect user to login page
            setTimeout(() => {
                isNavigatingToLogin = false; // Reset flag just in case
                window.location.href = '/login';
            }, 2000);

            // Promise ko yahin block kardo taaki components me crash na ho
            return new Promise(() => { });
        }

        // Hamesha reject return karo taaki UI components ka `catch` block chale baaki errors ke liye
        return Promise.reject(error);
    }
);

export default api;