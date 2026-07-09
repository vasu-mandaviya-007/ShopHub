

// import React, { useContext, useState, useEffect, useRef } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import AddressManager from '../features/checkout/components/AddressManager.jsx';
// import { createCheckoutSession, placeOrder } from '../apis/orderApi.js';

// import { StepBar, STEPS } from '../features/checkout/components/StepBar.jsx';
// import { PaymentMethodPicker } from '../features/checkout/components/PaymentMethodPicker.jsx';
// import { ConfirmDetailsStep } from '../features/checkout/components/ConfirmDetailsStep.jsx';
// import { CheckoutSkeleton } from '../features/checkout/components/CheckoutSkeleton.jsx';
// import OrderSummery from '../features/checkout/components/OrderSummery.jsx';
// import { FaArrowLeft, FaArrowRight, FaExclamationTriangle, FaLock, FaMoneyBillWave, FaShieldAlt, FaShoppingCart, FaSpinner } from 'react-icons/fa';
// import { useStoreSettings } from '../context/StoreSettingsContext.jsx';
// import { useCart } from '../context/CartContext.jsx';



// // ── Main Checkout ─────────────────────────────────────────────────────────────
// const Checkout = () => {

//     // const navigate = useNavigate();

//     // const [idempotencyKey] = useState(() => crypto.randomUUID());

//     // const { cartItem, setCartItem, storeSettings, isCartLoading, cartError, getCartProduct } = useContext(ShopContext);

//     // const shippingThreshold = Number(storeSettings?.freeShipAmt) || 999;
//     // const taxRate = Number(storeSettings?.taxRate) || 0;

//     // const [step, setStep] = useState(0);
//     // const [placing, setPlacing] = useState(false);
//     // const [apiError, setApiError] = useState('');

//     // const [selectedAddressId, setSelectedAddressId] = useState(null);
//     // const [savedAddresses, setSavedAddresses] = useState([]);
//     // const selectedAddress = savedAddresses.find(a => a._id === selectedAddressId) || null;

//     // const [paymentMethod, setPaymentMethod] = useState('stripe');

//     // // Guards against setState calls after navigating away mid-request
//     // // (e.g. Stripe redirect kicks in, or the user backs out fast).
//     // const isMountedRef = useRef(true);
//     // useEffect(() => {
//     //     isMountedRef.current = true;
//     //     return () => { isMountedRef.current = false; };
//     // }, []);


//     // const [promoCode, setPromoCode] = useState(() => sessionStorage.getItem('shopPromoCode') || '');
//     // const [discountAmt, setDiscountAmt] = useState(0);
//     // const [promoError, setPromoError] = useState('');

//     // useEffect(() => {
//     //     if (!promoCode || subtotal === 0) {
//     //         setDiscountAmt(0);
//     //         return;
//     //     }
//     //     let cancelled = false;
//     //     applyPromo({ code: promoCode }).then(res => {
//     //         if (cancelled) return;
//     //         if (res.success) {
//     //             setDiscountAmt(res.discountAmt);
//     //             setPromoError('');
//     //         } else {
//     //             setDiscountAmt(0);
//     //             setPromoError(res.error || 'Promo code no longer valid');
//     //             sessionStorage.removeItem('shopPromoCode');
//     //             setPromoCode('');
//     //         }
//     //     });
//     //     return () => { cancelled = true; };
//     // }, [promoCode, subtotal]);

//     // const allEntries = cartItem || [];

//     // // A product can be deleted/unpublished after being added to cart but
//     // // before checkout. Without this split, `product.new_price` below would
//     // // throw on a null product and crash the checkout page outright — the
//     // // one place on the whole site where that absolutely cannot happen.
//     // const cartEntries = allEntries.filter(e => e?.product);
//     // const orphanedCount = allEntries.length - cartEntries.length;

//     // const mrpTotal = cartEntries.reduce((sum, { product, quantity }) => sum + (product?.old_price ?? 0) * (quantity ?? 0), 0);
//     // const subtotal = cartEntries.reduce((s, { product, quantity }) => s + (product?.new_price ?? 0) * (quantity ?? 0), 0);

//     // const mrpDiscount = mrpTotal - subtotal;

//     // const savedPromo = (() => { try { return JSON.parse(sessionStorage.getItem('shopPromo') || 'null'); } catch { return null; } })();
//     // const discount = savedPromo?.discount ?? 0;
//     // const promoCode = savedPromo?.code ?? '';
//     // const discountAmt = Math.floor(subtotal * discount);
//     // const discountedSubtotal = subtotal - discountAmt;

//     // // const shippingFee = discountedSubtotal >= shippingThreshold ? 0 : 99;
//     // const shippingFee = discountedSubtotal >= shippingThreshold ? 0 : (Number(storeSettings?.shippingFee) || 99);

//     // // Total is Subtotal + Shipping only — tax is NOT added on top.
//     // const total = discountedSubtotal + shippingFee;

//     // // Inclusive tax, extracted purely for display/invoice purposes; it does
//     // // not change `total` above. Formula: Price - (Price / (1 + rate/100))
//     // const taxAmount = taxRate > 0 ? Math.round(discountedSubtotal - (discountedSubtotal / (1 + (taxRate / 100)))) : 0;

//     const navigate = useNavigate();

//     const [idempotencyKey] = useState(() => crypto.randomUUID());

//     const { cartData, setCartData, isCartLoading, cartError, getCartProduct } = useCart();
//     console.log(cartData);

//     const { storeSettings } = useStoreSettings();

//     const shippingThreshold = Number(storeSettings?.freeShipAmt) || 999;
//     const taxRate = Number(storeSettings?.taxRate) || 0;

//     const [step, setStep] = useState(0);
//     const [placing, setPlacing] = useState(false);
//     const [apiError, setApiError] = useState('');

//     const [selectedAddressId, setSelectedAddressId] = useState(null);
//     const [savedAddresses, setSavedAddresses] = useState([]);
//     const selectedAddress = savedAddresses.find(a => a._id === selectedAddressId) || null;

//     const [paymentMethod, setPaymentMethod] = useState('stripe');

//     // Guards against setState calls after navigating away mid-request
//     // (e.g. Stripe redirect kicks in, or the user backs out fast).
//     const isMountedRef = useRef(true);
//     useEffect(() => {
//         isMountedRef.current = true;
//         return () => { isMountedRef.current = false; };
//     }, []);

//     const allEntries = cartData.items || [];

//     // A product can be deleted/unpublished after being added to cart but
//     // before checkout. Without this split, `product.new_price` below would
//     // throw on a null product and crash the checkout page outright — the
//     // one place on the whole site where that absolutely cannot happen.
//     const cartEntries = allEntries.filter(e => e?.product);
//     const orphanedCount = allEntries.length - cartEntries.length;

//     const mrpTotal = cartEntries.reduce((sum, { product, quantity }) => sum + (product?.old_price ?? 0) * (quantity ?? 0), 0);
//     const subtotal = cartEntries.reduce((s, { product, quantity }) => s + (product?.new_price ?? 0) * (quantity ?? 0), 0);

//     const mrpDiscount = mrpTotal - subtotal;

//     // Promo: only the CODE is persisted client-side. The discount amount is
//     // always fetched fresh from the server against the live subtotal — never
//     // computed locally — so it can never drift from what placeOrder will
//     // actually apply.
//     const [promoCode, setPromoCode] = useState(cartData.appliedPromoCode || '');
//     const discount = 0;
//     const [discountAmt, setDiscountAmt] = useState(0); 
//     const [promoError, setPromoError] = useState('');

//     useEffect(() => {
//         if (!promoCode || subtotal === 0) {
//             setDiscountAmt(0);
//             return;
//         }
//         let cancelled = false;
//         applyPromo({ code: promoCode }).then(res => {
//             if (cancelled) return;
//             if (res.success) {
//                 setDiscountAmt(res.discountAmt);
//                 setPromoError('');
//             } else {
//                 setDiscountAmt(0);
//                 setPromoError(res.error || 'Promo code no longer valid');
//                 sessionStorage.removeItem('shopPromoCode');
//                 setPromoCode('');
//             }
//         });
//         return () => { cancelled = true; };
//     }, [promoCode, subtotal]);

//     const discountedSubtotal = subtotal - discountAmt;

//     const shippingFee = discountedSubtotal >= shippingThreshold ? 0 : (Number(storeSettings?.shippingFee) || 50);

//     // Total is Subtotal + Shipping only — tax is NOT added on top.
//     const total = discountedSubtotal + shippingFee;

//     // Inclusive tax, extracted purely for display/invoice purposes; it does
//     // not change `total` above. Formula: Price - (Price / (1 + rate/100))
//     const taxAmount = taxRate > 0 ? Math.round(discountedSubtotal - (discountedSubtotal / (1 + (taxRate / 100)))) : 0;

//     const handleNext = () => {
//         if (step === 0 && !selectedAddressId) {
//             setApiError('Please select or add a delivery address.');
//             return;
//         }
//         setApiError('');
//         setStep(s => s + 1);
//         window.scrollTo({ top: 0, behavior: 'smooth' });
//     };

//     const handlePlaceOrder = async () => {

//         setPlacing(true);

//         setApiError('');

//         const token = localStorage.getItem('auth-token');

//         if (!token) {
//             setApiError('You must be logged in to place an order.');
//             setPlacing(false);
//             return;
//         }


//         const basePayload = {
//             shippingAddressId: selectedAddress?._id,
//             payment: { method: paymentMethod },
//             promoCode: promoCode || "",
//             idempotencyKey
//         }

//         try {

//             if (paymentMethod === 'cod') {

//                 const data = await placeOrder(basePayload);

//                 if (!data.success) {
//                     if (isMountedRef.current) {
//                         setApiError(data.error || 'Something went wrong. Please try again.');
//                         setPlacing(false);
//                     }
//                     return;
//                 }

//                 finishOrder(data.orderId);

//                 return;
//             }

//             if (paymentMethod === 'stripe') {

//                 const orderData = await placeOrder(basePayload);

//                 if (!orderData.success) throw new Error(orderData.error || 'Failed to create order');

//                 const stripeData = await createCheckoutSession({ orderId: orderData.orderId });
//                 // Previously redirected unconditionally — if checkout_url was
//                 // ever missing, window.location.href = undefined left the
//                 // button stuck on "Placing order…" with no error shown.
//                 if (!stripeData?.checkout_url) {
//                     throw new Error('Could not start payment. Please try again.');
//                 }

//                 window.location.href = stripeData.checkout_url;

//             }

//         } catch (err) {

//             console.error('placeOrder error:', err);

//             if (isMountedRef.current) {
//                 setApiError(err.message || 'Network error. Please check your connection and try again.');
//                 setPlacing(false);
//             }

//         }

//     };

//     const finishOrder = (orderId) => {
//         if (setCartData) setCartData([]);
//         sessionStorage.removeItem('shopPromo');
//         sessionStorage.setItem('lastOrderId', orderId);
//         navigate(`/order-success?orderId=${orderId}`);
//     };

//     /* ── Loading ── */
//     if (isCartLoading) return <CheckoutSkeleton />;

//     /* ── Cart failed to load — don't show a false "empty cart" ── */
//     if (cartError) {
//         return (
//             <div className="max-w-xl  mx-auto px-4 py-24 flex flex-col items-center text-center gap-5" role="alert">
//                 {/* <div className="w-14 h-14 rounded-full bg-rose-50 flex items-center justify-center mb-2">
//                     <i className="fa-solid fa-circle-exclamation text-rose-400 text-xl" />
//                 </div> */}
//                 <div className="relative w-14 h-14 flex items-center justify-center mb-2">
//                     {/* Ping Effect */}
//                     <span className="absolute inset-0 rounded-full bg-rose-300/40 animate-ping"></span>

//                     {/* Icon Circle */}
//                     <div className="relative w-14 h-14 rounded-full bg-rose-50 flex items-center justify-center shadow-lg shadow-rose-200/50">
//                         <i className="fa-solid fa-circle-exclamation text-rose-500 text-2xl" />
//                     </div>
//                 </div>
//                 <p className="text-zinc-800 text-xl font-medium ">Couldn't load your cart</p>
//                 <p className="text-zinc-400 text-sm">{cartError}</p>
//                 <button
//                     onClick={getCartProduct}
//                     className="mt-2 px-6 py-3 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all"
//                 >
//                     Try again
//                 </button>
//             </div>
//         );
//     }


//     if (cartEntries.length === 0) {
//         return (
//             <div className="max-w-xl mx-auto px-4 py-24 flex flex-col items-center text-center">
//                 <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mb-6 shadow-inner">
//                     <FaShoppingCart className="text-blue-500 text-2xl" />
//                 </div>
//                 <h2 className="text-2xl font-bold text-zinc-900 tracking-tight mb-2">Your cart is empty</h2>
//                 <p className="text-zinc-500 text-sm mb-8 max-w-sm">Looks like you haven't added anything to your cart yet.</p>
//                 <Link to="/">
//                     {/* <button className="flex items-center gap-2 px-8 py-4 bg-linear-to-r from-blue-600 to-cyan-500 text-white text-sm font-bold rounded-full shadow-lg hover:scale-105 transition-all">
//                         <FaArrowLeft className="text-xs" /> Back to Shopping
//                     </button> */}
//                     <button className="mt-2 px-6 py-3 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-blue-500/30 transition-all">
//                         Continue shopping
//                     </button>
//                 </Link>
//             </div>
//         );
//     }

//     const stepTitles = ['Where should we send it?', 'Choose Payment Method', 'Review & Confirm'];
//     const stepDescriptions = ['Select a delivery address.', 'All transactions are secure and encrypted.', 'Double check your details before paying.'];

//     return (

//         <div className="bg-zinc-50/50 min-h-screen">

//             <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">

//                 {/* Header */}
//                 <div className="mb-10 lg:mb-14 text-center">
//                     <h1 className="text-3xl sm:text-4xl font-black text-zinc-900 tracking-tight mb-2">
//                         Checkout
//                     </h1>
//                     <Link to="/cart" className="inline-flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-blue-500 transition-colors uppercase tracking-widest">
//                         <FaArrowLeft /> Back to cart
//                     </Link>
//                 </div>

//                 {/* 2-COLUMN LAYOUT START */}
//                 {/* <div className="flex-1 w-full order-2 lg:order-1"> */}

//                 <StepBar current={step} />

//                 <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">

//                     <div className='flex-1 w-full mt-10 sm:mt-14 order-2 lg:order-1'>

//                         <div className="">

//                             <div className="mb-8">
//                                 <h2 className="text-2xl font-black text-zinc-900 tracking-tight">
//                                     {stepTitles[step]}
//                                 </h2>
//                                 <p className="text-sm text-zinc-500 mt-1">{stepDescriptions[step]}</p>
//                             </div>

//                             <div className="bg-white rounded-2xl shadow-sm shadow-zinc-200/50 border border-zinc-100 p-6 sm:p-8">
//                                 {step === 0 && (
//                                     <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
//                                         <AddressManager
//                                             selectedId={selectedAddressId}
//                                             onSelect={setSelectedAddressId}
//                                             onAddressesReady={setSavedAddresses}
//                                         />
//                                     </div>
//                                 )}

//                                 {step === 1 && (
//                                     <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
//                                         <PaymentMethodPicker method={paymentMethod} onChange={setPaymentMethod} />
//                                         {paymentMethod === 'cod' && (
//                                             <div className="mt-5 p-4 rounded-xl bg-amber-50 border border-amber-100/50 flex items-center gap-3">
//                                                 <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
//                                                     <FaMoneyBillWave className="text-amber-600 text-xs" />
//                                                 </div>
//                                                 <p className="text-xs font-medium text-amber-700 leading-relaxed ">
//                                                     A nominal handling fee of ₹29 may apply for cash on delivery orders.
//                                                 </p>
//                                             </div>
//                                         )}
//                                     </div>
//                                 )}

//                                 {step === 2 && (
//                                     <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
//                                         <ConfirmDetailsStep address={selectedAddress} method={paymentMethod} setStep={setStep} />
//                                     </div>
//                                 )}
//                             </div>
//                         </div>

//                         {/* Error Message */}
//                         {apiError && (
//                             <div className="mt-6 p-4 rounded-xl bg-rose-50 border border-rose-100 flex items-center gap-3 animate-in shake duration-300">
//                                 <FaExclamationTriangle className="text-rose-500 shrink-0" />
//                                 <p className="text-sm font-medium text-rose-700">{apiError}</p>
//                             </div>
//                         )}

//                         {/* Navigation Controls */}
//                         <div className="flex flex-col-reverse sm:flex-row justify-between items-center mt-8 gap-4">
//                             {step > 0 ? (
//                                 <button
//                                     onClick={() => { setStep(s => s - 1); setApiError(''); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
//                                     className="w-full sm:w-auto flex justify-center items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-zinc-200 text-sm font-bold text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 transition-all">
//                                     <FaArrowLeft className="text-xs" /> Back
//                                 </button>
//                             ) : <div className="hidden sm:block" />}

//                             {step < 2 ? (
//                                 <button onClick={handleNext}
//                                     className="w-full sm:w-auto flex justify-center items-center gap-2 px-8 py-3.5 bg-zinc-900 text-white text-sm font-bold rounded-full shadow-lg hover:bg-zinc-800 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all">
//                                     Continue to {STEPS[step + 1].label} <FaArrowRight className="text-xs" />
//                                 </button>
//                             ) : (
//                                 <button onClick={handlePlaceOrder} disabled={placing}
//                                     className="w-full sm:w-auto flex justify-center items-center gap-2 px-10 py-4 bg-linear-to-r from-blue-600 to-cyan-500 text-white text-sm font-bold rounded-full shadow-lg shadow-blue-500/30 hover:shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-70 disabled:cursor-wait disabled:scale-100">
//                                     {placing ? (
//                                         <><FaSpinner className="animate-spin" /> Processing...</>
//                                     ) : (
//                                         <><FaLock className="text-xs" /> Place Order</>
//                                     )}
//                                 </button>
//                             )}
//                         </div>

//                     </div>


//                     <OrderSummery
//                         cartEntries={cartEntries}
//                         mrpTotal={mrpTotal}
//                         mrpDiscount={mrpDiscount}
//                         subtotal={subtotal}
//                         discountAmt={discountAmt}
//                         promoCode={promoCode}
//                         discount={discount}
//                         shippingFee={shippingFee}
//                         taxAmount={taxAmount}
//                         taxRate={taxRate}
//                         total={total}
//                     />


//                 </div>

//                 {/* </div> */}
//             </div>

//             {/* Footer Trust Badge */}
//             <div className="mt-10 pb-10 flex items-center justify-center gap-2 text-zinc-400">
//                 <FaShieldAlt className="text-sm" />
//                 <p className="text-xs font-bold tracking-widest uppercase">Secure 256-bit SSL Encryption</p>
//             </div>

//             <style>{`
//                 .scale-in-center { animation: scale-in-center 0.2s cubic-bezier(0.250, 0.460, 0.450, 0.940) both; }
//                 @keyframes scale-in-center { 0% { transform: scale(0); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }

//                 /* Custom Scrollbar for mini cart */
//                 .scrollbar-thin::-webkit-scrollbar { width: 4px; }
//                 .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
//                 .scrollbar-thin::-webkit-scrollbar-thumb { background: #e4e4e7; border-radius: 10px; }
//             `}</style>
//         </div>

//     );
// };

// export default Checkout;




import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AddressManager from '../features/checkout/components/AddressManager.jsx';
import { createCheckoutSession, placeOrder } from '../apis/orderApi.js';

import { StepBar, STEPS } from '../features/checkout/components/StepBar.jsx';
import { PaymentMethodPicker } from '../features/checkout/components/PaymentMethodPicker.jsx';
import { ConfirmDetailsStep } from '../features/checkout/components/ConfirmDetailsStep.jsx';
import { CheckoutSkeleton } from '../features/checkout/components/CheckoutSkeleton.jsx';
import OrderSummery from '../features/checkout/components/OrderSummery.jsx';
import { FaArrowLeft, FaArrowRight, FaExclamationTriangle, FaLock, FaMoneyBillWave, FaShieldAlt, FaShoppingCart, FaSpinner } from 'react-icons/fa';
import { useStoreSettings } from '../context/StoreSettingsContext.jsx';
import { useCart } from '../context/CartContext.jsx';


// ── Main Checkout ─────────────────────────────────────────────────────────────
const Checkout = () => {

    const navigate = useNavigate();

    const [idempotencyKey] = useState(() => crypto.randomUUID());

    const { cartData, setCartData, isCartLoading, cartError, getCartProduct } = useCart();

    const { storeSettings } = useStoreSettings();

    const shippingThreshold = Number(storeSettings?.freeShipAmt) || 999;
    const taxRate = Number(storeSettings?.taxRate) || 18; // 🔧 FIX: backend default (18) se match
    const COD_HANDLING_FEE = 29;

    const [step, setStep] = useState(0);
    const [placing, setPlacing] = useState(false);
    const [apiError, setApiError] = useState('');

    const [selectedAddressId, setSelectedAddressId] = useState(null);
    const [savedAddresses, setSavedAddresses] = useState([]);
    const selectedAddress = savedAddresses.find(a => a._id === selectedAddressId) || null;

    const [paymentMethod, setPaymentMethod] = useState('stripe');

    // Guards against setState calls after navigating away mid-request
    // (e.g. Stripe redirect kicks in, or the user backs out fast).
    const isMountedRef = useRef(true);
    useEffect(() => {
        isMountedRef.current = true;
        return () => { isMountedRef.current = false; };
    }, []);

    const allEntries = cartData.items || [];

    // A product can be deleted/unpublished after being added to cart but
    // before checkout. Without this split, `product.new_price` below would
    // throw on a null product and crash the checkout page outright — the
    // one place on the whole site where that absolutely cannot happen.
    const cartEntries = allEntries.filter(e => e?.product);
    const orphanedCount = allEntries.length - cartEntries.length;

    const mrpTotal = cartEntries.reduce((sum, { product, quantity }) => sum + (product?.old_price ?? 0) * (quantity ?? 0), 0);
    const subtotal = cartEntries.reduce((s, { product, quantity }) => s + (product?.new_price ?? 0) * (quantity ?? 0), 0);

    const mrpDiscount = mrpTotal - subtotal;

    // 🔥 FIX: Promo is applied on the Cart page only. Checkout just reflects
    // whatever the backend already computed on the cart — no re-validation,
    // no re-applying, no client-side `applyPromo` call (which wasn't even
    // imported and would have crashed the page).
    const promoCode = cartData.appliedPromoCode || '';
    const discountAmt = cartData.promoDiscountAmt || 0;
    const discountPercent = subtotal > 0 ? Math.round((discountAmt / subtotal) * 100) : 0;

    const discountedSubtotal = subtotal - discountAmt;

    // 🔥 FIX: fallback now matches Cart.jsx (99), was 50 here — caused the
    // total shown at checkout to differ from the cart page whenever
    // storeSettings hadn't loaded yet.
    const shippingFee = discountedSubtotal >= shippingThreshold ? 0 : (Number(storeSettings?.shippingFee) || 50); // 🔧 FIX: backend default (50) se match

    const codFee = paymentMethod === 'cod' ? COD_HANDLING_FEE : 0;

    // Total = Subtotal + Shipping + COD fee (agar applicable ho)
    const total = discountedSubtotal + shippingFee + codFee;

    // Inclusive tax, extracted purely for display/invoice purposes; it does
    // not change `total` above. Formula: Price - (Price / (1 + rate/100))
    const taxAmount = taxRate > 0 ? Math.round(discountedSubtotal - (discountedSubtotal / (1 + (taxRate / 100)))) : 0;

    const handleNext = () => {
        if (step === 0 && !selectedAddressId) {
            setApiError('Please select or add a delivery address.');
            return;
        }
        setApiError('');
        setStep(s => s + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handlePlaceOrder = async () => {

        setPlacing(true);

        setApiError('');

        const token = localStorage.getItem('auth-token');

        if (!token) {
            setApiError('You must be logged in to place an order.');
            setPlacing(false);
            return;
        }

        const basePayload = {
            shippingAddressId: selectedAddress?._id,
            payment: { method: paymentMethod },
            idempotencyKey
        }

        try {

            if (paymentMethod === 'cod') {

                const data = await placeOrder(basePayload);

                if (!data.success) {
                    if (isMountedRef.current) {
                        setApiError(data.error || 'Something went wrong. Please try again.');
                        setPlacing(false);
                    }
                    return;
                }

                finishOrder(data.orderId);

                return;
            }

            if (paymentMethod === 'stripe') {

                const orderData = await placeOrder(basePayload);

                if (!orderData.success) throw new Error(orderData.error || 'Failed to create order');

                const stripeData = await createCheckoutSession({ orderId: orderData.orderId });
                // Previously redirected unconditionally — if checkout_url was
                // ever missing, window.location.href = undefined left the
                // button stuck on "Placing order…" with no error shown.
                if (!stripeData?.checkout_url) {
                    throw new Error('Could not start payment. Please try again.');
                }

                window.location.href = stripeData.checkout_url;

            }

        }
        // catch (err) {

        //     console.error('placeOrder error:', err);

        //     if (isMountedRef.current) {
        //         setApiError(err.message || 'Network error. Please check your connection and try again.');
        //         setPlacing(false);
        //     }

        // }
        catch (err) {
            console.error('placeOrder error:', err);

            if (isMountedRef.current) {
                // Extract the actual backend error message first, fallback to default err.message
                const errorMessage = err.response?.data?.message
                    || err.response?.data?.error
                    || err.message
                    || 'Network error. Please check your connection and try again.';

                setApiError(errorMessage);
                setPlacing(false);
            }
        }

    };

    const finishOrder = (orderId) => {
        // 🔥 FIX: cartData is now a { items, subtotal, ... } object, not an
        // array. setCartData([]) would leave cartData.items undefined
        // anywhere this context is read afterwards.
        if (setCartData) setCartData({ items: [] });
        sessionStorage.setItem('lastOrderId', orderId);
        navigate(`/order-success?orderId=${orderId}`);
    };

    /* ── Loading ── */
    if (isCartLoading) return <CheckoutSkeleton />;

    /* ── Cart failed to load — don't show a false "empty cart" ── */
    if (cartError) {
        return (
            <div className="max-w-xl  mx-auto px-4 py-24 flex flex-col items-center text-center gap-5" role="alert">
                <div className="relative w-14 h-14 flex items-center justify-center mb-2">
                    {/* Ping Effect */}
                    <span className="absolute inset-0 rounded-full bg-rose-300/40 animate-ping"></span>

                    {/* Icon Circle */}
                    <div className="relative w-14 h-14 rounded-full bg-rose-50 flex items-center justify-center shadow-lg shadow-rose-200/50">
                        <i className="fa-solid fa-circle-exclamation text-rose-500 text-2xl" />
                    </div>
                </div>
                <p className="text-zinc-800 text-xl font-medium ">Couldn't load your cart</p>
                <p className="text-zinc-400 text-sm">{cartError}</p>
                <button
                    onClick={() => getCartProduct()}
                    className="mt-2 px-6 py-3 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                >
                    Try again
                </button>
            </div>
        );
    }

    if (cartEntries.length === 0) {
        return (
            <div className="max-w-xl mx-auto px-4 py-24 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mb-6 shadow-inner">
                    <FaShoppingCart className="text-blue-500 text-2xl" />
                </div>
                <h2 className="text-2xl font-bold text-zinc-900 tracking-tight mb-2">Your cart is empty</h2>
                <p className="text-zinc-500 text-sm mb-8 max-w-sm">Looks like you haven't added anything to your cart yet.</p>
                <Link to="/">
                    <button className="mt-2 px-6 py-3 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                        Continue shopping
                    </button>
                </Link>
            </div>
        );
    }

    const stepTitles = ['Where should we send it?', 'Choose Payment Method', 'Review & Confirm'];
    const stepDescriptions = ['Select a delivery address.', 'All transactions are secure and encrypted.', 'Double check your details before paying.'];

    return (

        <div className="bg-zinc-50/50 min-h-screen">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">

                {/* Header */}
                <div className="mb-10 lg:mb-14 text-center">
                    <h1 className="text-3xl sm:text-4xl font-black text-zinc-900 tracking-tight mb-2">
                        Checkout
                    </h1>
                    <Link to="/cart" className="inline-flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-blue-500 transition-colors uppercase tracking-widest">
                        <FaArrowLeft /> Back to cart
                    </Link>
                </div> 

                <StepBar current={step} />


                {orphanedCount > 0 && (
                    <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-100 flex items-center gap-3">
                        <FaExclamationTriangle className="text-amber-500 shrink-0" />
                        <p className="text-sm font-medium text-amber-700">
                            {orphanedCount} item{orphanedCount > 1 ? 's' : ''} in your cart {orphanedCount > 1 ? 'are' : 'is'} no longer available and won't be included in this order.
                        </p>
                    </div>
                )}

                <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">

                    <div className='flex-1 w-full mt-10 sm:mt-14 order-2 lg:order-1'>

                        <div className="">

                            <div className="mb-8">
                                <h2 className="text-2xl font-black text-zinc-900 tracking-tight">
                                    {stepTitles[step]}
                                </h2>
                                <p className="text-sm text-zinc-500 mt-1">{stepDescriptions[step]}</p>
                            </div>

                            <div className="bg-white rounded-2xl shadow-sm shadow-zinc-200/50 border border-zinc-100 p-6 sm:p-8">
                                {step === 0 && (
                                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                        <AddressManager
                                            selectedId={selectedAddressId}
                                            onSelect={setSelectedAddressId}
                                            onAddressesReady={setSavedAddresses}
                                        />
                                    </div>
                                )}

                                {step === 1 && (
                                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                        <PaymentMethodPicker method={paymentMethod} onChange={setPaymentMethod} />
                                        {paymentMethod === 'cod' && (
                                            <div className="mt-5 p-4 rounded-xl bg-amber-50 border border-amber-100/50 flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                                                    <FaMoneyBillWave className="text-amber-600 text-xs" />
                                                </div>
                                                <p className="text-xs font-medium text-amber-700 leading-relaxed ">
                                                    A handling fee of ₹{COD_HANDLING_FEE} has been added for cash on delivery orders.
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {step === 2 && (
                                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                        <ConfirmDetailsStep address={selectedAddress} method={paymentMethod} setStep={setStep} />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Error Message */}
                        {apiError && (
                            <div className="mt-6 p-4 rounded-xl bg-rose-50 border border-rose-100 flex items-center gap-3 animate-in shake duration-300">
                                <FaExclamationTriangle className="text-rose-500 shrink-0" />
                                <p className="text-sm font-medium text-rose-700">{apiError}</p>
                            </div>
                        )}

                        {/* Navigation Controls */}
                        <div className="flex flex-col-reverse sm:flex-row justify-between items-center mt-8 gap-4">
                            {step > 0 ? (
                                <button
                                    onClick={() => { setStep(s => s - 1); setApiError(''); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                    className="w-full sm:w-auto flex justify-center items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-zinc-200 text-sm font-bold text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 transition-all">
                                    <FaArrowLeft className="text-xs" /> Back
                                </button>
                            ) : <div className="hidden sm:block" />}

                            {step < 2 ? (
                                <button onClick={handleNext}
                                    className="w-full sm:w-auto flex justify-center items-center gap-2 px-8 py-3.5 bg-zinc-900 text-white text-sm font-bold rounded-full shadow-lg hover:bg-zinc-800 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all">
                                    Continue to {STEPS[step + 1].label} <FaArrowRight className="text-xs" />
                                </button>
                            ) : (
                                <button onClick={handlePlaceOrder} disabled={placing}
                                    className="w-full sm:w-auto flex justify-center items-center gap-2 px-10 py-4 bg-linear-to-r from-blue-600 to-cyan-500 text-white text-sm font-bold rounded-full shadow-lg shadow-blue-500/30 hover:shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-70 disabled:cursor-wait disabled:scale-100">
                                    {placing ? (
                                        <><FaSpinner className="animate-spin" /> Processing...</>
                                    ) : (
                                        <><FaLock className="text-xs" /> Place Order</>
                                    )}
                                </button>
                            )}
                        </div>

                    </div>


                    <OrderSummery
                        cartEntries={cartEntries}
                        mrpTotal={mrpTotal}
                        mrpDiscount={mrpDiscount}
                        subtotal={subtotal}
                        discountAmt={discountAmt}
                        promoCode={promoCode}
                        discount={discountPercent}
                        shippingFee={shippingFee}
                        codFee={codFee}
                        taxAmount={taxAmount}
                        taxRate={taxRate}
                        total={total}
                    />


                </div>

            </div>

            {/* Footer Trust Badge */}
            <div className="mt-10 pb-10 flex items-center justify-center gap-2 text-zinc-400">
                <FaShieldAlt className="text-sm" />
                <p className="text-xs font-bold tracking-widest uppercase">Secure 256-bit SSL Encryption</p>
            </div>

            <style>{`
                .scale-in-center { animation: scale-in-center 0.2s cubic-bezier(0.250, 0.460, 0.450, 0.940) both; }
                @keyframes scale-in-center { 0% { transform: scale(0); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
                
                /* Custom Scrollbar for mini cart */
                .scrollbar-thin::-webkit-scrollbar { width: 4px; }
                .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
                .scrollbar-thin::-webkit-scrollbar-thumb { background: #e4e4e7; border-radius: 10px; }
            `}</style>
        </div>

    );
};

export default Checkout;