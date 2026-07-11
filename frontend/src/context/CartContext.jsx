
import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { addToCartApi, getCartItemsApi, removeFromCartApi, updateQuantityCartApi } from "../apis/cartApi";
import { StoreSettingsContext } from "./StoreSettingsContext";
import Swal from "sweetalert2";
import { showToast } from "../components/showToast";

export const CartContext = createContext(null);

export const DEFAULT_SHIPPING_FEE = 99;

export const CartProvider = ({ children }) => {

    const requireAuth = (action = "do that") => { 
        Swal.fire({
            title: "Login Required",
            text: `Please login to ${action}.`,
            icon: "warning",
            confirmButtonText: "Login",
            showCancelButton: true,
            confirmButtonColor: "#f43f5e",
        }).then(({ isConfirmed }) => {
            if (isConfirmed) window.location.href = "/login";
        });
    };

    const { storeSettings } = useContext(StoreSettingsContext);

    // 🔥 FIX: State updated to hold the full cart object, defaulting to an empty items array
    const [cartData, setCartData] = useState({ items: [] });
    const [isCartLoading, setIsCartLoading] = useState(true);
    const [cartError, setCartError] = useState(null);
    const [actionLoading, setActionLoading] = useState({});


    /* ── Fetch cart ── */
    const getCartProduct = useCallback(async (isBackgroundUpdate = false) => {
        // Agar background update NAHI hai, tabhi poora skeleton dikhao
        if (!isBackgroundUpdate) {
            setIsCartLoading(true);
        }
        setCartError(null);

        try {
            const data = await getCartItemsApi();
            setCartData(data.cartData || { items: [] });

        } catch (err) {
            console.error("getCartProduct:", err);
            if (!isBackgroundUpdate) {
                setCartError("Couldn't load your cart.");
            }
        } finally {
            if (!isBackgroundUpdate) {
                setIsCartLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        const hasToken = !!localStorage.getItem("auth-token");
        if (hasToken) {
            getCartProduct();
        } else {
            setIsCartLoading(false);
        }
    }, [getCartProduct]);

    /* ── addToCart ── */
    const addToCart = async (itemId) => {

        if (!itemId) return;

        if (!localStorage.getItem("auth-token")) {
            requireAuth("add items to cart");
            return;
        }

        setActionLoading(prev => ({ ...prev, [itemId]: true }));

        const isExisting = cartData.items.some(i => i?.product?._id?.toString() === itemId.toString());

        // 🔥 FIX: Nested state update for optimistic UI
        if (isExisting) {
            setCartData(prev => ({
                ...prev, // Keep promo details intact
                items: prev.items.map(i => i?.product?._id?.toString() === itemId.toString()
                    ? { ...i, quantity: i.quantity + 1 }
                    : i
                )
            }));
        }

        try {
            const data = await addToCartApi({ itemId });

            if (data?.success) {
                await getCartProduct(true);
                showToast("Added to cart", "success", { position: "top-center", })
            } else {
                throw new Error("Backend rejected the addition");
            }
        } catch (err) {
            console.error("addToCart error:", err);
            await getCartProduct();
            const errorMessage = err.response?.data?.message
                || err.response?.data?.error
                || err.message
                || 'Network error. Please check your connection and try again.';
            showToast(errorMessage, "error");
        } finally {
            setActionLoading(prev => ({ ...prev, [itemId]: false }));
        }
    };

    /* ── RemoveFromCart (Entire Item Deletion) ── */
    const RemoveFromCart = async (itemId) => {
        if (!itemId) return;

        if (!localStorage.getItem("auth-token")) {
            requireAuth("remove items");
            return;
        }

        setActionLoading(prev => ({ ...prev, [itemId]: true }));

        const previousCart = cartData;

        // 🔥 FIX: Nested state update for optimistic UI
        setCartData(prev => ({
            ...prev,
            items: prev.items.filter(i => i?.product?._id?.toString() !== itemId.toString())
        }));

        try {
            const data = await removeFromCartApi({ itemId });

            if (data?.success) {
                showToast("Item removed", "info");
                await getCartProduct(true); // Refresh to sync active promos from backend
            } else {
                throw new Error("Backend rejected the removal");
            }
        } catch (err) {
            console.error("RemoveFromCart error:", err);
            setCartData(previousCart); // Rollback
            showToast("Failed to remove item.", "error");
        } finally {
            setActionLoading(prev => ({ ...prev, [itemId]: false }));
        }
    };

    /* ── UpdateCartQuantity ── */
    const UpdateCartQuantity = async (itemId, action) => {

        if (!itemId || !action) return;

        if (!localStorage.getItem("auth-token")) {
            requireAuth("update cart");
            return;
        }

        setActionLoading(prev => ({ ...prev, [itemId]: true }));

        const previousCart = cartData;

        // 🔥 FIX: Nested state update for optimistic UI
        // setCartData(prev => ({
        //     ...prev,
        //     items: prev.items.map(i => {
        //         if (i?.product?._id?.toString() === itemId.toString()) {
        //             return {
        //                 ...i,
        //                 quantity: action === "increment" ? i.quantity + 1 : i.quantity - 1
        //             };
        //         }
        //         return i;
        //     }).filter(i => i.quantity > 0)
        // }));

        try {
            const data = await updateQuantityCartApi(itemId, action);

            if (data?.success === false) {
                throw new Error("Backend update failed");
            } else {
                await getCartProduct(true); // Refresh to sync active promos from backend
            }
        } catch (err) {
            console.error("UpdateCartQuantity Error:", err);
            const errorMessage = err.response?.data?.message
                || err.response?.data?.error
                || err.message
                || 'Network error. Please check your connection and try again.';
            setCartData(previousCart); // Rollback
            showToast(errorMessage, "error");
        } finally {
            setActionLoading(prev => ({ ...prev, [itemId]: false }));
        }
    };

    /* ══════════════════════════════════════════════════════════════
       💸 FINANCIAL HELPERS — Updated to use cartData.items
    ══════════════════════════════════════════════════════════════════ */

    const getTotalCartItems = () => cartData.items.length || 0;

    const getTotalCartAmount = () => cartData.items.reduce(
        (sum, ci) => sum + (ci?.product?.new_price || 0) * (ci?.quantity || 0),
        0
    );

    const getShippingFee = () => {
        const subtotal = getTotalCartAmount();
        if (subtotal === 0) return 0;
        const freeShipTarget = Number(storeSettings?.freeShipAmt) || 999;
        return subtotal >= freeShipTarget ? 0 : DEFAULT_SHIPPING_FEE;
    };

    const getFinalTotal = () => getTotalCartAmount() + getShippingFee();

    const formatCurrency = (amount) => {
        let finalAmount = amount;
        const currency = storeSettings?.currency || 'INR';
        if (currency === 'USD') {
            finalAmount = amount / (storeSettings?.exchangeRate || 83);
        }
        const locale = currency === 'INR' ? 'en-IN' : 'en-US';
        return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(finalAmount);
    };

    // 🔥 FIX: Exposed cartData instead of cartItem
    const contextValue = {
        cartData,
        setCartData,
        isCartLoading,
        cartError,
        actionLoading,

        addToCart,
        RemoveFromCart,
        UpdateCartQuantity,
        getCartProduct,

        getTotalCartItems,
        getTotalCartAmount,
        getShippingFee,
        getFinalTotal,
        formatCurrency,
    };

    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart must be used within a CartProvider");
    return ctx;
};