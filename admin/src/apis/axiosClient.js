

import axios from "axios";
import { showToast } from "../components/showToast";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
});

// Endpoints where a 401 means "this login attempt was rejected,"
const PUBLIC_AUTH_PATHS = ['/admin/auth/send-otp', '/admin/auth/verify-otp'];

let isNavigatingToLogin = false;

// ── REQUEST INTERCEPTOR ──
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('admin-token');
        if (token) {
            config.headers['admin-token'] = token;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// ── RESPONSE INTERCEPTOR ──
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const requestUrl = error.config?.url || '';
        const isPublicAuthRequest = PUBLIC_AUTH_PATHS.some((path) => requestUrl.includes(path));


        if (status === 401 && !isPublicAuthRequest) {


            if (isNavigatingToLogin) {
                return new Promise(() => { });
            }

            isNavigatingToLogin = true;

            console.error('Token expired or invalid! Logging out...');
            localStorage.removeItem('admin-token');
            showToast('Session expired. Please log in again.', 'error');

            setTimeout(() => {
                isNavigatingToLogin = false;
                window.location.href = '/admin/login';
            }, 2000);

            return new Promise(() => { });
        }

        return Promise.reject(error);
    }
);

export default api;