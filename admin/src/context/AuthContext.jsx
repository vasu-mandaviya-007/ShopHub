
import React, { createContext, useContext, useState, useEffect } from 'react';
import { getProfile } from '../apis/adminApi';
import { showToast } from '../components/showToast';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [admin, setAdmin] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchProfile = async (authToken) => {

        try {

            const data = await getProfile();

            if (data.success && data.admin) {
                setAdmin(data.admin);
                return true;
            }

            return false;

        } catch (error) {
            console.error("Profile fetch failed:", error);

            const errorMessage = error.response?.data?.error || 'Network error while syncing profile.';

            showToast?.(errorMessage, 'error');

            return false;
        }
    };

    useEffect(() => {
        const verifySession = async () => {
            const storedToken = localStorage.getItem('admin-token');

            if (!storedToken) {
                setLoading(false);
                return;
            }

            setToken(storedToken);
            const success = await fetchProfile(storedToken);

            if (!success) {
                localStorage.removeItem('admin-token');
                setToken(null);
                setAdmin(null);
                showToast?.('Session expired. Please log in again.', 'info');
            }
            setLoading(false);
        };

        verifySession();
    }, []);


    const login = async (tokenData, adminData) => {

        localStorage.setItem('admin-token', tokenData);

        try {

            if (adminData) {
                setToken(tokenData);
                setAdmin(adminData);
                showToast?.(`Welcome back, ${adminData.name.split(' ')[0]}!`, 'success');
            } else {

                const success = await fetchProfile(tokenData);
                if (success) {
                    setToken(tokenData);
                    showToast?.('Login successful!', 'success');
                } else {
                    setToken(null);
                    setAdmin(null);
                    localStorage.removeItem('admin-token');
                }
            }

        } catch (error) {

            console.error("Login flow error:", error);
            setToken(null);
            setAdmin(null);
            localStorage.removeItem('admin-token');
            showToast?.('Something went wrong during login.', 'error');

        }
    };


    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

    const triggerLogout = () => {
        setIsLogoutModalOpen(true);
    };

    const cancelLogout = () => {
        setIsLogoutModalOpen(false);
    };

    const confirmLogout = () => {
        setToken(null);
        setAdmin(null);
        localStorage.removeItem('admin-token');
        showToast?.('Logged out successfully.', 'info');
        setIsLogoutModalOpen(false);
    };


    const updateAdminDetails = (updatedAdminData) => {
        setAdmin(prev => {
            const nextData = { ...prev, ...updatedAdminData };
            localStorage.setItem('admin-user', JSON.stringify(nextData));
            return nextData;
        });
    };

    const initials = admin?.name
        ? admin.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
        : 'A';

    const value = {
        admin,
        setAdmin,
        token,
        loading,
        isAuthenticated: !!token,
        initials,
        login,
        confirmLogout,
        updateAdminDetails,
        isLogoutModalOpen, setIsLogoutModalOpen,
        cancelLogout,
        triggerLogout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuthContext = () => {
    return useContext(AuthContext);
};