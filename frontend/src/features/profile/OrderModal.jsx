

// import React from 'react';
// import { StatusBadge } from '../../pages/Profile';
// import { X } from 'lucide-react';

// const fmt = (n) => Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
// const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
// const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };

// const OrderModal = ({ order, onClose }) => {
//     if (!order) return null;

//     const { orderId, items, shipping, payment, pricing, status, createdAt } = order;
//     // const payLabel = payment.method === 'card' ? `Card ····${payment.last4}` : payment.method === 'upi' ? `UPI: ${payment.upiId}` : 'Cash on Delivery';
//     const payLabel = payment.method === 'stripe' ? 'Card payment via Stripe' : 'Cash on Delivery';

//     return (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden" onClick={onClose}>
//             {/* Smooth Backdrop */}
//             <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm animate-in fade-in duration-300" />

//             {/* Modal Container */}
//             <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in slide-in-from-bottom-8 zoom-in-95 duration-300"
//                 onClick={e => e.stopPropagation()}>

//                 {/* Sticky Header */}
//                 <div className="px-8 py-5 border-b border-zinc-100 flex items-center justify-between shrink-0 bg-white/90 backdrop-blur-md sticky top-0 z-10">
//                     <div>
//                         <p className="font-extrabold text-zinc-900 text-xl tracking-tight">Order Invoice</p>
//                         <p className="text-[11px] text-zinc-400 font-mono mt-0.5 tracking-widest">{orderId}</p>
//                     </div>
//                     <div className="flex items-center gap-4">
//                         <StatusBadge status={status} />
//                         <button onClick={onClose} className="w-10 h-10 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-500 flex items-center justify-center transition-all active:scale-95 shadow-sm">
//                             {/* <i className="fa-solid fa-xmark text-sm" /> */}
//                             {/* <X className='text-sm!' /> */}
//                             <X size={20} />
//                         </button>
//                     </div>
//                 </div>

//                 {/* Scrollable body */}
//                 <div className="overflow-y-auto flex-1 p-8 flex flex-col gap-8 scrollbar-hide">

//                     {/* Top Summary Banner */}
//                     <div className="bg-zinc-950 p-6 rounded-2xl text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl shadow-zinc-950/10">
//                         <div className="flex items-center gap-4">
//                             <div className="w-12 h-12 rounded-full bg-sky-500/20 flex items-center justify-center shrink-0">
//                                 <i className="fa-regular fa-calendar-check text-2xl text-sky-400" />
//                             </div>
//                             <div>
//                                 <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mb-1">Date Placed</p>
//                                 <p className="text-lg font-bold tracking-wide">{fmtDate(createdAt)}</p>
//                             </div>
//                         </div>
//                         <div className="sm:text-right">
//                             <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mb-1">Total Amount Paid</p>
//                             <p className="text-2xl font-extrabold text-white">₹{fmt(pricing.total)}</p>
//                         </div>
//                     </div>

//                     {/* Items List */}
//                     <div className="flex flex-col gap-4">
//                         <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-2 ml-1 flex items-center gap-2">
//                             <i className="fa-solid fa-bag-shopping" /> Items Ordered ({items.length})
//                         </p>
//                         {items.map((item, i) => (
//                             <div key={i} className="flex items-center gap-4 bg-zinc-50/80 p-4 rounded-2xl border border-zinc-100 hover:bg-white hover:shadow-sm transition-all duration-300">
//                                 <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover bg-white shrink-0 border border-zinc-100 shadow-sm" />
//                                 <div className="flex-1 min-w-0 pr-3">
//                                     <p className="text-sm font-bold text-zinc-900 truncate">{item.name}</p>
//                                     <p className="text-[11px] font-medium text-zinc-500 mt-1.5 bg-white px-2 py-0.5 inline-block rounded-md border border-zinc-200">Qty: {item.quantity} × ₹{fmt(item.price)}</p>
//                                 </div>
//                                 <p className="text-base font-extrabold text-zinc-950 shrink-0">₹{fmt(item.price * item.quantity)}</p>
//                             </div>
//                         ))}
//                     </div>

//                     {/* Shipping & Payment Cards */}
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                         <div className="bg-white p-6 rounded-2xl border border-zinc-100 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
//                             <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2"><i className="fa-solid fa-location-dot" /> Delivery Address</p>
//                             <p className="text-sm font-bold text-zinc-900">{shipping.firstName} {shipping.lastName}</p>
//                             <p className="text-xs text-zinc-500 leading-relaxed font-medium">
//                                 {shipping.address1}{shipping.address2 ? ', ' + shipping.address2 : ''},<br />
//                                 {shipping.city}, {shipping.state} – {shipping.pin}
//                             </p>
//                             <p className="text-xs font-bold text-zinc-600 mt-2 flex items-center gap-1.5"><i className="fa-solid fa-phone" /> {shipping.phone}</p>
//                         </div>
//                         <div className="bg-white p-6 rounded-2xl border border-zinc-100 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
//                             <div>
//                                 <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-3 flex items-center gap-2"><i className="fa-solid fa-credit-card" /> Payment Method</p>
//                                 <p className="text-sm font-bold text-zinc-800 bg-zinc-50 px-3 py-2 rounded-lg border border-zinc-200 inline-block">{payLabel}</p>
//                             </div>
//                             {/* <div className="text-xs text-emerald-800 mt-4 p-3 bg-emerald-50/80 rounded-xl font-bold border border-emerald-100 flex items-center gap-2">
//                                 <i className="fa-solid fa-circle-check text-emerald-600" /> Payment verified via Stripe
//                             </div> */}
//                             <div className={`text-xs mt-4 p-3 rounded-xl font-bold border flex items-center gap-2
//                                 ${payment.method === 'stripe'
//                                     ? 'text-emerald-800 bg-emerald-50/80 border-emerald-100'
//                                     : 'text-amber-800 bg-amber-50/80 border-amber-100'
//                                 }
//                             `}>
//                                 <i className={`fa-solid fa-circle-check ${payment.method === 'stripe' ? 'text-emerald-600' : 'text-amber-500'}`} />
//                                 {payment.method === 'stripe' ? 'Payment verified via Stripe' : 'Pay on delivery'}
//                             </div>
//                         </div>
//                     </div>

//                     {/* Price Breakdown */}
//                     <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100 text-sm font-medium">
//                         <div className="flex justify-between text-zinc-500 mb-3"><span>Subtotal</span><span className="text-zinc-800 font-bold">₹{fmt(pricing.subtotal)}</span></div>
//                         {pricing.discountAmt > 0 && (
//                             <div className="flex justify-between text-emerald-700 bg-emerald-100/50 px-2 py-1 -mx-2 rounded-md mb-3">
//                                 <span>Promo Discount ({pricing.promoCode?.toUpperCase()})</span><span className="font-bold">−₹{fmt(pricing.discountAmt)}</span>
//                             </div>
//                         )}

//                         <div className="flex justify-between text-zinc-500">
//                             <span>Shipping Fee</span>
//                             <span className={pricing.shippingFee === 0 ? 'text-emerald-600 font-bold' : 'text-zinc-800 font-bold'}>
//                                 {pricing.shippingFee === 0 ? 'Free' : `₹${pricing.shippingFee}`}
//                             </span>
//                         </div>


//                         {pricing?.codFee > 0 && (
//                             <div className="flex justify-between mt-2 text-zinc-500">
//                                 <span>COD Handling Fee</span>
//                                 <span className="text-base-800">₹{pricing?.codFee}</span>
//                             </div>
//                         )}

//                         <div className="border-t border-zinc-200 border-dashed pt-4 mt-4 flex justify-between items-center text-lg font-black text-zinc-950">
//                             <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">Final Total</span>
//                             <span className="text-2xl tracking-tight">₹{fmt(pricing.total)}</span>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default OrderModal;




import React from 'react';
import { StatusBadge } from '../../pages/Profile';
import { X } from 'lucide-react';

// 🔧 FIX: ye fallback tab hi use honge jab parent (OrderTab) fmt/fmtDate
// pass na kare — warna props ignore ho rahe the aur list view vs modal
// alag-alag formatting dikha sakte the.
const defaultFmt = (n) => Number(n ?? 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });
const defaultFmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

const OrderModal = ({ order, onClose, fmt = defaultFmt, fmtDate = defaultFmtDate }) => {
    if (!order) return null;

    const { orderId, items = [], shipping, payment, pricing = {}, status, createdAt } = order;

    // 🔧 FIX: pehle sirf payment.method check hota tha, isliye ek Stripe order
    // jiska payment abhi 'Pending' hai (webhook process nahi hua ya user
    // beech me checkout chhod gaya) bhi "Payment verified" dikhata tha.
    const isStripePaid = payment?.method === 'stripe' && payment?.status === 'Paid';
    const payLabel = payment?.method === 'stripe' ? 'Card payment via Stripe' : 'Cash on Delivery';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden" onClick={onClose}>
            {/* Smooth Backdrop */}
            <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm animate-in fade-in duration-300" />

            {/* Modal Container */}
            <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in slide-in-from-bottom-8 zoom-in-95 duration-300"
                onClick={e => e.stopPropagation()}>

                {/* Sticky Header */}
                <div className="px-8 py-5 border-b border-zinc-100 flex items-center justify-between shrink-0 bg-white/90 backdrop-blur-md sticky top-0 z-10">
                    <div>
                        <p className="font-extrabold text-zinc-900 text-xl tracking-tight">Order Invoice</p>
                        <p className="text-[11px] text-zinc-400 font-mono mt-0.5 tracking-widest">{orderId}</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <StatusBadge status={status} />
                        <button onClick={onClose} className="w-10 h-10 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-500 flex items-center justify-center transition-all active:scale-95 shadow-sm">
                            <X size={20} />
                        </button>
                    </div>
                </div>

                {/* Scrollable body */}
                <div className="overflow-y-auto flex-1 p-8 flex flex-col gap-8 scrollbar-hide">

                    {/* Top Summary Banner */}
                    <div className="bg-zinc-950 p-6 rounded-2xl text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl shadow-zinc-950/10">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-sky-500/20 flex items-center justify-center shrink-0">
                                <i className="fa-regular fa-calendar-check text-2xl text-sky-400" />
                            </div>
                            <div>
                                <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mb-1">Date Placed</p>
                                <p className="text-lg font-bold tracking-wide">{fmtDate(createdAt)}</p>
                            </div>
                        </div>
                        <div className="sm:text-right">
                            <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mb-1">Total Amount Paid</p>
                            <p className="text-2xl font-extrabold text-white">₹{fmt(pricing?.total)}</p>
                        </div>
                    </div>

                    {/* Items List */}
                    <div className="flex flex-col gap-4">
                        <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-2 ml-1 flex items-center gap-2">
                            <i className="fa-solid fa-bag-shopping" /> Items Ordered ({items.length})
                        </p>
                        {items.map((item, i) => (
                            <div key={item?.productId || i} className="flex items-center gap-4 bg-zinc-50/80 p-4 rounded-2xl border border-zinc-100 hover:bg-white hover:shadow-sm transition-all duration-300">
                                <img src={item?.image} alt={item?.name} className="w-16 h-16 rounded-xl object-cover bg-white shrink-0 border border-zinc-100 shadow-sm" />
                                <div className="flex-1 min-w-0 pr-3">
                                    <p className="text-sm font-bold text-zinc-900 truncate">{item?.name}</p>
                                    <p className="text-[11px] font-medium text-zinc-500 mt-1.5 bg-white px-2 py-0.5 inline-block rounded-md border border-zinc-200">Qty: {item?.quantity} × ₹{fmt(item?.price)}</p>
                                </div>
                                <p className="text-base font-extrabold text-zinc-950 shrink-0">₹{fmt((item?.price ?? 0) * (item?.quantity ?? 0))}</p>
                            </div>
                        ))}
                    </div>

                    {/* Shipping & Payment Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-2xl border border-zinc-100 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2"><i className="fa-solid fa-location-dot" /> Delivery Address</p>
                            <p className="text-sm font-bold text-zinc-900">{shipping?.firstName} {shipping?.lastName}</p>
                            <p className="text-xs text-zinc-500 leading-relaxed font-medium">
                                {shipping?.address1}{shipping?.address2 ? ', ' + shipping.address2 : ''},<br />
                                {shipping?.city}, {shipping?.state} – {shipping?.pin}
                            </p>
                            <p className="text-xs font-bold text-zinc-600 mt-2 flex items-center gap-1.5"><i className="fa-solid fa-phone" /> {shipping?.phone}</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl border border-zinc-100 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-3 flex items-center gap-2"><i className="fa-solid fa-credit-card" /> Payment Method</p>
                                <p className="text-sm font-bold text-zinc-800 bg-zinc-50 px-3 py-2 rounded-lg border border-zinc-200 inline-block">{payLabel}</p>
                            </div>
                            {/* 🔧 FIX: ab actual payment.status ke hisaab se dikhta hai,
                                sirf method ke hisaab se nahi */}
                            <div className={`text-xs mt-4 p-3 rounded-xl font-bold border flex items-center gap-2
                                ${isStripePaid
                                    ? 'text-emerald-800 bg-emerald-50/80 border-emerald-100'
                                    : payment?.method === 'stripe'
                                        ? 'text-amber-800 bg-amber-50/80 border-amber-100'
                                        : 'text-amber-800 bg-amber-50/80 border-amber-100'
                                }
                            `}>
                                <i className={`fa-solid fa-circle-check ${isStripePaid ? 'text-emerald-600' : 'text-amber-500'}`} />
                                {payment?.method === 'stripe'
                                    ? (isStripePaid ? 'Payment verified via Stripe' : 'Awaiting payment confirmation')
                                    : 'Pay on delivery'}
                            </div>
                        </div>
                    </div>

                    {/* Price Breakdown */}
                    <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100 text-sm font-medium">
                        <div className="flex justify-between text-zinc-500 mb-3"><span>Subtotal</span><span className="text-zinc-800 font-bold">₹{fmt(pricing?.subtotal)}</span></div>
                        {pricing?.discountAmt > 0 && (
                            <div className="flex justify-between text-emerald-700 bg-emerald-100/50 px-2 py-1 -mx-2 rounded-md mb-3">
                                <span>Promo Discount ({pricing?.promoCode?.toUpperCase()})</span><span className="font-bold">−₹{fmt(pricing?.discountAmt)}</span>
                            </div>
                        )}

                        <div className="flex justify-between text-zinc-500">
                            <span>Shipping Fee</span>
                            <span className={pricing?.shippingFee === 0 ? 'text-emerald-600 font-bold' : 'text-zinc-800 font-bold'}>
                                {pricing?.shippingFee === 0 ? 'Free' : `₹${pricing?.shippingFee}`}
                            </span>
                        </div>

                        {pricing?.codFee > 0 && (
                            <div className="flex justify-between mt-2 text-zinc-500">
                                <span>COD Handling Fee</span>
                                <span className="text-base-800">₹{pricing?.codFee}</span>
                            </div>
                        )}

                        <div className="border-t border-zinc-200 border-dashed pt-4 mt-4 flex justify-between items-center text-lg font-black text-zinc-950">
                            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">Final Total</span>
                            <span className="text-2xl tracking-tight">₹{fmt(pricing?.total)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderModal;