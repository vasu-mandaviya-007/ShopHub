import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { getUserProfileApi } from "../apis/userApi";
import { showToast } from "../components/showToast";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [isUserLoading, setIsUserLoading] = useState(true);
    const [userError, setUserError] = useState(null);

    const getUserProfile = useCallback(async () => {
        setIsUserLoading(true);
        setUserError(null);
        try {
            const data = await getUserProfileApi();
            if (data.success) {
                setUser(data.user);
                return true;
            } else {
                setUser(null);
                setUserError(data.error || "Your session has expired.");
                return false;
            }
        } catch (err) {
            console.error("getUserProfile:", err);
            setUser(null);
            setUserError("Couldn't verify your session. Please check your connection.");
            return false;
        } finally {
            setIsUserLoading(false);
        }
    }, []);

    useEffect(() => {
        const hasToken = !!localStorage.getItem("auth-token");
        if (hasToken) {
            getUserProfile();
        } else {
            setIsUserLoading(false);
        }
    }, [getUserProfile]);


    const login = async (tokenData, successMessage = 'Login successful!') => {

        localStorage.setItem('auth-token', tokenData);

        try {

            const success = await getUserProfile();

            if (success) {
                showToast?.(successMessage, 'success');
            } else {
                setUser(null);
                localStorage.removeItem('auth-token');
                showToast?.('Failed to fetch user profile.', 'error');
            }

        } catch (error) {

            console.error("Login flow error:", error);
            setUser(null);
            localStorage.removeItem('auth-token');
            showToast?.('Something went wrong during login.', 'error');

        }

    };

    const contextValue = {
        user,
        setUser,
        login,
        isUserLoading,
        userError,
        getUserProfile,
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useUser must be used within a AuthProvider");
    return ctx;
};