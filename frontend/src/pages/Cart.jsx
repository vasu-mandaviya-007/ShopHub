
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem.jsx';
import { applyPromo, removePromo } from '../apis/cartApi.js';
import Skeleton from '../components/skeleton/Skeleton.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useStoreSettings } from '../context/StoreSettingsContext.jsx';
import { showToast } from '../components/showToast.jsx';

const Cart = () => {
     const {
          RemoveFromCart,
          UpdateCartQuantity,
          isCartLoading,
          actionLoading = {},
          cartError,
          getCartProduct,
          cartData,
     } = useCart();

     const { storeSettings } = useStoreSettings();
     const navigate = useNavigate();

     const [promoInput, setPromoInput] = useState('');
     const [promoError, setPromoError] = useState('');
     const [promoLoading, setPromoLoading] = useState(false);

     const appliedPromoCode = cartData?.appliedPromoCode || null;
     const promoDiscountAmt = cartData?.promoDiscountAmt || 0;

     const promoApplied = !!appliedPromoCode;
     const discountAmt = promoDiscountAmt || 0;
     const appliedLabel = appliedPromoCode || ''; 

     const cartEntries = cartData?.items || [];
     const validEntries = cartEntries.filter(e => e?.product);
     const orphanedEntries = cartEntries.filter(e => !e?.product);

     const TAX_RATE_PERCENT = Number(storeSettings?.taxRate) || 18;
     const shippingThreshold = Number(storeSettings?.freeShipAmt) || 999;
     const minOrderAmt = Number(storeSettings?.minOrderAmt) || 0;
     const STANDARD_SHIPPING_FEE = Number(storeSettings?.shippingFee) || 99;

     const mrpTotal = validEntries.reduce((sum, { product, quantity }) => sum + (product?.old_price ?? 0) * (quantity ?? 0), 0);
     const subtotal = validEntries.reduce((sum, { product, quantity }) => sum + (product?.new_price ?? 0) * (quantity ?? 0), 0);
     const totalItems = cartEntries.reduce((sum, { quantity }) => sum + (quantity ?? 0), 0);

     const mrpDiscount = mrpTotal - subtotal;
     const discountedSubtotal = subtotal - discountAmt;

     const taxRateMultiplier = 1 + (TAX_RATE_PERCENT / 100);
     const taxAmount = Math.round(discountedSubtotal - (discountedSubtotal / taxRateMultiplier));

     const shippingFee = subtotal >= shippingThreshold ? 0 : STANDARD_SHIPPING_FEE;
     const total = discountedSubtotal + shippingFee;

     const isMinOrderMet = subtotal >= minOrderAmt;

     const isAnyActionLoading = Object.values(actionLoading).some(Boolean);

     const handleQtyChange = (productId, action) => {
          UpdateCartQuantity(productId, action);
     };

     // const handleApplyPromo = async () => {
     //      const code = promoInput.trim().toUpperCase();
     //      if (!code) return;

     //      setPromoLoading(true);
     //      setPromoError('');

     //      try {
     //           const res = await applyPromo({ code });
     //           if (res.success) {
     //                await getCartProduct(true);
     //                setPromoInput('');
     //           } else {
     //                setPromoError(res.error || 'Invalid promo code');
     //           }
     //      } catch (err) {
     //           setPromoError(err?.response?.data?.error || 'Something went wrong. Please try again.');
     //      } finally {
     //           setPromoLoading(false);
     //      }
     // };

     // const handleRemovePromo = async () => {
     //      setPromoLoading(true);
     //      try {
     //           await removePromo();
     //           await getCartProduct(true);
     //           setPromoError('');
     //      } catch (err) {
     //           setPromoError('Failed to remove promo code.');
     //      } finally {
     //           setPromoLoading(false);
     //      }
     // };


     // Import your custom showToast function
     // import { showToast } from "path/to/your/toast";

     const handleApplyPromo = async () => {
          const code = promoInput.trim().toUpperCase();
          if (!code) return;

          setPromoLoading(true);
          setPromoError(''); // Clear previous errors

          try {
               const res = await applyPromo({ code });

               if (res.success) {
                    await getCartProduct(true);
                    setPromoInput('');

                    // Show success toast on the top-right for cart actions
                    showToast(`Promo '${code}' applied successfully!`, "success", {
                         position: "top-right",
                         showProgress: true
                    });
               } else {
                    // For expected user errors (like "expired" or "invalid"), inline error is better UX
                    setPromoError(res.error || 'Invalid promo code');
               }
          } catch (err) {
               console.error("Apply promo error:", err);
               const errorMsg = err?.response?.data?.error || err.message || 'Something went wrong. Please try again.';

               setPromoError(errorMsg);

               // Show error toast for server/network crashes
               showToast(errorMsg, "error", { position: "top-right" });
          } finally {
               setPromoLoading(false);
          }
     };

     const handleRemovePromo = async () => {
          setPromoLoading(true);
          setPromoError('');

          try {
               const res = await removePromo();

               // Standardized API check (Assuming removePromo returns { success: boolean })
               if (res && res.success === false) {
                    throw new Error(res.error || 'Failed to remove promo code.');
               }

               await getCartProduct(true);

               // Use 'info' type for removals as it is a neutral action
               showToast("Promo code removed.", "info", {
                    position: "top-right"
               });

          } catch (err) {
               console.error("Remove promo error:", err);
               const errorMsg = err?.response?.data?.error || err.message || 'Failed to remove promo code.';

               setPromoError(errorMsg);
               showToast(errorMsg, "error", { position: "top-right" });
          } finally {
               setPromoLoading(false);
          }
     };

     if (isCartLoading) {
          return (
               <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-10 sm:py-16">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                         <div className='flex-1'>
                              <Skeleton className="h-10 w-48 rounded mb-2" />
                              <Skeleton className="h-4 w-32 rounded mb-8" />
                              <div className="flex-1">
                                   <Skeleton className="hidden sm:block h-6 w-full rounded mb-4" />
                                   {Array.from({ length: 3 }).map((_, i) => (
                                        <div key={i} className="flex gap-4 py-5 border-b border-zinc-100">
                                             <Skeleton className="w-20 h-24 rounded-xl! shrink-0" />
                                             <div className="flex-1 flex flex-col gap-2">
                                                  <Skeleton className="h-4 w-2/3 rounded" />
                                                  <Skeleton className="h-3 w-1/3 rounded" />
                                             </div>
                                        </div>
                                   ))}
                              </div>
                         </div>
                         <div className="lg:w-80 xl:w-100 shrink-0">
                              <Skeleton className="h-100 w-full rounded mb-6" />
                         </div>
                    </div>
               </div>
          );
     }

     if (cartError) {
          return (
               <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-16 py-24 flex flex-col items-center text-center gap-5" role="alert">
                    <div className="w-20 h-20 rounded-full bg-rose-50 flex items-center justify-center text-rose-400 text-3xl">
                         <i className="fa-solid fa-circle-exclamation" />
                    </div>
                    <h2 className="text-2xl font-black text-zinc-800" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                         Couldn't load your cart
                    </h2>
                    <p className="text-zinc-400 text-sm max-w-xs">{cartError}</p>
                    <button
                         onClick={() => getCartProduct()}
                         className="mt-2 flex items-center gap-2 px-7 py-3.5 bg-zinc-900 text-white text-sm font-bold rounded-full hover:bg-zinc-700 transition-colors"
                    >
                         <i className="fa-solid fa-rotate-right text-xs" /> Try again
                    </button>
               </div>
          );
     }

     if (cartEntries.length === 0) {
          return (
               <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-16 py-24 flex flex-col items-center text-center gap-5">
                    <div className="w-20 h-20 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-300 text-3xl">
                         <i className="fa-solid fa-bag-shopping" />
                    </div>
                    <h2 className="text-2xl font-black text-zinc-800" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                         Your cart is empty
                    </h2>
                    <p className="text-zinc-400 text-sm max-w-xs">
                         Looks like you haven't added anything yet. Browse our collections to get started.
                    </p>
                    <Link to="/">
                         <button className="mt-2 flex items-center gap-2 px-7 py-3.5 bg-zinc-900 text-white text-sm font-bold rounded-full hover:bg-zinc-700 transition-colors">
                              <i className="fa-solid fa-arrow-left text-xs" /> Continue Shopping
                         </button>
                    </Link>
               </div>
          );
     }

     return (
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-10 sm:py-16">
               <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                    <div className='flex-1'>
                         <div className="flex items-end justify-between mb-8">
                              <div>
                                   <h1 className="text-3xl sm:text-4xl font-black text-zinc-900 leading-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                                        Your Cart
                                   </h1>
                                   <p className="text-zinc-400 text-sm mt-1">
                                        {totalItems} item{totalItems !== 1 ? 's' : ''} in your bag
                                   </p>
                              </div>
                              <Link to="/" className="text-xs text-rose-500 font-semibold hover:underline">
                                   ← Continue Shopping
                              </Link>
                         </div>

                         <div className="flex-1">
                              <div className="hidden sm:grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 pb-3 border-b border-zinc-200 text-[11px] font-bold tracking-widest uppercase text-zinc-400">
                                   <span className="w-20">Item</span>
                                   <span>Description</span>
                                   <span className="w-28 text-center">Quantity</span>
                                   <span className="w-24 text-right">Total</span>
                                   <span className="w-8" />
                              </div>

                              <div>
                                   {orphanedEntries.map((item, i) => (
                                        <div key={item._id ?? `orphan-${i}`} className="flex items-center gap-4 py-5 border-b border-zinc-100">
                                             <div className="w-20 h-24 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-300 shrink-0">
                                                  <i className="fa-solid fa-image-slash" />
                                             </div>
                                             <div className="flex-1">
                                                  <p className="text-sm font-semibold text-zinc-400">This item is no longer available</p>
                                                  <p className="text-xs text-zinc-300 mt-0.5">It's been removed from checkout totals automatically.</p>
                                             </div>
                                        </div>
                                   ))}

                                   {validEntries.map((item, i) => (
                                        <CartItem
                                             key={item.product?._id ?? i}
                                             product={item.product}
                                             cartItem={item}
                                             removeFromCart={RemoveFromCart}
                                             onQtyChange={handleQtyChange}
                                             isUpdating={!!actionLoading[item.product?._id]}
                                        />
                                   ))}
                              </div>

                              {subtotal < shippingThreshold && (
                                   <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-100">
                                        <div className="flex justify-between text-xs font-medium text-amber-700 mb-2">
                                             <span>
                                                  Add <span className="font-bold">₹{(shippingThreshold - subtotal).toLocaleString('en-IN')}</span> more for free shipping!
                                             </span>
                                             <span>{Math.floor((subtotal / shippingThreshold) * 100)}%</span>
                                        </div>
                                        <div className="h-1.5 bg-amber-200 rounded-full overflow-hidden">
                                             <div
                                                  className="h-full bg-amber-500 rounded-full transition-all duration-500"
                                                  style={{ width: `${Math.floor((subtotal / shippingThreshold) * 100)}%` }}
                                             />
                                        </div>
                                   </div>
                              )}

                              {subtotal >= shippingThreshold && (
                                   <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center gap-2">
                                        <i className="fa-solid fa-truck-fast text-emerald-500" />
                                        <p className="text-emerald-700 text-xs font-medium">
                                             You've unlocked <span className="font-bold">free shipping</span> on this order!
                                        </p>
                                   </div>
                              )}
                         </div>
                    </div>

                    <div className="lg:w-80 xl:w-100 shrink-0">
                         <div className="bg-white rounded-xl border border-zinc-100 pb-8 shadow-sm sticky top-24">
                              <h2 className="text-lg font-bold px-6 py-5 border-b border-b-gray-300 bg-gray-50/50 text-base-900 mb-5">
                                   Order Summary
                              </h2>

                              <div className="px-6">
                                   <div className='mb-6'>
                                        {!promoApplied ? (
                                             <div className="flex gap-2">
                                                  <input
                                                       type="text"
                                                       value={promoInput}
                                                       onChange={(e) => setPromoInput(e.target.value)}
                                                       onKeyDown={(e) => e.key === 'Enter' && handleApplyPromo()}
                                                       placeholder="Enter promo code"
                                                       className="flex-1 px-3 py-2.5 rounded-lg border border-zinc-200 -ml-1 text-sm font-medium uppercase tracking-wide focus:outline-none focus:ring-2 focus:ring-blue-400"
                                                       disabled={promoLoading}
                                                  />
                                                  <button
                                                       onClick={handleApplyPromo}
                                                       disabled={promoLoading || !promoInput.trim()}
                                                       className="px-4 py-2.5 rounded-lg bg-zinc-900 text-white text-xs font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-700 transition-colors"
                                                  >
                                                       {promoLoading ? <i className="fa-solid fa-spinner fa-spin" /> : 'Apply'}
                                                  </button>
                                             </div>
                                        ) : (
                                             <div className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-emerald-50 border border-emerald-100">
                                                  <div className="flex items-center gap-2">
                                                       <i className="fa-solid fa-tag text-emerald-500 text-xs" />
                                                       <span className="text-xs font-bold text-emerald-700">{appliedLabel} applied</span>
                                                  </div>
                                                  <button onClick={handleRemovePromo} className="text-xs font-semibold text-zinc-400 hover:text-rose-500">
                                                       Remove
                                                  </button>
                                             </div>
                                        )}
                                        {promoError && <p className="text-xs font-medium text-rose-500 mt-2">{promoError}</p>}
                                   </div>

                                   <div className="flex flex-col gap-4 text-sm font-medium">
                                        <div className="flex justify-between text-base-600">
                                             <span>Total MRP ({totalItems} items)</span>
                                             <span className="font-bold text-gray-800">₹{mrpTotal.toLocaleString('en-IN')}</span>
                                        </div>

                                        {mrpDiscount > 0 && (
                                             <div className="flex justify-between text-emerald-600">
                                                  <span>Discount on MRP</span>
                                                  <span className="font-semibold">− ₹{mrpDiscount.toLocaleString('en-IN')}</span>
                                             </div>
                                        )}

                                        {discountAmt > 0 && (
                                             <div className="flex justify-between text-emerald-600">
                                                  <span>Promo discount ({appliedLabel})</span>
                                                  <span className="font-semibold">− ₹{discountAmt.toLocaleString('en-IN')}</span>
                                             </div>
                                        )}

                                        <div className="flex justify-between text-zinc-600">
                                             <span>Shipping</span>
                                             <span className={`font-semibold ${shippingFee === 0 ? 'text-emerald-600' : 'text-zinc-800'}`}>
                                                  {shippingFee === 0 ? 'Free' : `₹${shippingFee}`}
                                             </span>
                                        </div>

                                        {taxAmount > 0 && (
                                             <div className="flex justify-between text-zinc-400 text-xs">
                                                  <span>Includes GST ({TAX_RATE_PERCENT}%)</span>
                                                  <span>₹{taxAmount.toLocaleString('en-IN')}</span>
                                             </div>
                                        )}

                                        <div className="border-t-2 border-dashed border-zinc-200 pt-4 pb-2 mt-2 flex flex-col gap-1">
                                             <div className="flex justify-between items-end">
                                                  <span className="font-bold text-lg text-zinc-900">Total Amount</span>
                                                  <span className="font-black text-zinc-900 text-2xl tracking-tight">₹{total.toLocaleString('en-IN')}</span>
                                             </div>
                                             <span className="text-[10px] font-semibold text-zinc-400 text-right">
                                                  (Inclusive of all taxes)
                                             </span>
                                        </div>
                                   </div>

                                   <button
                                        onClick={() => navigate('/checkout')}
                                        disabled={!isMinOrderMet || isAnyActionLoading}
                                        className={`w-full mt-6 py-4 rounded-xl text-white text-sm font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 
                                             ${(!isMinOrderMet || isAnyActionLoading)
                                                  ? 'bg-zinc-400 cursor-not-allowed'
                                                  : 'bg-linear-to-r from-blue-500 to-cyan-400 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-[1.02] active:scale-95'}`}
                                   >
                                        {isAnyActionLoading ? (
                                             <>
                                                  <i className="fa-solid fa-spinner fa-spin text-xs" />
                                                  Updating Cart...
                                             </>
                                        ) : !isMinOrderMet ? (
                                             <>
                                                  <i className="fa-solid fa-circle-exclamation text-xs" />
                                                  Minimum Order: ₹{minOrderAmt.toLocaleString('en-IN')}
                                             </>
                                        ) : (
                                             <>
                                                  <i className="fa-solid fa-lock text-xs" />
                                                  Proceed to Checkout
                                                  <span className="ml-1 text-white/80">· ₹{total.toLocaleString('en-IN')}</span>
                                             </>
                                        )}
                                   </button>
                              </div>

                              <p className="text-center text-zinc-400 text-[11px] mt-3 flex items-center justify-center gap-1">
                                   <i className="fa-solid fa-shield-halved" /> Secure SSL checkout
                              </p>

                              <div className="flex justify-center gap-2 mt-4">
                                   {['fa-cc-visa', 'fa-cc-mastercard', 'fa-cc-paypal', 'fa-cc-amex'].map(icon => (
                                        <i key={icon} className={`fa-brands ${icon} text-zinc-300 text-2xl`} />
                                   ))}
                              </div>
                         </div>
                    </div>
               </div>

               <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
      `}</style>
          </div>
     );
};

export default Cart;
