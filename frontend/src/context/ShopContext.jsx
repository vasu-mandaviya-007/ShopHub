
import React, { createContext, useState, useEffect, useCallback } from "react";
import Swal from "sweetalert2";
import { getAllProducts } from "../apis/productApi";
import { getStoreSettings } from "../apis/adminApi";
import { getUserProfileApi } from "../apis/userApi";
import { addToCartApi, getCartItemsApi, removeFromCartApi, updateQuantityCartApi } from "../apis/cartApi";
import { showToast } from "../components/showToast";

export const ShopContext = createContext(null);

export const DEFAULT_SHIPPING_FEE = 99;

const ShopContextProvider = ({ children }) => {

     const [all_product, setAllProduct] = useState([]);
     const [cartItem, setCartItem] = useState([]);
     const [user, setUser] = useState(null);
     const [storeSettings, setStoreSettings] = useState(null);

     const [isloading, setIsLoading] = useState(false);


     /* ══════════════════════════════════════════════════════════════════
        LOADING STATES — each maps to a specific UI region, not "the app"
     ══════════════════════════════════════════════════════════════════ */

     const [isAppLoading, setIsAppLoading] = useState(true);

     const [isProductsLoading, setIsProductsLoading] = useState(true);

     const [isCartLoading, setIsCartLoading] = useState(true);

     const [isUserLoading, setIsUserLoading] = useState(true);

     const [actionLoading, setActionLoading] = useState({});

     const [productsError, setProductsError] = useState(null);
     const [cartError, setCartError] = useState(null);
     const [userError, setUserError] = useState(null);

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

     /* ── Fetch all products ── */
     const loadAllProducts = useCallback(async () => {
          setIsProductsLoading(true);
          setProductsError(null);
          try {
               const data = await getAllProducts();
               setAllProduct(data.products);
          } catch (err) {
               console.error("getAllProduct:", err);
               setProductsError("Couldn't load products. Please refresh.");
          } finally {
               // setTimeout(() => {
               // }, 2000);
               setIsProductsLoading(false);
          }
     }, []);

     /* ── Fetch store settings ── */
     const loadStoreSettings = useCallback(async () => {
          try {
               const data = await getStoreSettings();
               if (data.success && data.store) {
                    setStoreSettings(data.store);
               }
          } catch (err) {
               console.error("getStoreSettings:", err);
               // Non-fatal: formatCurrency/getShippingFee already have fallbacks
          }
     }, []);

     /* ── Fetch user profile ── */
     // const getUserProfile = useCallback(async () => {
     //      setIsUserLoading(true);
     //      try {
     //           const data = await getUserProfileApi();
     //           if (data.success) setUser(data.user);
     //      } catch (err) {
     //           console.error("getUserProfile:", err);
     //      } finally {
     //           setTimeout(() => {
     //                setIsUserLoading(false);
     //           }, 3000);
     //      }
     // }, []);

     const getUserProfile = useCallback(async () => {
          setIsUserLoading(true);
          setUserError(null);
          try {
               const data = await getUserProfileApi();
               if (data.success) {
                    setUser(data.user);
               } else {
                    setUser(null);
                    setUserError(data.error || "Your session has expired.");
               }
          } catch (err) {
               console.error("getUserProfile:", err);
               setUser(null);
               setUserError("Couldn't verify your session. Please check your connection.");
          } finally {
               setIsUserLoading(false);
          }
     }, []);

     /* ── Fetch cart ── */
     const getCartProduct = useCallback(async () => {
          setIsCartLoading(true);
          setCartError(null);
          try {
               const data = await getCartItemsApi();
               setCartItem(Array.isArray(data.cartData) ? data.cartData : []);
          } catch (err) {
               console.error("getCartProduct:", err);
               setCartError("Couldn't load your cart.");
          } finally {
               setIsCartLoading(false);
               // setTimeout(() => {
               // }, 3000);
          }
     }, []);

     /* ── Bootstrap ── */
     useEffect(() => {

          let isMounted = true;

          const init = async () => {

               setIsAppLoading(true);

               const hasToken = !!localStorage.getItem("auth-token");
               if (!hasToken) {
                    setIsCartLoading(false);
                    setIsUserLoading(false);
               }

               // allSettled: one failing request should never block the others,
               // and each request already handles its own error internally.
               await Promise.allSettled([
                    loadAllProducts(),
                    loadStoreSettings(),
                    ...(hasToken ? [getCartProduct(), getUserProfile()] : []),
               ]);

               if (isMounted) setIsAppLoading(false);
          };

          init();

          return () => { isMounted = false; };

     }, [loadAllProducts, loadStoreSettings, getCartProduct, getUserProfile]);

     /* ── addToCart ── */
     const addToCart = async (itemId) => {
          if (!itemId) return;

          if (!localStorage.getItem("auth-token")) {
               requireAuth("add items to cart");
               return;
          }

          setActionLoading(prev => ({ ...prev, [itemId]: true }));

          // Safe chaining added to prevent crashes if _id is missing
          const isExisting = cartItem.some(i => i?.product?._id?.toString() === itemId.toString());

          if (isExisting) {
               setCartItem(prev =>
                    prev.map(i => i?.product?._id?.toString() === itemId.toString()
                         ? { ...i, quantity: i.quantity + 1 }
                         : i
                    )
               );
          }

          try {
               const data = await addToCartApi({ itemId });

               if (data?.success) {
                    showToast("Added to cart", "success");
                    if (!isExisting) {
                         await getCartProduct();
                    }
               } else {
                    throw new Error("Backend rejected the addition");
               }
          } catch (err) {
               console.error("addToCart error:", err);
               await getCartProduct();
               showToast("Couldn't add item. Please try again.", "error");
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

          setCartItem(prev => prev.filter(i => i?.product?._id?.toString() !== itemId.toString()));

          try {
               const data = await removeFromCartApi({ itemId });

               if (data?.success) {
                    showToast("Item removed", "info")
               } else {
                    throw new Error("Backend rejected the removal");
               }
          } catch (err) {
               console.error("RemoveFromCart error:", err);
               setCartItem(previousCart);
               showToast("Failed to remove item.","error");
          } finally {
               setActionLoading(prev => ({ ...prev, [itemId]: false }));
          }
     };


     const UpdateCartQuantity = async (itemId, action) => {

          if (!itemId || !action) return;

          if (!localStorage.getItem("auth-token")) {
               requireAuth("update cart");
               return;
          }

          setActionLoading(prev => ({ ...prev, [itemId]: true }));

          // Backup for rollback in case API fails
          const previousCart = [...cartItem];

          // 🚨 FIX: Optimistic UI Sync
          setCartItem(prev => {
               return prev.map(i => {
                    if (i?.product?._id?.toString() === itemId.toString()) {
                         return {
                              ...i,
                              // Increment ya Decrement dono handle karega
                              quantity: action === "increment" ? i.quantity + 1 : i.quantity - 1
                         };
                    }
                    return i;
               }).filter(i => i.quantity > 0);
               // Upar wala .filter() ensure karega ki agar decrement hone ke baad 
               // quantity 0 ho gayi hai, toh item cartItem array se turant remove ho jaye.
          });

          try {
               const data = await updateQuantityCartApi(itemId, action);

               if (data?.success === false) {
                    throw new Error("Backend update failed");
               } else {
                    // toast.info("Cart updated", { position: "bottom-center", autoClose: 1500, theme: "light" });
               }
          } catch (err) {
               console.error("UpdateCartQuantity Error:", err);
               setCartItem(previousCart); // Fast Rollback bina API call ke
               showToast("Failed to update quantity.","error");
          } finally {
               setActionLoading(prev => ({ ...prev, [itemId]: false }));
          }
     };
     /* ── UpdateCartQuantity ── */
     // const UpdateCartQuantity = async (itemId, qty) => {

     //      if (!itemId) return;

     //      if (!localStorage.getItem("auth-token")) {
     //           requireAuth("update cart");
     //           return;
     //      }

     //      if (qty < 1) { await RemoveFromCart(itemId); return; }

     //      const existingItem = cartItem.find(i => i?.product?._id.toString() === itemId.toString());
     //      const oldQty = existingItem?.quantity ?? 0;
     //      const diff = qty - oldQty;

     //      if (diff === 0) return;

     //      setActionLoading(prev => ({ ...prev, [itemId]: true }));
     //      setCartItem(prev =>
     //           prev.map(i => i?.product?._id.toString() === itemId.toString() ? { ...i, quantity: qty } : i)
     //      );

     //      const func = diff > 0 ? addToCartApi : removeFromCartApi;

     //      try {
     //           for (let s = 0; s < Math.abs(diff); s++) {
     //                await func({ itemId });
     //           }
     //      } catch (err) {
     //           console.error("UpdateCartQuantity:", err);
     //           await getCartProduct();
     //      } finally {
     //           setTimeout(() => {
     //                setActionLoading(prev => ({ ...prev, [itemId]: false }));
     //           }, 2000);
     //      }
     // };

     /* ══════════════════════════════════════════════════════════════════
        💸 FINANCIAL HELPERS
     ══════════════════════════════════════════════════════════════════ */

     const getTotalCartItems = () => cartItem.reduce((sum, i) => sum + (i.quantity ?? 0), 0);

     const getTotalCartAmount = () => cartItem.reduce(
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

     /* ══════════════════════════════════════════════════════════════════ */

     const contextValue = {
          all_product,
          cartItem,
          setCartItem,
          user,
          setUser,
          storeSettings,

          isloading,
          isAppLoading,
          isProductsLoading,
          isCartLoading,
          isUserLoading,
          actionLoading,

          productsError,
          cartError,
          userError,

          addToCart,
          RemoveFromCart,
          UpdateCartQuantity,

          getTotalCartItems,
          getTotalCartAmount,
          getShippingFee,
          getFinalTotal,

          getCartProduct,
          getUserProfile,

          formatCurrency
     };

     return (
          <ShopContext.Provider value={contextValue}>
               {children}
          </ShopContext.Provider>
     );
};

export default ShopContextProvider;
