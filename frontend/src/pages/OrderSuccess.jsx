

// import React, { useEffect, useState, useRef } from 'react';
// import { Link, useNavigate, useSearchParams } from 'react-router-dom';
// import { getOrderDetails, verifyPayment } from '../apis/orderApi';
// import {
//     FiCheck, FiPackage, FiMapPin, FiCreditCard,
//     FiMail, FiShoppingBag, FiPrinter, FiArrowLeft, FiAlertTriangle
// } from 'react-icons/fi';
// import { BsCheckCircleFill } from 'react-icons/bs';
// import { showToast } from '../components/showToast';

// const OrderSuccess = () => {

//     const navigate = useNavigate();
//     const [searchParams] = useSearchParams();

//     const [order, setOrder] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');
//     const [visible, setVisible] = useState(false);

//     // Strict mode me double call se bachne ke liye ref
//     const isFetched = useRef(false);

//     useEffect(() => {

//         if (isFetched.current) return;

//         const verifyAndFetchOrder = async () => {
//             const urlOrderId = searchParams.get('orderId');
//             const sessionId = searchParams.get('session_id');
//             const orderId = urlOrderId || sessionStorage.getItem('lastOrderId');

//             if (!orderId) {
//                 navigate('/');
//                 return;
//             }

//             const token = localStorage.getItem('auth-token');
//             if (!token) {
//                 navigate('/login');
//                 return;
//             }

//             try {
//                 isFetched.current = true; // Mark as fetching/fetched

//                 // 🚨 STRIPE LOGIC (Uncomment when Stripe is active)
//                 // if (sessionId) {
//                 //     await verifyPayment({ orderId, session_id: sessionId });
//                 // }

//                 // 📦 Fetch Order Details
//                 const data = await getOrderDetails(orderId);

//                 if (data.success) {
//                     setOrder(data.order);
//                     // Smooth reveal animation trigger
//                     setTimeout(() => setVisible(true), 100);

//                     // Safe cleanup: Hum orderId ko sessionStorage se turant nahi hatayenge 
//                     // taaki page reload hone par error na aaye. Naya order aane par ye automatically overwrite ho jayega.
//                 } else {
//                     const errorMsg = data.error || 'Could not load order details.';
//                     setError(errorMsg);
//                     showToast(errorMsg, "error")
//                 }
//             } catch (err) {
//                 const errorMessage = err.response?.data?.error || 'Payment verification failed.';
//                 setError(errorMessage);
//                 showToast(errorMessage, "error")
//             } finally {
//                 setLoading(false);
//             }
//         };

//         verifyAndFetchOrder();
//     }, [navigate, searchParams]);

//     // Helpers
//     const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
//     const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };
//     const formatCurrency = (amt) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amt || 0);

//     if (loading) {
//         return (
//             <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
//                 <div className="flex flex-col items-center gap-4">
//                     <div className="w-12 h-12 border-4 border-zinc-200 border-t-emerald-500 rounded-full animate-spin" />
//                     <p className="text-zinc-500 text-sm font-medium animate-pulse">Verifying your order securely...</p>
//                 </div>
//             </div>
//         );
//     }

//     if (error) {

//         return (

//             <div className="min-h-screen bg-zinc-50 flex items-center justify-center px-4">
//                 <div className="bg-white p-8 rounded-3xl shadow-xl shadow-zinc-200/50 text-center flex flex-col items-center gap-5 max-w-sm w-full border border-zinc-100">
//                     <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center text-rose-500">
//                         <FiAlertTriangle size={32} />
//                     </div>
//                     <div>
//                         <h2 className="text-xl font-bold text-zinc-900 mb-2">Oops! Something went wrong</h2>
//                         <p className="text-zinc-500 text-sm">{error}</p>
//                     </div>
//                     <Link to="/" className="w-full mt-2">
//                         <button className="w-full py-3.5 bg-zinc-900 text-white text-sm font-bold rounded-xl hover:bg-zinc-800 transition-colors">
//                             Back to Home
//                         </button>
//                     </Link>
//                 </div>
//             </div>
//         );
//     }

//     if (!order) return null;

//     const { orderId, shipping, payment, pricing, items, createdAt: placedAt } = order;

//     const paymentLabel = (() => {
//         if (payment?.method === 'stripe') return 'Paid via Card / UPI (Stripe)';
//         if (payment?.method === 'cod') return 'Cash on Delivery (COD)';
//         return payment?.method || 'Standard Payment';
//     })();

//     const deliveryFrom = formatDate(addDays(placedAt, 3));
//     const deliveryTo = formatDate(addDays(placedAt, 6));

//     return (

//         <div className="min-h-screen bg-[#f8f9fa] flex justify-center pt-10 pb-20 px-4 sm:px-6 relative overflow-hidden print:bg-white print:pt-0">

//             {/* Ambient Background Glows (Hidden in print) */}
//             <div className="absolute top-0 inset-x-0 h-96 bg-linear-to-b from-emerald-50 to-transparent -z-10 print:hidden" />
//             <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-400/10 blur-[100px] rounded-full -z-10 print:hidden" />

//             <div className="w-full max-w-3xl transition-all duration-1000 ease-out"
//                 style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)' }}>

//                 {/* Hero Section */}
//                 <div className="text-center mb-10 print:mb-6">
//                     <div className="relative inline-flex justify-center items-center w-24 h-24 mb-6">
//                         {/* Ping effect behind */}
//                         <div className="absolute inset-0 bg-emerald-400 rounded-full animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] opacity-20 print:hidden" />
//                         {/* Main glowing circle */}
//                         <div className="relative bg-linear-to-tr from-emerald-500 to-emerald-400 text-white w-20 h-20 rounded-full flex justify-center items-center shadow-2xl shadow-emerald-500/40 z-10">
//                             <FiCheck size={40} className="animate-[scale-in_0.5s_ease-out_forwards]" />
//                         </div>
//                     </div>
//                     <h1 className="text-3xl sm:text-4xl font-black text-zinc-900 tracking-tight mb-3">Order Confirmed!</h1>
//                     <p className="text-zinc-500 text-base max-w-md mx-auto leading-relaxed">
//                         Thank you for your purchase, <span className="font-bold text-zinc-800">{shipping?.firstName}</span>.
//                         We've received your order and are getting it ready.
//                     </p>
//                 </div>

//                 {/* The "Receipt" Card */}
//                 <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-xl shadow-zinc-200/40 overflow-hidden print:shadow-none print:border-0 print:rounded-none">

//                     {/* Top Order ID Banner */}
//                     <div className="bg-linear-to-r from-blue-500 to-cyan-400 px-6 sm:px-8 py-5 border-b border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//                         <div>
//                             <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Order Number</p>
//                             <p className="text-lg font-black text-white font-mono tracking-wide">{orderId}</p>
//                         </div>
//                         <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg border border-zinc-200 w-fit">
//                             <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
//                                 <FiPackage size={16} />
//                             </div>
//                             <div>
//                                 <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Expected Delivery</p>
//                                 <p className="text-sm font-bold text-zinc-800">{deliveryFrom} - {deliveryTo}</p>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="p-6 sm:p-8">

//                         {/* Items Section */}
//                         <div className="mb-8">
//                             <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2 mb-4">
//                                 <FiShoppingBag className="text-zinc-400" /> Items Ordered
//                             </h3>
//                             <div className="divide-y divide-zinc-100 border border-zinc-100 rounded-xl overflow-hidden">
//                                 {items?.map((item, i) => (
//                                     <div key={i} className="flex items-center gap-4 p-4 bg-white hover:bg-zinc-50/50 transition-colors">
//                                         <div className="w-16 h-16 rounded-lg border border-zinc-200 overflow-hidden shrink-0 bg-zinc-50">
//                                             <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg mix-blend-multiply p-1" />
//                                         </div>
//                                         <div className="flex-1 min-w-0">
//                                             <p className="text-sm font-bold text-zinc-800 truncate">{item.name}</p>
//                                             <p className="text-xs font-semibold text-zinc-500 mt-1">Qty: {item.quantity}</p>
//                                         </div>
//                                         <div className="text-right shrink-0">
//                                             <p className="text-sm font-black text-zinc-900">{formatCurrency(item.price * item.quantity)}</p>
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>

//                         {/* Order Details Grid */}
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">

//                             <InfoCard icon={FiMapPin} title="Shipping Address">

//                                 <p className="font-bold text-zinc-800">{shipping?.firstName} {shipping?.lastName}</p>

//                                 <p className="text-zinc-500 mt-1 leading-relaxed">
//                                     {shipping?.address1}{shipping?.address2 ? `, ${shipping.address2}` : ''}<br />
//                                     {shipping?.city}, {shipping?.state} – {shipping?.pin}
//                                 </p>
//                                 <p className="text-zinc-500 mt-2 font-medium flex items-center gap-1.5">
//                                     {shipping?.phone}
//                                 </p>
//                             </InfoCard>

//                             <InfoCard icon={FiCreditCard} title="Payment Details">
//                                 <div className="flex items-center gap-2 mb-2">
//                                     <BsCheckCircleFill className="text-emerald-500 text-sm" />
//                                     <p className="font-bold text-zinc-800 text-sm">{paymentLabel}</p>
//                                 </div>
//                                 <div className="flex items-center gap-2 text-zinc-500 text-sm mt-3 pt-3 border-t border-zinc-200/60">
//                                     <FiMail className="shrink-0" />
//                                     <p className="truncate">{shipping?.email}</p>
//                                 </div>
//                             </InfoCard>
//                         </div>

//                         {/* Receipt Total */}
//                         <div className="bg-zinc-50 rounded-2xl p-5 sm:p-6 border border-zinc-100">

//                             <div className="flex flex-col gap-3 text-sm">

//                                 <div className="flex justify-between text-zinc-500 font-medium">
//                                     <span>Total MRP ({items?.reduce((s, i) => s + i.quantity, 0)} items)</span>
//                                     <span className="text-zinc-800">{formatCurrency(pricing?.mrptotal)}</span>
//                                 </div>

//                                 {pricing?.mrpDiscount > 0 && (
//                                     <div className="flex justify-between text-emerald-600 font-medium">
//                                         <span>Discount on MRP</span>
//                                         <span>- {formatCurrency(pricing.mrpDiscount)}</span>
//                                     </div>
//                                 )}

//                                 {pricing?.discountAmt > 0 && (
//                                     <div className="flex justify-between text-emerald-600 font-medium">
//                                         <span>Discount ({pricing.promoCode?.toUpperCase()})</span>
//                                         <span>-{formatCurrency(pricing.discountAmt)}</span>
//                                     </div>
//                                 )}

//                                 <div className="flex justify-between text-zinc-500 font-medium">
//                                     <span>Shipping Fee</span>
//                                     <span className={pricing?.shippingFee === 0 ? 'text-emerald-600' : 'text-zinc-800'}>
//                                         {pricing?.shippingFee === 0 ? 'Free Delivery' : formatCurrency(pricing?.shippingFee)}
//                                     </span>
//                                 </div>
//                             </div>

//                             {/* Dashed divider */}
//                             <div className="w-full border-t-2 border-dashed border-zinc-200 my-4" />

//                             <div className="flex justify-between items-center">
//                                 <span className="text-base font-bold text-zinc-500">Total Paid</span>
//                                 <span className="text-2xl font-black text-zinc-900 tracking-tight">{formatCurrency(pricing?.total)}</span>
//                             </div>

//                             {/* 🌟 Bonus: Customer Happiness Factor (Total Savings) */}
//                             {(pricing?.mrpDiscount > 0 || pricing?.discountAmt > 0) && (
//                                 <div className="mt-5 text-center">
//                                     <span className="text-xs font-bold text-emerald-700 bg-emerald-100/50 border border-emerald-200 py-1.5 px-4 rounded-full inline-block">
//                                         🎉 You saved {formatCurrency((pricing?.mrpDiscount || 0) + (pricing?.discountAmt || 0))} on this order!
//                                     </span>
//                                 </div>
//                             )}

//                         </div>

//                     </div>
//                 </div>

//                 {/* Actions (Hidden in Print) */}
//                 <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 print:hidden">
//                     <Link to="/" className="w-full sm:w-auto">
//                         <button className="w-full sm:w-auto px-8 py-4 bg-zinc-900 text-white text-sm font-bold rounded-xl hover:bg-zinc-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-zinc-900/20 active:scale-95">
//                             <FiArrowLeft className="text-lg" /> Continue Shopping
//                         </button>
//                     </Link>
//                     <button
//                         onClick={() => window.print()}
//                         className="w-full sm:w-auto px-8 py-4 bg-white border border-zinc-200 text-zinc-700 text-sm font-bold rounded-xl hover:bg-zinc-50 hover:border-zinc-300 transition-all flex items-center justify-center gap-2 shadow-sm active:scale-95"
//                     >
//                         <FiPrinter className="text-lg text-zinc-400" /> Download Receipt
//                     </button>
//                 </div>

//                 <p className="text-center text-zinc-400 text-xs mt-8 print:hidden">
//                     Having trouble? Contact us at <a href="mailto:support@yourshop.com" className="text-zinc-600 font-bold hover:underline">support@yourshop.com</a>
//                 </p>

//             </div>
//         </div>
//     );
// };

// // Sub-component for Details Grid
// const InfoCard = ({ icon: Icon, title, children }) => (
//     <div className="bg-white border border-zinc-100 rounded-xl p-5 flex flex-col h-full shadow-sm">
//         <div className="flex items-center gap-2 mb-3">
//             <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500">
//                 <Icon size={14} />
//             </div>
//             <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400">{title}</h4>
//         </div>
//         <div className="text-sm">
//             {children}
//         </div>
//     </div>
// );

// export default OrderSuccess;











import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { getOrderDetails, verifyPayment } from '../apis/orderApi';
import {
    FiCheck, FiPackage, FiMapPin, FiCreditCard,
    FiMail, FiShoppingBag, FiPrinter, FiArrowLeft, FiAlertTriangle
} from 'react-icons/fi';
import { BsCheckCircleFill } from 'react-icons/bs';
import { showToast } from '../components/showToast';
import { useCart } from '../context/CartContext';

const OrderSuccess = () => {

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { getCartProduct  } = useCart();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [visible, setVisible] = useState(false);

    // Strict mode me double call se bachne ke liye ref
    const isFetched = useRef(false);

    useEffect(() => {

        if (isFetched.current) return;

        // 🔧 FIX: agar component unmount ho jaye (user jaldi navigate away
        // kar de) to async response aane par setState call na ho — warna
        // React console warning / edge-case memory issue
        let isMounted = true;

        const verifyAndFetchOrder = async () => {
            const urlOrderId = searchParams.get('orderId');
            const sessionId = searchParams.get('session_id');
            const orderId = urlOrderId || sessionStorage.getItem('lastOrderId');

            if (!orderId) {
                navigate('/');
                return;
            }

            const token = localStorage.getItem('auth-token');
            if (!token) {
                navigate('/login');
                return;
            }

            try {
                isFetched.current = true; // Mark as fetching/fetched

                // 🔧 FIX: pehle ye Stripe verify call comment-out thi lekin
                // `verifyPayment` import ho raha tha aur kabhi use hi nahi hota
                // tha — matlab Stripe se wapas aane par payment kabhi
                // explicitly verify hi nahi hoti thi client side se (sirf
                // webhook pe depend karta tha, jo delay ho sakta hai). Ab
                // enable kar diya, aur agar ye fail bhi ho to non-fatal hai
                // kyunki webhook hi source of truth hai.
                if (sessionId) { 
                    try {
                        await verifyPayment({ orderId, session_id: sessionId });
                    } catch (verifyErr) {
                        console.error('verifyPayment failed:', verifyErr);
                    }
                }

                // 📦 Fetch Order Details
                const data = await getOrderDetails(orderId);

                if (!isMounted) return;

                if (data.success) {
                    setOrder(data.order);
                    getCartProduct(true);
                    // Smooth reveal animation trigger
                    setTimeout(() => { if (isMounted) setVisible(true); }, 100);

                    // Safe cleanup: Hum orderId ko sessionStorage se turant nahi hatayenge 
                    // taaki page reload hone par error na aaye. Naya order aane par ye automatically overwrite ho jayega.
                } else {
                    const errorMsg = data.error || 'Could not load order details.';
                    setError(errorMsg);
                    showToast(errorMsg, "error")
                }
            } catch (err) {
                if (!isMounted) return;
                const errorMessage = err.response?.data?.error || 'Payment verification failed.';
                setError(errorMessage);
                showToast(errorMessage, "error")
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        verifyAndFetchOrder();

        return () => { isMounted = false; };
    }, [navigate, searchParams]);

    // Helpers
    const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };
    const formatCurrency = (amt) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amt || 0);

    if (loading) {
        return (
            <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-zinc-200 border-t-emerald-500 rounded-full animate-spin" />
                    <p className="text-zinc-500 text-sm font-medium animate-pulse">Verifying your order securely...</p>
                </div>
            </div>
        );
    }

    if (error) {

        return (

            <div className="min-h-screen bg-zinc-50 flex items-center justify-center px-4">
                <div className="bg-white p-8 rounded-3xl shadow-xl shadow-zinc-200/50 text-center flex flex-col items-center gap-5 max-w-sm w-full border border-zinc-100">
                    <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center text-rose-500">
                        <FiAlertTriangle size={32} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-zinc-900 mb-2">Oops! Something went wrong</h2>
                        <p className="text-zinc-500 text-sm">{error}</p>
                    </div>
                    <Link to="/" className="w-full mt-2">
                        <button className="w-full py-3.5 bg-zinc-900 text-white text-sm font-bold rounded-xl hover:bg-zinc-800 transition-colors">
                            Back to Home
                        </button>
                    </Link>
                </div>
            </div>
        );
    }

    if (!order) return null;

    const { orderId, shipping, payment, pricing, items, createdAt: placedAt } = order;

    // 🔧 FIX: pehle ye hamesha "Paid via Card" dikhata tha for stripe orders,
    // chahe payment.status abhi 'Pending' hi kyun na ho (e.g. webhook abhi
    // process nahi hua). Ab actual status ke hisaab se label badalta hai.
    const isPaid = payment?.status === 'Paid' || payment?.method === 'cod';
    const paymentLabel = (() => {
        if (payment?.method === 'stripe') {
            return payment?.status === 'Paid'
                ? 'Paid via Card / UPI (Stripe)'
                : 'Payment Processing (Stripe)';
        }
        if (payment?.method === 'cod') return 'Cash on Delivery (COD)';
        return payment?.method || 'Standard Payment';
    })();

    const deliveryFrom = formatDate(addDays(placedAt, 3));
    const deliveryTo = formatDate(addDays(placedAt, 6));

    return (

        <div className="min-h-screen bg-[#f8f9fa] flex justify-center pt-10 pb-20 px-4 sm:px-6 relative overflow-hidden print:bg-white print:pt-0">

            {/* Ambient Background Glows (Hidden in print) */}
            <div className="absolute top-0 inset-x-0 h-96 bg-linear-to-b from-emerald-50 to-transparent -z-10 print:hidden" />
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-400/10 blur-[100px] rounded-full -z-10 print:hidden" />

            <div className="w-full max-w-3xl transition-all duration-1000 ease-out"
                style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)' }}>

                {/* Hero Section */}
                <div className="text-center mb-10 print:mb-6">
                    <div className="relative inline-flex justify-center items-center w-24 h-24 mb-6">
                        {/* Ping effect behind */}
                        <div className="absolute inset-0 bg-emerald-400 rounded-full animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] opacity-20 print:hidden" />
                        {/* Main glowing circle */}
                        <div className="relative bg-linear-to-tr from-emerald-500 to-emerald-400 text-white w-20 h-20 rounded-full flex justify-center items-center shadow-2xl shadow-emerald-500/40 z-10">
                            <FiCheck size={40} className="animate-[scale-in_0.5s_ease-out_forwards]" />
                        </div>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-black text-zinc-900 tracking-tight mb-3">Order Confirmed!</h1>
                    <p className="text-zinc-500 text-base max-w-md mx-auto leading-relaxed">
                        Thank you for your purchase, <span className="font-bold text-zinc-800">{shipping?.firstName}</span>.
                        We've received your order and are getting it ready.
                    </p>
                </div>

                {/* The "Receipt" Card */}
                <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-xl shadow-zinc-200/40 overflow-hidden print:shadow-none print:border-0 print:rounded-none">

                    {/* Top Order ID Banner */}
                    <div className="bg-linear-to-r from-blue-500 to-cyan-400 px-6 sm:px-8 py-5 border-b border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Order Number</p>
                            <p className="text-lg font-black text-white font-mono tracking-wide">{orderId}</p>
                        </div>
                        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg border border-zinc-200 w-fit">
                            <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                                <FiPackage size={16} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Expected Delivery</p>
                                <p className="text-sm font-bold text-zinc-800">{deliveryFrom} - {deliveryTo}</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 sm:p-8">

                        {/* Items Section */}
                        <div className="mb-8">
                            <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2 mb-4">
                                <FiShoppingBag className="text-zinc-400" /> Items Ordered
                            </h3>
                            <div className="divide-y divide-zinc-100 border border-zinc-100 rounded-xl overflow-hidden">
                                {items?.map((item, i) => (
                                    <div key={item.productId ?? i} className="flex items-center gap-4 p-4 bg-white hover:bg-zinc-50/50 transition-colors">
                                        <div className="w-16 h-16 rounded-lg border border-zinc-200 overflow-hidden shrink-0 bg-zinc-50">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg mix-blend-multiply p-1" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-zinc-800 truncate">{item.name}</p>
                                            <p className="text-xs font-semibold text-zinc-500 mt-1">Qty: {item.quantity}</p>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <p className="text-sm font-black text-zinc-900">{formatCurrency(item.price * item.quantity)}</p>
                                            <p className="text-xs font-medium text-zinc-500">{item.price + " * " + item.quantity} </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Order Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">

                            <InfoCard icon={FiMapPin} title="Shipping Address">

                                <p className="font-bold text-zinc-800">{shipping?.firstName} {shipping?.lastName}</p>

                                <p className="text-zinc-500 mt-1 leading-relaxed">
                                    {shipping?.address1}{shipping?.address2 ? `, ${shipping.address2}` : ''}<br />
                                    {shipping?.city}, {shipping?.state} – {shipping?.pin}
                                </p>
                                <p className="text-zinc-500 mt-2 font-medium flex items-center gap-1.5">
                                    {shipping?.phone}
                                </p>
                            </InfoCard>

                            <InfoCard icon={FiCreditCard} title="Payment Details">
                                <div className="flex items-center gap-2 mb-2">
                                    <BsCheckCircleFill className={isPaid ? "text-emerald-500 text-sm" : "text-amber-500 text-sm"} />
                                    <p className="font-bold text-zinc-800 text-sm">{paymentLabel}</p>
                                </div>
                                <div className="flex items-center gap-2 text-zinc-500 text-sm mt-3 pt-3 border-t border-zinc-200/60">
                                    <FiMail className="shrink-0" />
                                    <p className="truncate">{shipping?.email}</p>
                                </div>
                            </InfoCard>
                        </div>

                        {/* Receipt Total */}
                        <div className="bg-zinc-50 rounded-2xl p-5 sm:p-6 border border-zinc-100">

                            <div className="flex flex-col gap-3 text-sm">

                                <div className="flex justify-between text-zinc-500 font-medium">
                                    <span>Total MRP ({items?.reduce((s, i) => s + i.quantity, 0)} items)</span>
                                    <span className="text-zinc-800">{formatCurrency(pricing?.mrptotal)}</span>
                                </div>

                                {pricing?.mrpDiscount > 0 && (
                                    <div className="flex justify-between text-emerald-600 font-medium">
                                        <span>Discount on MRP</span>
                                        <span>- {formatCurrency(pricing.mrpDiscount)}</span>
                                    </div>
                                )}

                                {pricing?.discountAmt > 0 && (
                                    <div className="flex justify-between text-emerald-600 font-medium">
                                        <span>Discount ({pricing.promoCode?.toUpperCase()})</span>
                                        <span>-{formatCurrency(pricing.discountAmt)}</span>
                                    </div>
                                )}

                                <div className="flex justify-between text-zinc-500 font-medium">
                                    <span>Shipping Fee</span>
                                    <span className={pricing?.shippingFee === 0 ? 'text-emerald-600' : 'text-zinc-800'}>
                                        {pricing?.shippingFee === 0 ? 'Free Delivery' : formatCurrency(pricing?.shippingFee)}
                                    </span>
                                </div>

                                {pricing?.codFee > 0 && (
                                    <div className="flex justify-between text-base-700">
                                        <span>COD Handling Fee</span>
                                        <span className="text-base-800">₹{pricing?.codFee}</span>
                                    </div>
                                )}

                            </div>

                            {/* Dashed divider */}
                            <div className="w-full border-t-2 border-dashed border-zinc-200 my-4" />

                            <div className="flex justify-between items-center">
                                <span className="text-base font-bold text-zinc-500">Total Paid</span>
                                <span className="text-2xl font-black text-zinc-900 tracking-tight">{formatCurrency(pricing?.total)}</span>
                            </div>

                            {/* 🌟 Bonus: Customer Happiness Factor (Total Savings) */}
                            {(pricing?.mrpDiscount > 0 || pricing?.discountAmt > 0) && (
                                <div className="mt-5 text-center">
                                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100/50 border border-emerald-200 py-1.5 px-4 rounded-full inline-block">
                                        🎉 You saved {formatCurrency((pricing?.mrpDiscount || 0) + (pricing?.discountAmt || 0))} on this order!
                                    </span>
                                </div>
                            )}

                        </div>

                    </div>
                </div>

                {/* Actions (Hidden in Print) */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 print:hidden">
                    <Link to="/" className="w-full sm:w-auto">
                        <button className="w-full sm:w-auto px-8 py-4 bg-zinc-900 text-white text-sm font-bold rounded-xl hover:bg-zinc-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-zinc-900/20 active:scale-95">
                            <FiArrowLeft className="text-lg" /> Continue Shopping
                        </button>
                    </Link>
                    <button
                        onClick={() => window.print()}
                        className="w-full sm:w-auto px-8 py-4 bg-white border border-zinc-200 text-zinc-700 text-sm font-bold rounded-xl hover:bg-zinc-50 hover:border-zinc-300 transition-all flex items-center justify-center gap-2 shadow-sm active:scale-95"
                    >
                        <FiPrinter className="text-lg text-zinc-400" /> Download Receipt
                    </button>
                </div>

                <p className="text-center text-zinc-400 text-xs mt-8 print:hidden">
                    Having trouble? Contact us at <a href="mailto:support@yourshop.com" className="text-zinc-600 font-bold hover:underline">support@yourshop.com</a>
                </p>

            </div>
        </div>
    );
};

// Sub-component for Details Grid
const InfoCard = ({ icon: Icon, title, children }) => (
    <div className="bg-white border border-zinc-100 rounded-xl p-5 flex flex-col h-full shadow-sm">
        <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500">
                <Icon size={14} />
            </div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400">{title}</h4>
        </div>
        <div className="text-sm">
            {children}
        </div>
    </div>
);

export default OrderSuccess;