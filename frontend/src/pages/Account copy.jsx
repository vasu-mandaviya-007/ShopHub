






// import React, { useState, useEffect, useContext } from 'react';
// import { Link, useNavigate, useSearchParams } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';
// import Swal from 'sweetalert2';
// import { updateUserAccount, updateUserPassword } from '../apis/userApi';
// import { toast } from 'react-toastify';
// import { getMyorders } from '../apis/orderApi';

// const authHeaders = () => ({
//     'Content-Type': 'application/json',
//     'auth-token': localStorage.getItem('auth-token') || '',
// });

// const fmt = (n) => Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
// const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
// const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };

// /* ── Status helpers ── */
// const STATUS_STYLES = {
//     Pending: 'bg-blue-50 text-blue-600 border-blue-100',
//     Processing: 'bg-cyan-50 text-cyan-600 border-cyan-100',
//     Shipped: 'bg-amber-50 text-amber-600 border-amber-100',
//     Delivered: 'bg-emerald-50 text-emerald-600 border-emerald-100',
//     Cancelled: 'bg-rose-50 text-rose-500 border-rose-100',
//     Returned: 'bg-purple-50 text-purple-600 border-purple-100', // Naya status
// };

// const STATUS_ICONS = {
//     Pending: 'fa-receipt',
//     Processing: 'fa-circle-check',
//     Shipped: 'fa-truck-fast',
//     Delivered: 'fa-box-open',
//     Cancelled: 'fa-ban',
//     Returned: 'fa-arrow-rotate-left', // Naya icon (FontAwesome)
// };

// const StatusBadge = ({ status }) => (
//     <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide border ${STATUS_STYLES[status] ?? STATUS_STYLES.placed}`}>
//         <i className={`fa-solid ${STATUS_ICONS[status] ?? 'fa-receipt'} text-[10px]`} />
//         {status}
//     </span>
// );

// /* ── Inline toast ── */
// const InlineToast = ({ msg, type }) => {
//     if (!msg) return null;
//     return (
//         <div className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-medium mb-5
//       ${type === 'error'
//                 ? 'bg-rose-50 border-rose-200 text-rose-600'
//                 : 'bg-emerald-50 border-emerald-200 text-emerald-700'}`}>
//             <i className={`fa-solid ${type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check'}`} />
//             {msg}
//         </div>
//     );
// };

// /* ── Input + Label ── */
// const Field = ({ label, children, hint }) => (
//     <div className="flex flex-col gap-1.5">
//         <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">{label}</label>
//         {children}
//         {hint && <p className="text-[11px] text-zinc-400">{hint}</p>}
//     </div>
// );

// const Input = ({ className = '', ...props }) => (
//     <input
//         className={`w-full px-4 py-3 rounded-xl border border-zinc-200 text-sm text-zinc-800 outline-none
//       focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 transition-all placeholder-zinc-300 bg-white ${className}`}
//         {...props}
//     />
// );

// /* ─────────────────────────────────────────────────
//    ORDER DETAIL MODAL
// ───────────────────────────────────────────────── */
// // const OrderModal = ({ order, onClose }) => {
// //     if (!order) return null;
// //     const { orderId, items, shipping, payment, pricing, status, placedAt } = order;
// //     const payLabel =
// //         payment.method === 'card' ? `Card ····${payment.last4}` :
// //             payment.method === 'upi' ? `UPI: ${payment.upiId}` : 'Cash on Delivery';

// //     return (
// //         <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4" onClick={onClose}>
// //             <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
// //             <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
// //                 onClick={e => e.stopPropagation()}>

// //                 <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between shrink-0">
// //                     <div>
// //                         <p className="font-black text-zinc-900 text-base" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
// //                             Order Details
// //                         </p>
// //                         <p className="text-xs text-zinc-400 font-mono mt-0.5">{orderId}</p>
// //                     </div>
// //                     <div className="flex items-center gap-3">
// //                         <StatusBadge status={status} />
// //                         <button onClick={onClose}
// //                             className="w-8 h-8 rounded-xl bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition-colors">
// //                             <i className="fa-solid fa-xmark text-zinc-500 text-sm" />
// //                         </button>
// //                     </div>
// //                 </div>

// //                 <div className="overflow-y-auto flex-1 px-6 py-5 flex flex-col gap-4">
// //                     <div className="px-4 py-3.5 rounded-2xl bg-linear-to-r from-blue-500 to-cyan-400 flex items-center gap-3">
// //                         <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
// //                             <i className="fa-solid fa-truck-fast text-white" />
// //                         </div>
// //                         <div>
// //                             <p className="text-white/70 text-[11px] uppercase tracking-wide font-medium">Estimated Delivery</p>
// //                             <p className="text-white text-sm font-bold">
// //                                 {fmtDate(addDays(placedAt, 3))} – {fmtDate(addDays(placedAt, 6))}
// //                             </p>
// //                         </div>
// //                     </div>

// //                     <div className="rounded-2xl border border-zinc-100 overflow-hidden">
// //                         <p className="px-4 py-2.5 bg-zinc-50 text-[11px] font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-100">Items</p>
// //                         <div className="divide-y divide-zinc-100">
// //                             {items.map((item, i) => (
// //                                 <div key={i} className="flex items-center gap-3 px-4 py-3">
// //                                     <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover bg-zinc-100 shrink-0" />
// //                                     <div className="flex-1 min-w-0">
// //                                         <p className="text-sm font-semibold text-zinc-800 truncate">{item.name}</p>
// //                                         <p className="text-xs text-zinc-400">Qty: {item.quantity}</p>
// //                                     </div>
// //                                     <p className="text-sm font-bold text-zinc-900 shrink-0">₹{fmt(item.price * item.quantity)}</p>
// //                                 </div>
// //                             ))}
// //                         </div>
// //                     </div>

// //                     <div className="rounded-2xl border border-zinc-100 p-4">
// //                         <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Deliver To</p>
// //                         <p className="text-sm font-semibold text-zinc-800">{shipping.fullName}</p>
// //                         <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
// //                             {shipping.address}{shipping.landmark ? ', ' + shipping.landmark : ''}, {shipping.city}, {shipping.state} – {shipping.pincode}
// //                         </p>
// //                         <p className="text-xs text-zinc-500">{shipping.phone}</p>
// //                     </div>

// //                     <div className="rounded-2xl border border-zinc-100 p-4 flex flex-col gap-2 text-sm">
// //                         <div className="flex justify-between text-zinc-500"><span>Subtotal</span><span>₹{fmt(pricing.subtotal)}</span></div>
// //                         {pricing.discountAmt > 0 && (
// //                             <div className="flex justify-between text-emerald-600">
// //                                 <span>Promo ({pricing.promoCode?.toUpperCase()})</span>
// //                                 <span>−₹{fmt(pricing.discountAmt)}</span>
// //                             </div>
// //                         )}
// //                         <div className="flex justify-between text-zinc-500">
// //                             <span>Shipping</span>
// //                             <span className={pricing.shippingFee === 0 ? 'text-emerald-600' : ''}>
// //                                 {pricing.shippingFee === 0 ? 'Free' : `₹${pricing.shippingFee}`}
// //                             </span>
// //                         </div>
// //                         <div className="border-t border-zinc-100 pt-2 flex justify-between font-black text-zinc-900 text-base">
// //                             <span>Total</span><span>₹{fmt(pricing.total)}</span>
// //                         </div>
// //                     </div>

// //                     <div className="rounded-2xl border border-zinc-100 p-4">
// //                         <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-1.5">Payment</p>
// //                         <p className="text-sm font-semibold text-zinc-800">{payLabel}</p>
// //                     </div>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// // };


// const OrderModal = ({ order, onClose }) => {
//     if (!order) return null;
//     const { orderId, items, shipping, payment, pricing, status, placedAt } = order;
//     const payLabel = payment.method === 'card' ? `Card ····${payment.last4}` : payment.method === 'upi' ? `UPI: ${payment.upiId}` : 'Cash on Delivery';

//     return (
//         <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
//             onClick={onClose}>
//             <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
//             <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
//                 onClick={e => e.stopPropagation()}>

//                 {/* Header */}
//                 <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between shrink-0">
//                     <div>
//                         <p className="font-black text-zinc-900 text-sm" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Order Details</p>
//                         <p className="text-xs text-zinc-400 font-mono mt-0.5">{orderId}</p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                         <StatusBadge status={status} />
//                         <button onClick={onClose} className="w-8 h-8 rounded-xl bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition-colors">
//                             <i className="fa-solid fa-xmark text-zinc-500 text-sm" />
//                         </button>
//                     </div>
//                 </div>

//                 {/* Scrollable body */}
//                 <div className="overflow-y-auto scrollbar-thin flex-1 px-6 py-5 flex flex-col gap-5">

//                     {/* Delivery estimate */}
//                     <div className="px-4 py-3 rounded-xl bg-linear-to-r from-blue-500 to-cyan-400 flex items-center gap-3">
//                         <i className="fa-solid fa-truck-fast text-white" />
//                         <div>
//                             <p className="text-white/70 text-[11px] uppercase tracking-wide font-medium">Estimated Delivery</p>
//                             <p className="text-white text-sm font-bold">
//                                 {fmtDate(addDays(placedAt, 3))} – {fmtDate(addDays(placedAt, 6))}
//                             </p>
//                         </div>
//                     </div>

//                     {/* Items */}
//                     {/* <div className="rounded-xl border border-zinc-100 overflow-hidden">
//                         <p className="px-4 py-2.5 bg-zinc-50 text-[11px] font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-100">Items</p>
//                         <div className="divide-y divide-zinc-100">
//                             {items.map((item, i) => (
//                                 <div key={i} className="flex items-center gap-3 px-4 py-3">
//                                     <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover bg-zinc-100 shrink-0" />
//                                     <div className="flex-1 min-w-0">
//                                         <p className="text-sm font-semibold text-zinc-800 truncate">{item.name}</p>
//                                         <p className="text-xs text-zinc-400">Qty: {item.quantity}</p>
//                                     </div>
//                                     <p className="text-sm font-bold text-zinc-900 shrink-0">₹{fmt(item.price * item.quantity)}</p>
//                                 </div>
//                             ))}
//                         </div>
//                     </div> */}

//                     <div className="rounded-2xl border border-zinc-100 ">
//                         <p className="px-4 py-2.5 bg-zinc-50 text-[11px] font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-100">Items</p>
//                         <div className="divide-y divide-zinc-100">
//                             {items.map((item, i) => (
//                                 <div key={i} className="flex items-center gap-3 px-4 py-3">
//                                     <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover bg-zinc-100 shrink-0" />
//                                     <div className="flex-1 min-w-0">
//                                         <p className="text-sm font-semibold text-zinc-800 truncate">{item.name}</p>
//                                         <p className="text-xs text-zinc-400">Qty: {item.quantity}</p>
//                                     </div>
//                                     <p className="text-sm font-bold text-zinc-900 shrink-0">₹{fmt(item.price * item.quantity)}</p>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>

//                     {/* Shipping */}
//                     <div className="rounded-xl border border-zinc-100 p-4">
//                         <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Deliver To</p>
//                         <p className="text-sm font-semibold text-zinc-800">{shipping.firstName} {shipping.lastName}</p>
//                         <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
//                             {shipping.address1}{shipping.address2 ? ', ' + shipping.address2 : ''}, {shipping.city}, {shipping.state} – {shipping.pin}
//                         </p>
//                         <p className="text-xs text-zinc-500">{shipping.phone}</p>
//                     </div>

//                     {/* Pricing */}
//                     <div className="rounded-xl border border-zinc-100 p-4 flex flex-col gap-2 text-sm">
//                         <div className="flex justify-between text-zinc-500"><span>Subtotal</span><span>₹{fmt(pricing.subtotal)}</span></div>
//                         {pricing.discountAmt > 0 && (
//                             <div className="flex justify-between text-emerald-600">
//                                 <span>Promo ({pricing.promoCode?.toUpperCase()}) – {Math.round(pricing.discount * 100)}% off</span>
//                                 <span>−₹{fmt(pricing.discountAmt)}</span>
//                             </div>
//                         )}
//                         <div className="flex justify-between text-zinc-500">
//                             <span>Shipping</span>
//                             <span className={pricing.shippingFee === 0 ? 'text-emerald-600' : ''}>{pricing.shippingFee === 0 ? 'Free' : `₹${pricing.shippingFee}`}</span>
//                         </div>
//                         <div className="border-t border-zinc-100 pt-2 flex justify-between font-black text-zinc-900 text-base">
//                             <span>Total</span><span>₹{fmt(pricing.total)}</span>
//                         </div>
//                     </div>

//                     {/* Payment */}
//                     <div className="rounded-xl border border-zinc-100 p-4">
//                         <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-1.5">Payment</p>
//                         <p className="text-sm font-semibold text-zinc-800">{payLabel}</p>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// /* ─────────────────────────────────────────────────
//    PROFILE TAB
// ───────────────────────────────────────────────── */
// const ProfileTab = ({ user, onUserUpdate }) => {
//     const [name, setName] = useState(user?.name || '');
//     const [phone, setPhone] = useState(user?.phone || '');
//     const [saving, setSaving] = useState(false);
//     const [toast, setToast] = useState({ msg: '', type: '' });

//     const [curPwd, setCurPwd] = useState('');
//     const [newPwd, setNewPwd] = useState('');
//     const [confPwd, setConfPwd] = useState('');
//     const [pwdSaving, setPwdSaving] = useState(false);
//     const [showPwd, setShowPwd] = useState(false);
//     const [pwdToast, setPwdToast] = useState({ msg: '', type: '' });

//     // Mode States
//     const [isEditingProfile, setIsEditingProfile] = useState(false);
//     const [isChangingPwd, setIsChangingPwd] = useState(false);

//     const flash = (msg, type = 'success', setter = setToast) => {
//         setter({ msg, type });
//         setTimeout(() => setter({ msg: '', type: '' }), 3500);
//     };

//     const handleSave = async () => {
//         if (!name.trim()) { flash('Name cannot be empty.', 'error'); return; }
//         setSaving(true);
//         try {

//             // const res = await fetch(api_paths.accountUpdate, { method: 'POST', headers: authHeaders(), body: JSON.stringify({ name, phone }) });
//             const data = await updateUserAccount({ name, phone });

//             if (data.success) {
//                 onUserUpdate(data.user);
//                 flash('Profile updated!');
//                 setIsEditingProfile(false); // Edit mode band kardo update ke baad
//             } else {
//                 flash(data.error || 'Update failed.', 'error');
//             }
//         } catch { flash('Network error.', 'error'); }
//         setSaving(false);
//     };

//     const handleChangePwd = async () => {
//         if (!curPwd || !newPwd || !confPwd) { flash('All fields are required.', 'error', setPwdToast); return; }
//         if (newPwd !== confPwd) { flash('Passwords do not match.', 'error', setPwdToast); return; }
//         if (newPwd.length < 6) { flash('Min. 6 characters.', 'error', setPwdToast); return; }
//         setPwdSaving(true);
//         try {
//             // const res = await fetch(api_paths.changePassword, { method: 'POST', headers: authHeaders(), body: JSON.stringify({ currentPassword: curPwd, newPassword: newPwd }) });
//             // const data = await res.json();
//             const data = await updateUserPassword({ currentPassword: curPwd, newPassword: newPwd });

//             if (data.success) {
//                 flash('Password changed successfully!', 'success', setPwdToast);
//                 setCurPwd(''); setNewPwd(''); setConfPwd('');
//                 setTimeout(() => setIsChangingPwd(false), 2000); // 2 sec baad form band kar do
//             } else {
//                 flash(data.error || 'Failed.', 'error', setPwdToast);
//             }
//         } catch { flash('Network error.', 'error', setPwdToast); }
//         setPwdSaving(false);
//     };

//     const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';

//     return (
//         <div className="flex flex-col gap-6 max-w-2xl">

//             {/* Hero card */}
//             <div className="relative overflow-hidden rounded-3xl bg-[#0f0f0f] p-6">
//                 <div className="pointer-events-none absolute inset-0">
//                     <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-rose-600/20 blur-[60px]" />
//                     <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-amber-400/15 blur-[60px]" />
//                 </div>
//                 <div className="relative flex items-center gap-5">
//                     <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-blue-500/30 shrink-0"
//                         style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
//                         {initials}
//                     </div>
//                     <div>
//                         <p className="text-white font-black text-xl leading-tight"
//                             style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
//                             {user?.name || 'Your Name'}
//                         </p>
//                         <p className="text-zinc-400 text-sm mt-0.5">{user?.email}</p>
//                         <div className="flex items-center gap-1.5 mt-2">
//                             <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
//                             <span className="text-zinc-500 text-[11px]">
//                                 Member since {user?.createdAt ? fmtDate(user.createdAt) : '—'}
//                             </span>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Personal details (View & Edit Mode) */}
//             <div className="bg-white rounded-3xl border border-zinc-100 shadow-sm overflow-hidden">
//                 <div className="px-6 py-4 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
//                     <h3 className="font-black text-zinc-900 text-base" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
//                         Personal Details
//                     </h3>
//                     {!isEditingProfile && (
//                         <button
//                             onClick={() => setIsEditingProfile(true)}
//                             className="flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-zinc-900 transition-colors px-3 py-1.5 rounded-lg hover:bg-zinc-100"
//                         >
//                             <i className="fa-solid fa-pen-to-square" /> Edit Profile
//                         </button>
//                     )}
//                 </div>

//                 <div className="p-6">

//                     <InlineToast msg={toast.msg} type={toast.type} />

//                     {isEditingProfile ? (
//                         // Edit Mode
//                         <div className="flex flex-col gap-4 animate-in fade-in duration-300">
//                             <Field label="Full Name">
//                                 <Input value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" />
//                             </Field>
//                             <Field label="Email Address" hint="Email cannot be changed.">
//                                 <Input value={user?.email || ''} disabled className="bg-zinc-50 cursor-not-allowed text-zinc-400" />
//                             </Field>
//                             <Field label="Phone Number">
//                                 <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" type="tel" />
//                             </Field>
//                             <div className="flex gap-3 mt-2">
//                                 <button onClick={() => setIsEditingProfile(false)} disabled={saving}
//                                     className="flex-1 py-3.5 border border-zinc-200 text-zinc-600 text-sm font-bold rounded-xl hover:bg-zinc-50 transition-colors">
//                                     Cancel
//                                 </button>
//                                 <button onClick={handleSave} disabled={saving}
//                                     className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-zinc-900 text-white text-sm font-bold rounded-xl hover:bg-zinc-700 transition-colors disabled:opacity-60">
//                                     {saving ? <><i className="fa-solid fa-circle-notch fa-spin" /> Saving…</> : 'Save Changes'}
//                                 </button>
//                             </div>
//                         </div>
//                     ) : (
//                         // Read Only Mode
//                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-in fade-in duration-300">
//                             <div>
//                                 <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Full Name</p>
//                                 <p className="text-sm font-semibold text-zinc-800">{user?.name || '—'}</p>
//                             </div>
//                             <div>
//                                 <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Email Address</p>
//                                 <p className="text-sm font-semibold text-zinc-800">{user?.email || '—'}</p>
//                             </div>
//                             <div>
//                                 <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Phone Number</p>
//                                 <p className="text-sm font-semibold text-zinc-800">{user?.phone || '—'}</p>
//                             </div>
//                         </div>
//                     )}
//                 </div>
//             </div>

//             {/* Security / Change Password */}
//             <div className="bg-white rounded-3xl border border-zinc-100 shadow-sm overflow-hidden">
//                 {!isChangingPwd ? (
//                     <div className="p-6 flex items-center justify-between gap-4 flex-wrap">
//                         <div>
//                             <h3 className="font-black text-zinc-900 text-base" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Account Security</h3>
//                             <p className="text-xs text-zinc-500 mt-1">Manage your password to secure your account.</p>
//                         </div>
//                         <button
//                             onClick={() => setIsChangingPwd(true)}
//                             className="px-5 py-2.5 bg-zinc-100 text-zinc-800 hover:bg-zinc-200 text-xs font-bold rounded-xl transition-all flex items-center gap-2"
//                         >
//                             <i className="fa-solid fa-lock" /> Change Password
//                         </button>
//                     </div>
//                 ) : (
//                     <>
//                         <div className="px-6 py-4 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
//                             <h3 className="font-black text-zinc-900 text-base" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
//                                 Update Password
//                             </h3>
//                             <button onClick={() => setIsChangingPwd(false)} className="text-xs font-bold text-zinc-400 hover:text-rose-500 transition-colors">
//                                 Cancel
//                             </button>
//                         </div>
//                         <div className="p-6 flex flex-col gap-4 animate-in fade-in duration-300">
//                             <InlineToast msg={pwdToast.msg} type={pwdToast.type} />
//                             {[
//                                 { label: 'Current Password', val: curPwd, setter: setCurPwd, ph: '••••••••' },
//                                 { label: 'New Password', val: newPwd, setter: setNewPwd, ph: 'Min. 6 characters' },
//                                 { label: 'Confirm Password', val: confPwd, setter: setConfPwd, ph: 'Repeat new password' },
//                             ].map(({ label, val, setter, ph }) => (
//                                 <Field key={label} label={label}>
//                                     <Input type={showPwd ? 'text' : 'password'} value={val} onChange={e => setter(e.target.value)} placeholder={ph} />
//                                 </Field>
//                             ))}
//                             <label className="flex items-center gap-2 cursor-pointer select-none">
//                                 <input type="checkbox" checked={showPwd} onChange={e => setShowPwd(e.target.checked)} className="accent-zinc-900 w-3.5 h-3.5" />
//                                 <span className="text-xs text-zinc-500 font-medium">Show passwords</span>
//                             </label>
//                             <button onClick={handleChangePwd} disabled={pwdSaving}
//                                 className="mt-2 flex items-center justify-center gap-2 w-full py-3.5 bg-zinc-900 text-white text-sm font-bold rounded-xl hover:bg-zinc-700 transition-all disabled:opacity-60">
//                                 {pwdSaving
//                                     ? <><i className="fa-solid fa-circle-notch fa-spin" /> Updating…</>
//                                     : 'Update Password'}
//                             </button>
//                         </div>
//                     </>
//                 )}
//             </div>

//             {/* Quick stats row */}
//             <div className="grid grid-cols-3 gap-3">
//                 {[
//                     { icon: 'fa-bag-shopping', label: 'Orders', val: user?.orderCount ?? '—' },
//                     { icon: 'fa-heart', label: 'Wishlist', val: user?.wishlist ?? '—' },
//                     { icon: 'fa-tag', label: 'Promo Used', val: user?.promoUsed ?? '—' },
//                 ].map(({ icon, label, val }) => (
//                     <div key={label} className="bg-white rounded-2xl border border-zinc-100 p-4 flex flex-col items-center gap-1.5 text-center">
//                         <i className={`fa-solid ${icon} text-zinc-300 text-lg`} />
//                         <p className="text-lg font-black text-zinc-900">{val}</p>
//                         <p className="text-[11px] text-zinc-400 font-medium">{label}</p>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// /* ─────────────────────────────────────────────────
//    ORDERS TAB
// ───────────────────────────────────────────────── */
// const OrdersTab = () => {
//     const [orders, setOrders] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');
//     const [selected, setSelected] = useState(null);
//     const [filter, setFilter] = useState('all');

//     // useEffect(() => {
//     //     fetch(api_paths.myOrders, { headers: authHeaders() })
//     //         .then(r => r.json())
//     //         .then(data => data.success ? setOrders(data.orders) : setError(data.error || 'Failed to load.'))
//     //         .catch((err) => { setError('Network error.'), console.log(err) })
//     //         .finally(() => setLoading(false));
//     // }, []);

//     useEffect(() => {
//         const fetchOrders = async () => {
//             try {
//                 const data = await getMyorders();

//                 if (data.success) {
//                     setOrders(data.orders);
//                     // Note: Page load pe success toast avoid karte hain, isliye yahan nahi lagaya.
//                 } else {
//                     const errorMsg = data.error || 'Failed to load orders.';
//                     setError(errorMsg);
//                     toast.error(errorMsg, { position: "top-center" }); // 🚨 Toast added here
//                 }
//             } catch (err) {
//                 const errorMessage = err.response?.data?.error || 'Network error. Please try again.';
//                 setError(errorMessage);
//                 toast.error(errorMessage, { position: "top-center" }); // 🚨 Toast added here
//                 console.error("Fetch Orders Error:", err);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchOrders();
//     }, []);

//     const STATUS_FILTERS = ['all', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
//     const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

//     if (loading) return (
//         <div className="flex flex-col gap-4">
//             {[1, 2, 3].map(i => <div key={i} className="h-24 rounded-2xl bg-zinc-100 animate-pulse" />)}
//         </div>
//     );

//     if (error) return (
//         <div className="p-5 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 text-sm font-medium flex items-center gap-3">
//             <i className="fa-solid fa-triangle-exclamation" /> {error}
//         </div>
//     );

//     return (
//         <>
//             {selected && <OrderModal order={selected} onClose={() => setSelected(null)} />}

//             {orders.length > 0 && (
//                 <div className="flex gap-2 flex-wrap mb-6">
//                     {STATUS_FILTERS.map(f => (
//                         <button key={f} onClick={() => setFilter(f)}
//                             className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide transition-all border
//                 ${filter === f
//                                     ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
//                                     : 'bg-white text-zinc-500 border-zinc-200 hover:border-zinc-400'}`}>
//                             {f}
//                         </button>
//                     ))}
//                 </div>
//             )}

//             {orders.length === 0 && (
//                 <div className="flex flex-col items-center text-center py-20 gap-4">
//                     <div className="w-20 h-20 rounded-3xl bg-zinc-100 flex items-center justify-center">
//                         <i className="fa-solid fa-bag-shopping text-zinc-300 text-2xl" />
//                     </div>
//                     <p className="text-zinc-900 font-black text-xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
//                         No orders yet
//                     </p>
//                     <p className="text-zinc-400 text-sm max-w-xs">When you place your first order it will show up here.</p>
//                     <Link to="/">
//                         <button className="mt-2 px-6 py-3 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-bold rounded-xl hover:shadow-lg hover:shadow-rose-500/20 transition-all">
//                             Start Shopping
//                         </button>
//                     </Link>
//                 </div>
//             )}

//             {orders.length > 0 && filtered.length === 0 && (
//                 <div className="py-10 text-center text-zinc-400 text-sm">No {filter} orders found.</div>
//             )}

//             <div className="flex flex-col gap-3">
//                 {filtered.map(order => {
//                     const first = order.items[0];
//                     const more = order.items.length - 1;
//                     return (
//                         <button key={order._id} onClick={() => setSelected(order)}
//                             className="w-full text-left bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md hover:border-zinc-200 transition-all duration-200 overflow-hidden group">
//                             <div className="flex items-stretch">
//                                 <div className="w-20 shrink-0 bg-[#f5f3f0] flex items-center justify-center p-3 border-r border-zinc-100">
//                                     <img src={first?.image} alt={first?.name} className="w-14 h-14 object-cover rounded-xl" />
//                                 </div>
//                                 <div className="flex-1 min-w-0 px-4 py-4">
//                                     <div className="flex items-start justify-between gap-2 flex-wrap">
//                                         <div className="min-w-0">
//                                             <p className="text-sm font-black text-zinc-900 truncate"
//                                                 style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
//                                                 {first?.name}{more > 0 ? ` +${more} more` : ''}
//                                             </p>
//                                             <p className="text-xs text-zinc-400 font-mono mt-0.5">{order.orderId}</p>
//                                         </div>
//                                         <StatusBadge status={order.status} />
//                                     </div>
//                                     <div className="flex items-center justify-between mt-3">
//                                         <div className="flex items-center gap-3 text-xs text-zinc-400">
//                                             <span><i className="fa-regular fa-calendar mr-1" />{fmtDate(order.placedAt)}</span>
//                                             <span><i className="fa-solid fa-box mr-1" />{order.items.reduce((s, i) => s + i.quantity, 0)} items</span>
//                                         </div>
//                                         <div className="flex items-center gap-2">
//                                             <p className="text-sm font-black text-zinc-900">₹{fmt(order.pricing.total)}</p>
//                                             <i className="fa-solid fa-chevron-right text-zinc-300 text-xs group-hover:text-zinc-500 group-hover:translate-x-0.5 transition-all" />
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </button>
//                     );
//                 })}
//             </div>
//         </>
//     );
// };

// /* ─────────────────────────────────────────────────
//    MAIN ACCOUNT PAGE
// ───────────────────────────────────────────────── */
// const TABS = [
//     { id: 'profile', label: 'Profile', icon: 'fa-user' },
//     { id: 'orders', label: 'My Orders', icon: 'fa-bag-shopping' },
// ];

// const Account = () => {
//     const navigate = useNavigate();
//     const [searchParams, setSearchParams] = useSearchParams();
//     const activeTab = searchParams.get('tab') || 'profile';

//     const { user, setUser, isUserLoading } = useContext(ShopContext);

//     // ✅ CHANGE 2: Jab loading khatam ho jaye aur user na mile, tab login par bhejo.
//     useEffect(() => {
//         if (!isUserLoading && !user && !localStorage.getItem('auth-token')) {
//             navigate('/login');
//         }
//     }, [isUserLoading, user, navigate]);

//     const handleLogout = () => {
//         Swal.fire({
//             title: 'Logging out?',
//             text: 'You will need to sign in again.',
//             icon: 'warning',
//             showCancelButton: true,
//             confirmButtonText: 'Logout',
//             confirmButtonColor: '#ef4444',
//             cancelButtonText: 'Cancel',
//         }).then(({ isConfirmed }) => {
//             if (isConfirmed) {
//                 localStorage.removeItem('auth-token');
//                 navigate('/');
//                 window.location.reload();
//             }
//         });
//     };

//     if (isUserLoading) return (
//         <div className="max-w-4xl mx-auto px-4 sm:px-8 py-16 animate-pulse">
//             <div className="h-10 w-48 bg-zinc-200 rounded-xl mb-8" />
//             <div className="h-64 bg-zinc-100 rounded-3xl" />
//         </div>
//     );

//     if (!user) return null;

//     const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';

//     return (
//         <div className="min-h-screen bg-[#faf7f4]">

//             <div className="overflow-hidden bg-[#191919] pb-20">
//                 <div className="relative max-w-4xl mx-auto px-4 sm:px-8 lg:px-16 pt-10 pb-4">
//                     <div className="flex items-center justify-between">
//                         <div className="flex items-center gap-4">
//                             <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-lg font-serif font-black shadow-lg shadow-blue-500/30 shrink-0" >
//                                 {initials}
//                             </div>
//                             <div>
//                                 <p className="text-white/60 text-xs tracking-widest uppercase font-medium">Welcome back</p>
//                                 <h1 className="text-white font-black font-serif text-2xl sm:text-3xl leading-tight" >
//                                     {user?.name || 'Your Account'}
//                                 </h1>
//                                 <p className="text-gray-300 text-xs mt-0.5">{user?.email}</p>
//                             </div>
//                         </div>
//                         <button onClick={handleLogout}
//                             className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-700 text-xs font-bold text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400 hover:border-rose-500/40 transition-all">
//                             <i className="fa-solid fa-right-from-bracket" />
//                             <span className="hidden sm:block">Logout</span>
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-16 -mt-10 z-99">
//                 <div className="flex gap-1 p-1 bg-white rounded-2xl shadow-lg shadow-zinc-200/60 border border-zinc-100 w-fit">
//                     {TABS.map(tab => (
//                         <button key={tab.id} onClick={() => setSearchParams({ tab: tab.id })}
//                             className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs md:text-[13px] font-bold transition-all duration-200
//                                 ${activeTab === tab.id
//                                     ? 'bg-zinc-900 text-white shadow-sm'
//                                     : 'text-zinc-500 hover:text-zinc-800'}`}
//                         >
//                             <i className={`fa-solid ${tab.icon} text-xs`} />
//                             {tab.label}
//                         </button>
//                     ))}
//                 </div>
//             </div>

//             <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-16 py-8 pb-20">
//                 {activeTab === 'profile' && <ProfileTab user={user} onUserUpdate={setUser} />}
//                 {activeTab === 'orders' && <OrdersTab />}
//             </div>

//             <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');`}</style>
//         </div>
//     );
// };

// export default Account;














// ==============================================================================================
// ==============================================================================================
// Design 2
// ==============================================================================================
// ==============================================================================================





// import React, { useState, useEffect, useContext } from 'react';
// import { Link, useNavigate, useSearchParams } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';
// import Swal from 'sweetalert2';
// import { updateUserAccount, updateUserPassword } from '../apis/userApi';
// import { toast } from 'react-toastify';
// import { getMyorders } from '../apis/orderApi';

// const fmt = (n) => Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
// const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
// const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };

// /* ── Status helpers ── */
// const STATUS_STYLES = {
//     Pending: 'bg-zinc-100 text-zinc-600 border-zinc-200',
//     Processing: 'bg-sky-100 text-sky-700 border-sky-200',
//     Shipped: 'bg-purple-100 text-purple-700 border-purple-200',
//     Delivered: 'bg-emerald-100 text-emerald-700 border-emerald-200',
//     Cancelled: 'bg-rose-100 text-rose-600 border-rose-200',
//     Returned: 'bg-orange-100 text-orange-700 border-orange-200',
// };

// const STATUS_ICONS = {
//     Pending: 'fa-receipt',
//     Processing: 'fa-gear',
//     Shipped: 'fa-truck-fast',
//     Delivered: 'fa-box-open',
//     Cancelled: 'fa-ban',
//     Returned: 'fa-arrow-rotate-left',
// };

// const StatusBadge = ({ status }) => (
//     <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${STATUS_STYLES[status] ?? STATUS_STYLES.Pending}`}>
//         <i className={`fa-solid ${STATUS_ICONS[status] ?? 'fa-receipt'}`} />
//         {status}
//     </span>
// );

// /* ── Reusable Premium Input ── */
// const PremiumInput = ({ label, ...props }) => (
//     <div className="flex flex-col gap-2">
//         <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 ml-1">
//             {label}
//         </label>
//         <input
//             className="w-full px-5 py-3.5 rounded-2xl border border-zinc-200 text-sm font-semibold text-zinc-900 outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 transition-all bg-zinc-50 focus:bg-white"
//             {...props}
//         />
//     </div>
// );

// /* ─────────────────────────────────────────────────
//    ORDER DETAIL MODAL
// ───────────────────────────────────────────────── */
// const OrderModal = ({ order, onClose }) => {
//     if (!order) return null;
//     const { orderId, items, shipping, payment, pricing, status, placedAt } = order;
//     const payLabel = payment.method === 'card' ? `Card ····${payment.last4}` : payment.method === 'upi' ? `UPI: ${payment.upiId}` : 'Cash on Delivery';

//     return (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
//             <div className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm animate-in fade-in" />
//             <div className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200 overflow-hidden"
//                 onClick={e => e.stopPropagation()}>

//                 <div className="px-8 py-6 border-b border-zinc-100 flex items-center justify-between bg-white sticky top-0 z-10">
//                     <div>
//                         <p className="font-black text-zinc-900 text-xl tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Order Details</p>
//                         <p className="text-xs text-zinc-400 font-mono mt-1">{orderId}</p>
//                     </div>
//                     <div className="flex items-center gap-4">
//                         <StatusBadge status={status} />
//                         <button onClick={onClose} className="w-10 h-10 rounded-full bg-zinc-50 hover:bg-zinc-100 text-zinc-500 flex items-center justify-center transition-all">
//                             <i className="fa-solid fa-xmark" />
//                         </button>
//                     </div>
//                 </div>

//                 <div className="overflow-y-auto flex-1 p-8 flex flex-col gap-8 scrollbar-hide">
//                     <div className="bg-zinc-900 p-6 rounded-2xl text-white flex items-center justify-between">
//                         <div className="flex items-center gap-4">
//                             <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center"><i className="fa-solid fa-truck-fast" /></div>
//                             <div>
//                                 <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mb-1">Estimated Delivery</p>
//                                 <p className="text-base font-bold">{fmtDate(addDays(placedAt, 3))} – {fmtDate(addDays(placedAt, 6))}</p>
//                             </div>
//                         </div>
//                     </div>

//                     <div>
//                         <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-4 ml-1">Items Ordered</p>
//                         <div className="flex flex-col gap-4">
//                             {items.map((item, i) => (
//                                 <div key={i} className="flex items-center gap-4 bg-zinc-50 p-3 rounded-2xl border border-zinc-100">
//                                     <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover bg-white" />
//                                     <div className="flex-1 min-w-0">
//                                         <p className="text-sm font-bold text-zinc-900 truncate">{item.name}</p>
//                                         <p className="text-xs text-zinc-500 mt-1">Qty: {item.quantity}</p>
//                                     </div>
//                                     <p className="text-base font-black text-zinc-900 pr-2">₹{fmt(item.price * item.quantity)}</p>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         <div className="bg-white p-6 rounded-2xl border border-zinc-100">
//                             <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-3"><i className="fa-solid fa-location-dot mr-2" />Delivery Address</p>
//                             <p className="text-sm font-bold text-zinc-900 mb-1">{shipping.firstName} {shipping.lastName}</p>
//                             <p className="text-xs text-zinc-500 leading-relaxed mb-3">
//                                 {shipping.address1}{shipping.address2 ? ', ' + shipping.address2 : ''},<br />
//                                 {shipping.city}, {shipping.state} – {shipping.pin}
//                             </p>
//                             <p className="text-xs font-bold text-zinc-600"><i className="fa-solid fa-phone mr-2" />{shipping.phone}</p>
//                         </div>
//                         <div className="bg-white p-6 rounded-2xl border border-zinc-100 flex flex-col justify-between">
//                             <div>
//                                 <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-3"><i className="fa-solid fa-credit-card mr-2" />Payment Method</p>
//                                 <p className="text-sm font-bold text-zinc-900 inline-block px-3 py-1.5 bg-zinc-50 rounded-lg border border-zinc-200">{payLabel}</p>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100 text-sm font-medium">
//                         <div className="flex justify-between text-zinc-500 mb-3"><span>Subtotal</span><span className="text-zinc-900 font-bold">₹{fmt(pricing.subtotal)}</span></div>
//                         {pricing.discountAmt > 0 && (
//                             <div className="flex justify-between text-emerald-600 mb-3 bg-emerald-50 px-2 py-1 -mx-2 rounded">
//                                 <span>Discount ({pricing.promoCode?.toUpperCase()})</span><span className="font-bold">−₹{fmt(pricing.discountAmt)}</span>
//                             </div>
//                         )}
//                         <div className="flex justify-between text-zinc-500 mb-4"><span>Shipping</span><span className={pricing.shippingFee === 0 ? 'text-emerald-600 font-bold' : 'text-zinc-900 font-bold'}>{pricing.shippingFee === 0 ? 'Free' : `₹${pricing.shippingFee}`}</span></div>
//                         <div className="border-t border-zinc-200 pt-4 flex justify-between items-center">
//                             <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Total Paid</span>
//                             <span className="text-2xl font-black text-zinc-900">₹{fmt(pricing.total)}</span>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// /* ─────────────────────────────────────────────────
//    PROFILE TAB
// ───────────────────────────────────────────────── */
// const ProfileTab = ({ user, onUserUpdate }) => {
//     const [name, setName] = useState(user?.name || '');
//     const [phone, setPhone] = useState(user?.phone || '');
//     const [saving, setSaving] = useState(false);

//     const [curPwd, setCurPwd] = useState('');
//     const [newPwd, setNewPwd] = useState('');
//     const [confPwd, setConfPwd] = useState('');
//     const [pwdSaving, setPwdSaving] = useState(false);

//     const handleSave = async () => {
//         if (!name.trim()) { toast.error('Name cannot be empty.'); return; }
//         setSaving(true);
//         try {
//             const data = await updateUserAccount({ name, phone });
//             if (data.success) {
//                 onUserUpdate(data.user);
//                 toast.success('Profile details updated!');
//             } else { toast.error(data.error || 'Update failed.'); }
//         } catch (err) { toast.error(err.response?.data?.error || 'Network error.'); }
//         finally { setSaving(false); }
//     };

//     const handleChangePwd = async () => {
//         if (!curPwd || !newPwd || !confPwd) { toast.error('All fields are required.'); return; }
//         if (newPwd !== confPwd) { toast.error('New passwords do not match.'); return; }
//         if (newPwd.length < 6) { toast.error('Password must be min. 6 chars.'); return; }

//         setPwdSaving(true);
//         try {
//             const data = await updateUserPassword({ currentPassword: curPwd, newPassword: newPwd });
//             if (data.success) {
//                 toast.success('Password changed successfully!');
//                 setCurPwd(''); setNewPwd(''); setConfPwd('');
//             } else { toast.error(data.error || 'Failed to change password.'); }
//         } catch (err) { toast.error(err.response?.data?.error || 'Network error.'); }
//         finally { setPwdSaving(false); }
//     };

//     return (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
//             {/* Personal Details Form */}
//             <div className="bg-white p-8 rounded-[2rem] border border-zinc-100 shadow-sm flex flex-col gap-6">
//                 <div className="border-b border-zinc-100 pb-4 mb-2">
//                     <h2 className="text-lg font-black text-zinc-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Personal Information</h2>
//                     <p className="text-xs text-zinc-500 mt-1">Update your basic profile details here.</p>
//                 </div>

//                 <PremiumInput label="Full Name" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" />
//                 <PremiumInput label="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" type="tel" />
//                 <PremiumInput label="Email Address" value={user?.email || ''} disabled type="email" className="bg-zinc-100 cursor-not-allowed text-zinc-400 opacity-80" />

//                 <button onClick={handleSave} disabled={saving}
//                     className="mt-4 w-full py-4 bg-zinc-900 text-white text-sm font-bold rounded-2xl hover:bg-zinc-800 transition-all active:scale-95 disabled:opacity-70">
//                     {saving ? <><i className="fa-solid fa-circle-notch fa-spin mr-2" /> Saving...</> : 'Save Changes'}
//                 </button>
//             </div>

//             {/* Password Form */}
//             <div className="bg-white p-8 rounded-[2rem] border border-zinc-100 shadow-sm flex flex-col gap-6">
//                 <div className="border-b border-zinc-100 pb-4 mb-2">
//                     <h2 className="text-lg font-black text-zinc-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Account Security</h2>
//                     <p className="text-xs text-zinc-500 mt-1">Ensure your account stays secure by updating your password.</p>
//                 </div>

//                 <PremiumInput label="Current Password" type="password" value={curPwd} onChange={e => setCurPwd(e.target.value)} placeholder="••••••••" />
//                 <PremiumInput label="New Password" type="password" value={newPwd} onChange={e => setNewPwd(e.target.value)} placeholder="Min. 6 characters" />
//                 <PremiumInput label="Confirm New Password" type="password" value={confPwd} onChange={e => setConfPwd(e.target.value)} placeholder="••••••••" />

//                 <button onClick={handleChangePwd} disabled={pwdSaving}
//                     className="mt-4 w-full py-4 bg-white text-zinc-900 border border-zinc-200 text-sm font-bold rounded-2xl hover:bg-zinc-50 transition-all active:scale-95 disabled:opacity-70">
//                     {pwdSaving ? <><i className="fa-solid fa-circle-notch fa-spin mr-2" /> Updating...</> : 'Update Password'}
//                 </button>
//             </div>
//         </div>
//     );
// };

// /* ─────────────────────────────────────────────────
//    ORDERS TAB
// ───────────────────────────────────────────────── */
// const OrdersTab = () => {
//     const [orders, setOrders] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');
//     const [selected, setSelected] = useState(null);
//     const [filter, setFilter] = useState('all');

//     useEffect(() => {
//         const fetchOrders = async () => {
//             try {
//                 const data = await getMyorders();
//                 if (data.success) setOrders(data.orders);
//                 else setError(data.error || 'Failed to load orders.');
//             } catch (err) { setError(err.response?.data?.error || 'Network error.'); }
//             finally { setLoading(false); }
//         };
//         fetchOrders();
//     }, []);

//     const STATUS_FILTERS = ['all', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Returned', 'Cancelled'];
//     const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter);

//     if (loading) return (
//         <div className="max-w-4xl mx-auto flex flex-col gap-4 animate-in fade-in duration-300">
//             {[1, 2, 3].map(i => <div key={i} className="h-32 rounded-[2rem] bg-zinc-100 animate-pulse" />)}
//         </div>
//     );

//     if (error) return (
//         <div className="max-w-4xl mx-auto p-6 rounded-2xl bg-rose-50 border border-rose-100 text-rose-700 font-bold flex items-center justify-center gap-3">
//             <i className="fa-solid fa-triangle-exclamation text-xl" /> {error}
//         </div>
//     );

//     return (
//         <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
//             {selected && <OrderModal order={selected} onClose={() => setSelected(null)} />}

//             {/* Filter Pills */}
//             <div className="flex items-center justify-center flex-wrap gap-2 mb-10">
//                 {STATUS_FILTERS.map(f => (
//                     <button key={f} onClick={() => setFilter(f)}
//                         className={`px-5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all border 
//                         ${filter === f ? 'bg-zinc-900 text-white border-zinc-900 shadow-md' : 'bg-white text-zinc-500 border-zinc-200 hover:bg-zinc-50 hover:text-zinc-900'}`}>
//                         {f === 'all' ? 'All Orders' : f}
//                     </button>
//                 ))}
//             </div>

//             {/* Orders List */}
//             {orders.length === 0 ? (
//                 <div className="text-center py-20 bg-white rounded-[2rem] border border-zinc-100 shadow-sm flex flex-col items-center gap-4">
//                     <i className="fa-solid fa-bag-shopping text-5xl text-zinc-200 mb-2" />
//                     <p className="text-xl font-black text-zinc-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>No orders placed yet</p>
//                     <Link to="/"><button className="mt-4 px-8 py-3.5 bg-zinc-900 text-white text-sm font-bold rounded-2xl hover:bg-zinc-800 transition-all active:scale-95">Start Shopping</button></Link>
//                 </div>
//             ) : filteredOrders.length === 0 ? (
//                 <div className="text-center py-16 text-zinc-400 text-sm font-bold uppercase tracking-widest bg-zinc-50 rounded-[2rem] border border-zinc-100 border-dashed">
//                     No {filter} orders found.
//                 </div>
//             ) : (
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                     {filteredOrders.map((order, i) => {
//                         const firstItem = order.items[0];
//                         const othersCount = order.items.length - 1;
//                         return (
//                             <button key={order._id || i} onClick={() => setSelected(order)}
//                                 className="w-full text-left bg-white p-6 rounded-[2rem] border border-zinc-100 shadow-sm hover:shadow-md hover:border-zinc-200 transition-all duration-300 group">
//                                 <div className="flex items-center justify-between mb-5">
//                                     <p className="text-xs text-zinc-400 font-mono tracking-widest">{order.orderId}</p>
//                                     <StatusBadge status={order.status} />
//                                 </div>
//                                 <div className="flex items-center gap-5 mb-5">
//                                     <div className="w-20 h-20 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center shrink-0 overflow-hidden">
//                                         <img src={firstItem?.image} alt={firstItem?.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
//                                     </div>
//                                     <div className="flex-1 min-w-0">
//                                         <p className="text-base font-black text-zinc-900 truncate" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
//                                             {firstItem?.name}
//                                         </p>
//                                         {othersCount > 0 && <p className="text-xs font-bold text-zinc-400 mt-1">+{othersCount} more items</p>}
//                                         <p className="text-xs font-bold text-zinc-400 mt-2 flex items-center gap-1.5">
//                                             <i className="fa-regular fa-calendar" /> {fmtDate(order.placedAt)}
//                                         </p>
//                                     </div>
//                                 </div>
//                                 <div className="flex items-center justify-between pt-4 border-t border-zinc-50">
//                                     <p className="text-lg font-black text-zinc-900">₹{fmt(order.pricing.total)}</p>
//                                     <div className="text-xs font-bold text-zinc-400 group-hover:text-zinc-900 transition-colors flex items-center gap-1">
//                                         View Details <i className="fa-solid fa-arrow-right ml-1 group-hover:translate-x-1 transition-transform" />
//                                     </div>
//                                 </div>
//                             </button>
//                         );
//                     })}
//                 </div>
//             )}
//         </div>
//     );
// };

// /* ─────────────────────────────────────────────────
//    MAIN ACCOUNT PAGE (Classic E-commerce Profile)
// ───────────────────────────────────────────────── */
// const Account = () => {
//     const navigate = useNavigate();
//     const [searchParams, setSearchParams] = useSearchParams();
//     const activeTab = searchParams.get('tab') || 'profile';
//     const { user, isUserLoading } = useContext(ShopContext);

//     useEffect(() => {
//         if (!isUserLoading && !user && !localStorage.getItem('auth-token')) navigate('/login');
//     }, [isUserLoading, user, navigate]);

//     const handleLogout = () => {
//         Swal.fire({
//             title: 'Sign Out?',
//             text: 'Are you sure you want to log out?',
//             icon: 'question',
//             showCancelButton: true,
//             confirmButtonText: 'Sign Out',
//             confirmButtonColor: '#18181b',
//             cancelButtonText: 'Cancel',
//             customClass: { popup: 'rounded-3xl p-6', title: 'font-extrabold text-zinc-900', confirmButton: 'rounded-xl', cancelButton: 'rounded-xl' }
//         }).then(({ isConfirmed }) => {
//             if (isConfirmed) {
//                 localStorage.removeItem('auth-token');
//                 navigate('/');
//                 window.location.reload();
//             }
//         });
//     };

//     if (isUserLoading) return (
//         <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
//             <i className="fa-solid fa-circle-notch fa-spin text-3xl text-zinc-300" />
//         </div>
//     );

//     if (!user) return null;
//     const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';

//     return (
//         <div className="min-h-screen bg-zinc-50 text-zinc-900 pb-20">

//             {/* ── Classic Hero Banner ── */}
//             <div className="bg-white border-b border-zinc-200 pt-24 pb-12 px-4 relative">
//                 <div className="max-w-4xl mx-auto flex flex-col items-center text-center animate-in fade-in slide-in-from-top-4 duration-500">

//                     <div className="relative mb-6">
//                         <div className="w-28 h-28 rounded-full bg-zinc-900 text-white flex items-center justify-center text-4xl font-black shadow-xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
//                             {initials}
//                         </div>
//                         <button onClick={handleLogout} className="absolute bottom-0 -right-2 w-10 h-10 bg-white border border-zinc-200 text-rose-500 hover:bg-rose-50 rounded-full flex items-center justify-center shadow-sm transition-all hover:scale-110 tooltip" title="Logout">
//                             <i className="fa-solid fa-power-off text-sm" />
//                         </button>
//                     </div>

//                     <h1 className="text-3xl font-black text-zinc-900 mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
//                         {user?.name}
//                     </h1>
//                     <p className="text-sm font-semibold text-zinc-500 bg-zinc-100 px-4 py-1.5 rounded-full inline-block">
//                         {user?.email}
//                     </p>
//                 </div>
//             </div>

//             {/* ── Centered Navigation Tabs ── */}
//             <div className="max-w-5xl mx-auto px-4 mt-10 mb-12 flex justify-center">
//                 <div className="inline-flex bg-white p-1.5 rounded-2xl border border-zinc-200 shadow-sm relative">
//                     <button onClick={() => setSearchParams({ tab: 'profile' })}
//                         className={`relative z-10 px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2
//                         ${activeTab === 'profile' ? 'text-zinc-900' : 'text-zinc-400 hover:text-zinc-600'}`}>
//                         <i className="fa-regular fa-user" /> Profile Settings
//                     </button>
//                     <button onClick={() => setSearchParams({ tab: 'orders' })}
//                         className={`relative z-10 px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2
//                         ${activeTab === 'orders' ? 'text-zinc-900' : 'text-zinc-400 hover:text-zinc-600'}`}>
//                         <i className="fa-solid fa-bag-shopping" /> Order History
//                     </button>

//                     {/* Sliding Background Indicator */}
//                     <div className="absolute top-1.5 bottom-1.5 w-1/2 bg-zinc-100 rounded-xl transition-transform duration-300 ease-out border border-zinc-200"
//                         style={{ transform: activeTab === 'profile' ? 'translateX(0%)' : 'translateX(100%)', width: 'calc(50% - 3px)' }}
//                     />
//                 </div>
//             </div>

//             {/* ── Content Area ── */}
//             <div className="px-4">
//                 {activeTab === 'profile' && <ProfileTab user={user} onUserUpdate={() => window.location.reload()} />}
//                 {activeTab === 'orders' && <OrdersTab />}
//             </div>

//             <style>{`
//                 @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@900&display=swap');
//                 .scrollbar-hide::-webkit-scrollbar { display: none; }
//                 .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
//             `}</style>
//         </div>
//     );
// };

// export default Account;







// import React, { useState, useEffect, useContext } from 'react';
// import { Link, useNavigate, useSearchParams } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';
// import Swal from 'sweetalert2';
// import { updateUserAccount, updateUserPassword } from '../apis/userApi';
// import { toast } from 'react-toastify';
// import { getMyorders } from '../apis/orderApi';

// const fmt = (n) => Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
// const fmtDate = (d) => {
//     const date = new Date(d);
//     return {
//         day: date.getDate(),
//         month: date.toLocaleString('default', { month: 'short' }),
//         year: date.getFullYear(),
//         full: date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
//     };
// };
// const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };

// /* ── Status helpers (Soft Colors matching Image 2) ── */
// const STATUS_STYLES = {
//     Pending: 'bg-zinc-100 text-zinc-600',
//     Processing: 'bg-sky-50 text-sky-700',
//     Shipped: 'bg-purple-50 text-purple-700',
//     Delivered: 'bg-emerald-50 text-emerald-700',
//     Cancelled: 'bg-rose-50 text-rose-600',
//     Returned: 'bg-orange-50 text-orange-700',
// };

// const STATUS_ICONS = {
//     Pending: 'fa-receipt',
//     Processing: 'fa-gear',
//     Shipped: 'fa-truck-fast',
//     Delivered: 'fa-box-open',
//     Cancelled: 'fa-ban',
//     Returned: 'fa-arrow-rotate-left',
// };

// const StatusBadge = ({ status }) => (
//     <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-zinc-100 ${STATUS_STYLES[status] ?? STATUS_STYLES.Pending}`}>
//         <i className={`fa-solid ${STATUS_ICONS[status] ?? 'fa-receipt'} text-[11px]`} />
//         {status}
//     </span>
// );

// /* ── Clean Input (Image 3 Style) ── */
// const CleanInput = ({ label, ...props }) => (
//     <div className="flex flex-col gap-1.5">
//         <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 ml-1">{label}</label>
//         <input
//             className="w-full px-5 py-3.5 rounded-xl border border-zinc-200 text-sm font-semibold text-zinc-800 outline-none
//             focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 transition-all placeholder-zinc-300 bg-white"
//             {...props}
//         />
//     </div>
// );

// /* ─────────────────────────────────────────────────
//    ORDER DETAIL MODAL (Matching Image 2 Invoice)
// ───────────────────────────────────────────────── */
// const OrderModal = ({ order, onClose }) => {
//     if (!order) return null;
//     const { orderId, items, shipping, payment, pricing, status, placedAt } = order;
//     const payLabel = payment.method === 'card' ? `Card ····${payment.last4}` : payment.method === 'upi' ? `UPI: ${payment.upiId}` : 'Cash on Delivery';
//     const pDate = fmtDate(placedAt);

//     return (
//         <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4" onClick={onClose}>
//             <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm animate-in fade-in" />
//             <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in slide-in-from-bottom-8 duration-300"
//                 onClick={e => e.stopPropagation()}>

//                 {/* Sticky Header */}
//                 <div className="px-8 py-5 border-b border-zinc-100 flex items-center justify-between shrink-0 bg-white sticky top-0 z-10">
//                     <div>
//                         <p className="font-extrabold text-zinc-900 text-xl tracking-tight">Order Details</p>
//                         <p className="text-xs text-zinc-400 font-mono mt-0.5">{orderId}</p>
//                     </div>
//                     <div className="flex items-center gap-4">
//                         <StatusBadge status={status} />
//                         <button onClick={onClose} className="w-9 h-9 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-500 flex items-center justify-center transition-colors">
//                             <i className="fa-solid fa-xmark" />
//                         </button>
//                     </div>
//                 </div>

//                 {/* Scrollable body */}
//                 <div className="overflow-y-auto flex-1 p-8 flex flex-col gap-8 scrollbar-hide">

//                     {/* Date & Delivery Stack */}
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
//                         <div className="flex items-center gap-4">
//                             <i className="fa-regular fa-calendar-check text-4xl text-sky-500" />
//                             <div>
//                                 <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-1">Placed On</p>
//                                 <p className="text-lg font-bold text-zinc-900">{pDate.day} {pDate.month} {pDate.year}</p>
//                             </div>
//                         </div>
//                         <div className="flex items-center gap-4">
//                             <i className="fa-solid fa-truck-fast text-4xl text-emerald-500" />
//                             <div>
//                                 <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-1">Estimated Delivery</p>
//                                 <p className="text-lg font-bold text-zinc-900">{fmtDate(addDays(placedAt, 3)).full} – {fmtDate(addDays(placedAt, 6)).full}</p>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Items List */}
//                     <div className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm">
//                         <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-5 flex items-center gap-2">
//                             <i className="fa-solid fa-bag-shopping" /> Items Ordered ({items.length})
//                         </p>
//                         <div className="flex flex-col gap-5 divide-y divide-zinc-100">
//                             {items.map((item, i) => (
//                                 <div key={i} className="flex items-center gap-4 pt-5 first:pt-0">
//                                     <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover border border-zinc-100 shrink-0" />
//                                     <div className="flex-1 min-w-0">
//                                         <p className="text-sm font-semibold text-zinc-800 truncate">{item.name}</p>
//                                         <p className="text-xs text-zinc-400 mt-1">Qty: {item.quantity} × ₹{fmt(item.price)}</p>
//                                     </div>
//                                     <p className="text-base font-black text-zinc-900 shrink-0 pr-3">₹{fmt(item.price * item.quantity)}</p>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>

//                     {/* Shipping & Payment Grid */}
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
//                             <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-3.5 flex items-center gap-2"><i className="fa-solid fa-location-dot" /> Delivery Address</p>
//                             <p className="text-sm font-bold text-zinc-800">{shipping.firstName} {shipping.lastName}</p>
//                             <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed font-medium">
//                                 {shipping.address1}{shipping.address2 ? ', ' + shipping.address2 : ''},<br />
//                                 {shipping.city}, {shipping.state} – {shipping.pin}
//                             </p>
//                             <p className="text-xs font-medium text-zinc-500 mt-3 flex items-center gap-1.5"><i className="fa-solid fa-phone" /> {shipping.phone}</p>
//                         </div>
//                         <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex flex-col justify-between">
//                             <div>
//                                 <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-3.5 flex items-center gap-2"><i className="fa-solid fa-credit-card" /> Payment Method</p>
//                                 <p className="text-sm font-bold text-zinc-700 bg-zinc-100 px-3 py-1.5 rounded-lg border border-zinc-200 inline-block">{payLabel}</p>
//                             </div>
//                             <div className="mt-4 flex items-center gap-2 text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-100">
//                                 <i className="fa-solid fa-check-double" /> Paid in Full
//                             </div>
//                         </div>
//                     </div>

//                     {/* Pricing Summary */}
//                     <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex flex-col gap-3 text-sm">
//                         <div className="flex justify-between text-zinc-500"><span>Subtotal</span><span className="text-zinc-800 font-semibold">₹{fmt(pricing.subtotal)}</span></div>
//                         {pricing.discountAmt > 0 && (
//                             <div className="flex justify-between text-emerald-600">
//                                 <span>Discount ({pricing.promoCode?.toUpperCase()})</span>
//                                 <span className="font-semibold">−₹{fmt(pricing.discountAmt)}</span>
//                             </div>
//                         )}
//                         <div className="flex justify-between text-zinc-500">
//                             <span>Shipping</span>
//                             <span className={pricing.shippingFee === 0 ? 'text-emerald-500 font-bold' : 'text-zinc-800 font-semibold'}>{pricing.shippingFee === 0 ? 'Free' : `₹${pricing.shippingFee}`}</span>
//                         </div>
//                         <div className="border-t border-zinc-200 border-dashed mt-1.5 pt-4 flex justify-between items-center text-lg font-black text-zinc-950">
//                             <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Total Amount</span>
//                             <span className="text-2xl tracking-tight">₹{fmt(pricing.total)}</span>
//                         </div>
//                     </div>

//                 </div>
//             </div>
//         </div>
//     );
// };

// /* ─────────────────────────────────────────────────
//    PROFILE TAB (Modern Clean Look)
// ───────────────────────────────────────────────── */
// const ProfileTab = ({ user, onUserUpdate }) => {
//     const [name, setName] = useState(user?.name || '');
//     const [phone, setPhone] = useState(user?.phone || '');
//     const [saving, setSaving] = useState(false);

//     const [curPwd, setCurPwd] = useState('');
//     const [newPwd, setNewPwd] = useState('');
//     const [confPwd, setConfPwd] = useState('');
//     const [pwdSaving, setPwdSaving] = useState(false);

//     const handleSave = async () => {
//         if (!name.trim()) { toast.error('Name cannot be empty.'); return; }
//         setSaving(true);
//         try {
//             const data = await updateUserAccount({ name, phone });
//             if (data.success) {
//                 onUserUpdate(data.user);
//                 toast.success('Profile details updated!');
//             } else {
//                 toast.error(data.error || 'Update failed.');
//             }
//         } catch (err) {
//             toast.error(err.response?.data?.error || 'Network error.');
//         } finally {
//             setSaving(false);
//         }
//     };

//     const handleChangePwd = async () => {
//         if (!curPwd || !newPwd || !confPwd) { toast.error('All fields are required.'); return; }
//         if (newPwd !== confPwd) { toast.error('Passwords do not match.'); return; }
//         if (newPwd.length < 6) { toast.error('Password min. 6 characters.'); return; }

//         setPwdSaving(true);
//         try {
//             const data = await updateUserPassword({ currentPassword: curPwd, newPassword: newPwd });
//             if (data.success) {
//                 toast.success('Password updated successfully!');
//                 setCurPwd(''); setNewPwd(''); setConfPwd('');
//             } else {
//                 toast.error(data.error || 'Failed to change password.');
//             }
//         } catch (err) {
//             toast.error(err.response?.data?.error || 'Network error.');
//         } finally {
//             setPwdSaving(false);
//         }
//     };

//     return (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">

//             {/* General Info Card */}
//             <div className="bg-white p-8 rounded-[1.5rem] border border-zinc-100 shadow-sm">
//                 <div className="flex items-center gap-3 mb-8 pb-4 border-b border-zinc-100">
//                     <div className="w-10 h-10 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 border border-zinc-100">
//                         <i className="fa-regular fa-id-card text-xl" />
//                     </div>
//                     <div>
//                         <h2 className="text-xl font-extrabold text-zinc-950">General Details</h2>
//                         <p className="text-xs font-medium text-zinc-500 mt-0.5">Manage your basic profile information.</p>
//                     </div>
//                 </div>

//                 <div className="flex flex-col gap-6">
//                     <CleanInput label="Full Name" value={name} onChange={e => setName(e.target.value)} placeholder="Jane Cooper" />
//                     <CleanInput label="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" type="tel" />
//                     <CleanInput label="Email address" value={user?.email || ''} disabled type="email" className="bg-zinc-50 cursor-not-allowed text-zinc-400 opacity-70 w-full px-5 py-3 rounded-xl border border-zinc-200 text-sm font-semibold outline-none" />

//                     <button onClick={handleSave} disabled={saving}
//                         className="mt-2 w-full py-4 bg-zinc-950 text-white text-sm font-bold rounded-xl hover:bg-zinc-800 transition-all active:scale-95 disabled:opacity-70 shadow-lg shadow-zinc-950/10">
//                         {saving ? <><i className="fa-solid fa-circle-notch fa-spin mr-2" /> Saving...</> : 'Save Changes'}
//                     </button>
//                 </div>
//             </div>

//             {/* Password Security Card */}
//             <div className="bg-white p-8 rounded-[1.5rem] border border-zinc-100 shadow-sm flex flex-col justify-between">
//                 <div>
//                     <div className="flex items-center gap-3 mb-8 pb-4 border-b border-zinc-100">
//                         <div className="w-10 h-10 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 border border-zinc-100">
//                             <i className="fa-solid fa-lock-open text-xl" />
//                         </div>
//                         <div>
//                             <h2 className="text-xl font-extrabold text-zinc-950">Update Password</h2>
//                             <p className="text-xs font-medium text-zinc-500 mt-0.5">Change your password to secure your account.</p>
//                         </div>
//                     </div>

//                     <div className="flex flex-col gap-6">
//                         <CleanInput label="Current Password" type="password" value={curPwd} onChange={e => setCurPwd(e.target.value)} placeholder="••••••••" />
//                         <CleanInput label="New Password" type="password" value={newPwd} onChange={e => setNewPwd(e.target.value)} placeholder="Min. 6 characters" />
//                         <CleanInput label="Confirm New Password" type="password" value={confPwd} onChange={e => setConfPwd(e.target.value)} placeholder="••••••••" />
//                     </div>
//                 </div>

//                 <button onClick={handleChangePwd} disabled={pwdSaving}
//                     className="mt-8 w-full py-4 bg-white text-zinc-900 border border-zinc-200 text-sm font-bold rounded-xl hover:bg-zinc-50 transition-all active:scale-95 disabled:opacity-70 shadow-inner">
//                     {pwdSaving ? <><i className="fa-solid fa-circle-notch fa-spin mr-2" /> Updating...</> : 'Change Password'}
//                 </button>
//             </div>
//         </div>
//     );
// };

// /* ─────────────────────────────────────────────────
//    ORDERS TAB (Modern Clean Card View)
// ───────────────────────────────────────────────── */
// const OrdersTab = () => {
//     const [orders, setOrders] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');
//     const [selected, setSelected] = useState(null);
//     const [filter, setFilter] = useState('all');

//     useEffect(() => {
//         const fetchOrders = async () => {
//             try {
//                 const data = await getMyorders();
//                 if (data.success) {
//                     setOrders(data.orders);
//                 } else {
//                     setError(data.error || 'Failed to load orders.');
//                 }
//             } catch (err) {
//                 setError(err.response?.data?.error || 'Network error. Please try again.');
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchOrders();
//     }, []);

//     const STATUS_FILTERS = ['all', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
//     const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter);

//     if (loading) return (
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-5xl mx-auto">
//             {[1, 2, 3, 4].map(i => <div key={i} className="h-40 rounded-3xl bg-white animate-pulse border border-zinc-100" />)}
//         </div>
//     );

//     if (error) return (
//         <div className="p-6 rounded-3xl bg-rose-50 border border-rose-100 text-rose-700 text-base font-bold flex items-center justify-center gap-3 max-w-5xl mx-auto">
//             <i className="fa-solid fa-triangle-exclamation text-2xl" /> {error}
//         </div>
//     );

//     return (
//         <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
//             {selected && <OrderModal order={selected} onClose={() => setSelected(null)} />}

//             {/* Modern Pill Filter */}
//             <div className="bg-white p-2 rounded-full border border-zinc-100 shadow-inner flex items-center justify-center gap-2 mb-10 overflow-x-auto scrollbar-hide whitespace-nowrap">
//                 {STATUS_FILTERS.map(f => (
//                     <button key={f} onClick={() => setFilter(f)}
//                         className={`px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all
//                         ${filter === f
//                                 ? 'bg-zinc-900 text-white shadow-md'
//                                 : 'text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100'}`}>
//                         {f === 'all' ? 'All Orders' : f}
//                     </button>
//                 ))}
//             </div>

//             {orders.length === 0 ? (
//                 <div className="text-center py-24 bg-white rounded-3xl border border-zinc-100 shadow-sm flex flex-col items-center gap-5">
//                     <i className="fa-solid fa-box-open text-5xl text-zinc-200" />
//                     <p className="text-lg font-bold text-zinc-950">You have no orders yet.</p>
//                     <Link to="/">
//                         <button className="mt-2 px-6 py-3 bg-zinc-950 text-white text-sm font-bold rounded-xl active:scale-95 shadow-md shadow-zinc-950/10">
//                             Start Shopping
//                         </button>
//                     </Link>
//                 </div>
//             ) : filteredOrders.length === 0 ? (
//                 <div className="text-center py-16 text-zinc-500 font-bold uppercase tracking-widest bg-zinc-50 rounded-2xl border border-zinc-100 border-dashed">
//                     No {filter} orders found.
//                 </div>
//             ) : (
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
//                     {filteredOrders.map(order => {
//                         const firstItem = order.items[0];
//                         const othersCount = order.items.length - 1;
//                         const oDate = fmtDate(order.placedAt);

//                         return (
//                             <button key={order._id} onClick={() => setSelected(order)}
//                                 className="w-full text-left bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm hover:shadow-xl hover:border-zinc-200 transition-all duration-300 group hover:-translate-y-1">
//                                 <div className="flex items-center justify-between mb-5">
//                                     <p className="text-xs text-zinc-400 font-mono tracking-wider">{order.orderId}</p>
//                                     <StatusBadge status={order.status} />
//                                 </div>
//                                 <div className="flex items-center gap-5 mb-5">
//                                     <div className="w-20 h-20 shrink-0 bg-zinc-50 flex items-center justify-center p-3 border border-zinc-100 rounded-xl overflow-hidden shadow-inner">
//                                         <img src={firstItem?.image} alt={firstItem?.name} className="w-full h-full object-cover rounded-lg group-hover:scale-110 transition-transform duration-500" />
//                                     </div>
//                                     <div className="flex-1 min-w-0 pr-2">
//                                         <p className="text-sm font-bold text-zinc-900 truncate group-hover:text-sky-600 transition-colors">
//                                             {firstItem?.name}
//                                         </p>
//                                         {othersCount > 0 && <p className="text-xs font-bold text-zinc-400 mt-1">+{othersCount} more item{othersCount > 1 ? 's' : ''}</p>}
//                                         <p className="text-xs font-bold text-zinc-400 mt-2 flex items-center gap-2">
//                                             <i className="fa-regular fa-calendar-check" /> {oDate.day} {oDate.month} {oDate.year}
//                                         </p>
//                                     </div>
//                                 </div>
//                                 <div className="flex items-center justify-between pt-4 border-t border-zinc-50 mt-1">
//                                     <p className="text-xl font-extrabold text-zinc-950 tracking-tight">₹{fmt(order.pricing.total)}</p>
//                                     <i className="fa-solid fa-chevron-right text-zinc-300 text-xs group-hover:text-zinc-950 group-hover:translate-x-1 transition-all" />
//                                 </div>
//                             </button>
//                         );
//                     })}
//                 </div>
//             )}
//         </div>
//     );
// };

// /* ─────────────────────────────────────────────────
//    MAIN ACCOUNT PAGE (SaaS Sidebar Design)
// ───────────────────────────────────────────────── */
// const TABS = [
//     { id: 'profile', label: 'My profile', icon: 'fa-regular fa-user-gear', bg: 'bg-[#fef3c7]', text: 'text-amber-900' },
//     { id: 'orders', label: 'Billing & Orders', icon: 'fa-regular fa-receipt', bg: 'bg-[#dbeafe]', text: 'text-blue-900' },
// ];

// const Account = () => {
//     const navigate = useNavigate();
//     const [searchParams, setSearchParams] = useSearchParams();
//     const activeTab = searchParams.get('tab') || 'profile';
//     const { user, isUserLoading } = useContext(ShopContext);

//     useEffect(() => {
//         if (!isUserLoading && !user && !localStorage.getItem('auth-token')) {
//             navigate('/login');
//         }
//     }, [isUserLoading, user, navigate]);

//     const handleLogout = () => {
//         Swal.fire({
//             title: 'Sign Out?',
//             text: 'You will need to sign in again to access your account.',
//             icon: 'question',
//             showCancelButton: true,
//             confirmButtonText: 'Sign Out',
//             confirmButtonColor: '#ef4444', // Red-500
//             cancelButtonText: 'Cancel',
//             customClass: { popup: 'rounded-2xl p-6', title: 'font-extrabold text-zinc-950', confirmButton: 'rounded-xl', cancelButton: 'rounded-xl' }
//         }).then(({ isConfirmed }) => {
//             if (isConfirmed) {
//                 localStorage.removeItem('auth-token');
//                 navigate('/');
//                 window.location.reload();
//             }
//         });
//     };

//     if (isUserLoading) return (
//         <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
//             <i className="fa-solid fa-circle-notch fa-spin text-3xl text-zinc-900" />
//         </div>
//     );

//     if (!user) return null;

//     const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';

//     return (
//         <div className="min-h-screen bg-zinc-50 text-zinc-900 pt-20 pb-16">
//             <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-10">

//                 {/* ── Left Sidebar (VIP Card & Nav) ── */}
//                 <aside className="w-full md:w-72 shrink-0 md:sticky md:top-28 self-start flex flex-col gap-8 animate-in fade-in slide-in-from-left-2 duration-300">

//                     {/* VIP Card (Matching Image 3 Avatar Style) */}
//                     <div className="bg-zinc-950 p-7 rounded-[2rem] text-white text-center relative overflow-hidden shadow-xl shadow-zinc-950/10">
//                         <div className="w-20 h-20 rounded-full bg-white/5 border-[3px] border-amber-300 mx-auto flex items-center justify-center text-4xl font-black mb-5 text-amber-300 shadow-lg shadow-amber-300/10"
//                             style={{ backgroundImage: 'linear-gradient(135deg, rgba(254, 215, 170, 0.4), rgba(254, 235, 201, 0.6))' }}>
//                             {initials}
//                         </div>
//                         <p className="text-xl font-extrabold leading-tight">{user?.name}</p>
//                         <p className="text-xs text-zinc-400 mt-1 mb-4 font-medium truncate">{user?.email}</p>
//                         <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-wider text-amber-300 shadow-inner">
//                             <i className="fa-solid fa-crown animate-pulse" /> PREMIUM MEMBER
//                         </div>
//                     </div>

//                     {/* Navigation Links */}
//                     <nav className="bg-white p-3 rounded-2xl shadow-sm border border-zinc-100 flex flex-col gap-1">
//                         {TABS.map(tab => (
//                             <button key={tab.id} onClick={() => setSearchParams({ tab: tab.id })}
//                                 className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200
//                                 ${activeTab === tab.id
//                                         ? `${tab.bg} ${tab.text} shadow-md border border-zinc-100`
//                                         : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50'}`}>
//                                 <i className={`${tab.icon} text-base w-5 text-center ${activeTab === tab.id ? `${tab.text}` : 'text-zinc-300'}`} />
//                                 {tab.label}
//                             </button>
//                         ))}
//                         <div className="h-px bg-zinc-100 my-2" />
//                         <button onClick={handleLogout} className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-bold text-rose-600 hover:bg-rose-50 transition-all">
//                             <i className="fa-solid fa-power-off text-base w-5 text-center" />
//                             Sign Out
//                         </button>
//                     </nav>
//                 </aside>

//                 {/* ── Main Content Area ── */}
//                 <main className="flex-1 min-w-0">
//                     <div className="p-1 animate-in fade-in slide-in-from-right-2 duration-500">
//                         {activeTab === 'profile' && <ProfileTab user={user} onUserUpdate={() => window.location.reload()} />}
//                         {activeTab === 'orders' && <OrdersTab />}
//                     </div>
//                 </main>

//             </div>

//             {/* Custom Serifs and Scrollbar Styles */}
//             <style>{`
//                 .scrollbar-hide::-webkit-scrollbar { display: none; }
//                 .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
//             `}</style>
//         </div>
//     );
// };

// export default Account;





















import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import { updateUserAccount, updateUserPassword } from '../apis/userApi';
import { toast } from 'react-toastify';
import { getMyorders } from '../apis/orderApi';
import { useAuth } from '../context/AuthContext';

/* ── Helpers ── */
const fmt = (n) => Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };

/* ── Status config ── */
const STATUS_CONFIG = {
    Pending: { bg: '#eef2ff', color: '#3851d1', icon: 'fa-receipt' },
    Processing: { bg: '#e0f7fa', color: '#00796b', icon: 'fa-circle-check' },
    Shipped: { bg: '#fff8e1', color: '#f57c00', icon: 'fa-truck-fast' },
    Delivered: { bg: '#e8f5e9', color: '#27ae60', icon: 'fa-box-open' },
    Cancelled: { bg: '#fce8e8', color: '#c0392b', icon: 'fa-ban' },
    Returned: { bg: '#f3e5f5', color: '#7b1fa2', icon: 'fa-arrow-rotate-left' },
};

const StatusBadge = ({ status }) => {
    const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.Pending;
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            background: cfg.bg, color: cfg.color,
            padding: '4px 11px', borderRadius: 100,
            fontSize: 11, fontWeight: 600, letterSpacing: '0.03em',
        }}>
            <i className={`fa-solid ${cfg.icon}`} style={{ fontSize: 10 }} />
            {status}
        </span>
    );
};

/* ── Shared input ── */
const Field = ({ label, hint, children }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#9aa5c4' }}>{label}</label>
        {children}
        {hint && <p style={{ fontSize: 11, color: '#9aa5c4' }}>{hint}</p>}
    </div>
);

const Input = ({ style = {}, ...props }) => (
    <input style={{
        width: '100%', padding: '10px 14px',
        border: '1px solid #e2e8f8', borderRadius: 10,
        fontSize: 13, color: '#1a1f36', outline: 'none',
        background: '#fff', fontFamily: 'inherit',
        transition: 'border-color .15s',
        ...style
    }}
        onFocus={e => e.target.style.borderColor = '#4f6ef7'}
        onBlur={e => e.target.style.borderColor = '#e2e8f8'}
        {...props}
    />
);

/* ── Mini bar chart (decorative) ── */
const MiniBar = ({ bars, activeColor }) => (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3 }}>
        {bars.map((h, i) => (
            <div key={i} style={{
                width: 6, height: h, borderRadius: 3,
                background: i === bars.length - 1 ? activeColor : activeColor + '33',
            }} />
        ))}
    </div>
);

/* ── Stat card ── */
const StatCard = ({ num, label, pct, positive = true, color, bars }) => (
    <div style={{
        background: '#fff', borderRadius: 16, padding: '16px 18px',
        border: '0.5px solid #e2e8f8', position: 'relative', overflow: 'hidden',
        display: 'flex', flexDirection: 'column', gap: 4,
    }}>
        <div style={{ fontSize: 28, fontWeight: 600, color, lineHeight: 1 }}>{num}</div>
        <div style={{ fontSize: 12, color: '#9aa5c4' }}>{label}</div>
        <div style={{ fontSize: 11, color: positive ? '#27ae60' : '#ef5350', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 3, marginTop: 2 }}>
            <i className={`fa-solid ${positive ? 'fa-arrow-trend-up' : 'fa-arrow-trend-down'}`} style={{ fontSize: 10 }} />
            {pct}
        </div>
        <div style={{ position: 'absolute', bottom: 12, right: 14 }}>
            <MiniBar bars={bars} activeColor={color} />
        </div>
    </div>
);

/* ─────────────────────────────────────────────────
   ORDER DETAIL MODAL
───────────────────────────────────────────────── */
const OrderModal = ({ order, onClose }) => {
    if (!order) return null;
    const { orderId, items, shipping, payment, pricing, status, placedAt } = order;
    const payLabel = payment.method === 'card' ? `Card ····${payment.last4}` : payment.method === 'upi' ? `UPI: ${payment.upiId}` : 'Cash on Delivery';

    return (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }} onClick={onClose}>
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(15,20,60,0.45)', backdropFilter: 'blur(4px)' }} />
            <div style={{
                position: 'relative', width: '100%', maxWidth: 480, background: '#fff',
                borderRadius: 20, overflow: 'hidden', maxHeight: '90vh', display: 'flex', flexDirection: 'column',
                boxShadow: '0 24px 60px rgba(79,110,247,0.15)',
            }} onClick={e => e.stopPropagation()}>
                <div style={{ padding: '18px 22px', borderBottom: '1px solid #f0f4ff', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                        <p style={{ fontWeight: 700, fontSize: 15, color: '#1a1f36' }}>Order Details</p>
                        <p style={{ fontSize: 11, color: '#9aa5c4', fontFamily: 'monospace', marginTop: 2 }}>{orderId}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <StatusBadge status={status} />
                        <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 10, background: '#f0f4ff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <i className="fa-solid fa-xmark" style={{ color: '#4f6ef7', fontSize: 13 }} />
                        </button>
                    </div>
                </div>
                <div style={{ overflowY: 'auto', flex: 1, padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div style={{ padding: '12px 16px', borderRadius: 14, background: 'linear-gradient(135deg, #4f6ef7, #7c6ef7)', display: 'flex', alignItems: 'center', gap: 12 }}>
                        <i className="fa-solid fa-truck-fast" style={{ color: '#fff', fontSize: 18 }} />
                        <div>
                            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.07em' }}>Estimated Delivery</p>
                            <p style={{ color: '#fff', fontSize: 13, fontWeight: 700, marginTop: 2 }}>
                                {fmtDate(addDays(placedAt, 3))} – {fmtDate(addDays(placedAt, 6))}
                            </p>
                        </div>
                    </div>
                    <div style={{ borderRadius: 14, border: '1px solid #f0f4ff', overflow: 'hidden' }}>
                        <p style={{ padding: '10px 16px', background: '#f8faff', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#9aa5c4', borderBottom: '1px solid #f0f4ff' }}>Items</p>
                        {items.map((item, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderTop: i > 0 ? '1px solid #f0f4ff' : 'none' }}>
                                <img src={item.image} alt={item.name} style={{ width: 44, height: 44, borderRadius: 10, objectFit: 'cover', background: '#f0f4ff', flexShrink: 0 }} />
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <p style={{ fontSize: 13, fontWeight: 600, color: '#1a1f36', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</p>
                                    <p style={{ fontSize: 11, color: '#9aa5c4', marginTop: 2 }}>Qty: {item.quantity}</p>
                                </div>
                                <p style={{ fontSize: 13, fontWeight: 700, color: '#1a1f36', flexShrink: 0 }}>₹{fmt(item.price * item.quantity)}</p>
                            </div>
                        ))}
                    </div>
                    <div style={{ borderRadius: 14, border: '1px solid #f0f4ff', padding: '14px 16px' }}>
                        <p style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#9aa5c4', marginBottom: 8 }}>Deliver To</p>
                        <p style={{ fontSize: 13, fontWeight: 600, color: '#1a1f36' }}>{shipping.firstName} {shipping.lastName}</p>
                        <p style={{ fontSize: 12, color: '#9aa5c4', marginTop: 4, lineHeight: 1.6 }}>
                            {shipping.address1}{shipping.address2 ? ', ' + shipping.address2 : ''}, {shipping.city}, {shipping.state} – {shipping.pin}
                        </p>
                        <p style={{ fontSize: 12, color: '#9aa5c4' }}>{shipping.phone}</p>
                    </div>
                    <div style={{ borderRadius: 14, border: '1px solid #f0f4ff', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {[
                            { label: 'Subtotal', val: `₹${fmt(pricing.subtotal)}`, color: '#9aa5c4' },
                            ...(pricing.discountAmt > 0 ? [{ label: `Promo (${pricing.promoCode?.toUpperCase()}) – ${Math.round(pricing.discount * 100)}% off`, val: `−₹${fmt(pricing.discountAmt)}`, color: '#27ae60' }] : []),
                            { label: 'Shipping', val: pricing.shippingFee === 0 ? 'Free' : `₹${pricing.shippingFee}`, color: pricing.shippingFee === 0 ? '#27ae60' : '#9aa5c4' },
                        ].map(({ label, val, color }) => (
                            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color }}>
                                <span>{label}</span><span>{val}</span>
                            </div>
                        ))}
                        <div style={{ borderTop: '1px solid #f0f4ff', paddingTop: 10, display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 700, color: '#1a1f36' }}>
                            <span>Total</span><span>₹{fmt(pricing.total)}</span>
                        </div>
                    </div>
                    <div style={{ borderRadius: 14, border: '1px solid #f0f4ff', padding: '14px 16px' }}>
                        <p style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#9aa5c4', marginBottom: 6 }}>Payment</p>
                        <p style={{ fontSize: 13, fontWeight: 600, color: '#1a1f36' }}>{payLabel}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* ─────────────────────────────────────────────────
   PROFILE TAB
───────────────────────────────────────────────── */
const ProfileTab = ({ user, onUserUpdate }) => {
    const [name, setName] = useState(user?.name || '');
    const [phone, setPhone] = useState(user?.phone || '');
    const [saving, setSaving] = useState(false);
    const [inlineToast, setInlineToast] = useState({ msg: '', type: '' });

    const [curPwd, setCurPwd] = useState('');
    const [newPwd, setNewPwd] = useState('');
    const [confPwd, setConfPwd] = useState('');
    const [pwdSaving, setPwdSaving] = useState(false);
    const [showPwd, setShowPwd] = useState(false);
    const [pwdToast, setPwdToast] = useState({ msg: '', type: '' });

    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [isChangingPwd, setIsChangingPwd] = useState(false);

    const flash = (msg, type = 'success', setter = setInlineToast) => {
        setter({ msg, type });
        setTimeout(() => setter({ msg: '', type: '' }), 3500);
    };

    const handleSave = async () => {
        if (!name.trim()) { flash('Name cannot be empty.', 'error'); return; }
        setSaving(true);
        try {
            const data = await updateUserAccount({ name, phone });
            if (data.success) { onUserUpdate(data.user); flash('Profile updated!'); setIsEditingProfile(false); }
            else flash(data.error || 'Update failed.', 'error');
        } catch { flash('Network error.', 'error'); }
        setSaving(false);
    };

    const handleChangePwd = async () => {
        if (!curPwd || !newPwd || !confPwd) { flash('All fields are required.', 'error', setPwdToast); return; }
        if (newPwd !== confPwd) { flash('Passwords do not match.', 'error', setPwdToast); return; }
        if (newPwd.length < 6) { flash('Min. 6 characters.', 'error', setPwdToast); return; }
        setPwdSaving(true);
        try {
            const data = await updateUserPassword({ currentPassword: curPwd, newPassword: newPwd });
            if (data.success) {
                flash('Password changed!', 'success', setPwdToast);
                setCurPwd(''); setNewPwd(''); setConfPwd('');
                setTimeout(() => setIsChangingPwd(false), 2000);
            } else flash(data.error || 'Failed.', 'error', setPwdToast);
        } catch { flash('Network error.', 'error', setPwdToast); }
        setPwdSaving(false);
    };

    const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';

    const card = { background: '#fff', borderRadius: 16, border: '0.5px solid #e2e8f8', overflow: 'hidden' };
    const cardHeader = { padding: '14px 20px', borderBottom: '1px solid #f0f4ff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8faff' };
    const cardBody = { padding: '20px' };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 720 }}>

            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                <StatCard num={user?.orderCount ?? '—'} label="All Orders" pct="35.67%" color="#4f6ef7" bars={[14, 20, 10, 26]} />
                <StatCard num={user?.wishlist ?? '—'} label="Wishlist" pct="25%" color="#7c6ef7" bars={[12, 22, 16, 28]} />
                <StatCard num={user?.promoUsed ?? '—'} label="Promos Used" pct="35.67%" positive={false} color="#ef5350" bars={[20, 14, 24, 16]} />
            </div>

            {/* Personal details */}
            <div style={card}>
                <div style={cardHeader}>
                    <h3 style={{ fontSize: 14, fontWeight: 600, color: '#1a1f36' }}>Personal details</h3>
                    {!isEditingProfile && (
                        <button onClick={() => setIsEditingProfile(true)} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#4f6ef7', background: '#eef2ff', border: 'none', borderRadius: 8, padding: '5px 12px', cursor: 'pointer', fontWeight: 500 }}>
                            <i className="fa-solid fa-pen-to-square" style={{ fontSize: 11 }} /> Edit
                        </button>
                    )}
                </div>
                <div style={cardBody}>
                    {inlineToast.msg && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 10, marginBottom: 16, fontSize: 13, fontWeight: 500, background: inlineToast.type === 'error' ? '#fce8e8' : '#e8f5e9', color: inlineToast.type === 'error' ? '#c0392b' : '#27ae60', border: `1px solid ${inlineToast.type === 'error' ? '#f7c1c1' : '#a5d6a7'}` }}>
                            <i className={`fa-solid ${inlineToast.type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check'}`} /> {inlineToast.msg}
                        </div>
                    )}
                    {isEditingProfile ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                                <Field label="Full Name"><Input value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" /></Field>
                                <Field label="Phone Number"><Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" type="tel" /></Field>
                            </div>
                            <Field label="Email Address" hint="Email cannot be changed.">
                                <Input value={user?.email || ''} disabled style={{ background: '#f8faff', cursor: 'not-allowed', color: '#9aa5c4' }} />
                            </Field>
                            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 4 }}>
                                <button onClick={() => setIsEditingProfile(false)} disabled={saving} style={{ padding: '9px 20px', border: '1px solid #e2e8f8', borderRadius: 10, background: '#fff', color: '#9aa5c4', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>Cancel</button>
                                <button onClick={handleSave} disabled={saving} style={{ padding: '9px 24px', background: '#4f6ef7', color: '#fff', border: 'none', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer', opacity: saving ? 0.6 : 1, display: 'flex', alignItems: 'center', gap: 6 }}>
                                    {saving ? <><i className="fa-solid fa-circle-notch fa-spin" /> Saving…</> : 'Save changes'}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                            {[
                                { label: 'Full Name', val: user?.name },
                                { label: 'Email Address', val: user?.email },
                                { label: 'Phone Number', val: user?.phone },
                            ].map(({ label, val }) => (
                                <div key={label}>
                                    <p style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#9aa5c4', marginBottom: 4 }}>{label}</p>
                                    <p style={{ fontSize: 13, fontWeight: 500, color: '#1a1f36' }}>{val || '—'}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Security */}
            <div style={card}>
                {!isChangingPwd ? (
                    <div style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                        <div>
                            <h3 style={{ fontSize: 14, fontWeight: 600, color: '#1a1f36' }}>Account security</h3>
                            <p style={{ fontSize: 12, color: '#9aa5c4', marginTop: 3 }}>Update your password to keep your account safe.</p>
                        </div>
                        <button onClick={() => setIsChangingPwd(true)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', background: '#f8faff', border: '1px solid #e2e8f8', borderRadius: 10, color: '#4f6ef7', fontSize: 12, fontWeight: 600, cursor: 'pointer', flexShrink: 0 }}>
                            <i className="fa-solid fa-lock" style={{ fontSize: 11 }} /> Change password
                        </button>
                    </div>
                ) : (
                    <>
                        <div style={cardHeader}>
                            <h3 style={{ fontSize: 14, fontWeight: 600, color: '#1a1f36' }}>Update password</h3>
                            <button onClick={() => setIsChangingPwd(false)} style={{ fontSize: 12, fontWeight: 500, color: '#9aa5c4', background: 'none', border: 'none', cursor: 'pointer' }}>Cancel</button>
                        </div>
                        <div style={{ ...cardBody, display: 'flex', flexDirection: 'column', gap: 14 }}>
                            {pwdToast.msg && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 10, fontSize: 13, fontWeight: 500, background: pwdToast.type === 'error' ? '#fce8e8' : '#e8f5e9', color: pwdToast.type === 'error' ? '#c0392b' : '#27ae60', border: `1px solid ${pwdToast.type === 'error' ? '#f7c1c1' : '#a5d6a7'}` }}>
                                    <i className={`fa-solid ${pwdToast.type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check'}`} /> {pwdToast.msg}
                                </div>
                            )}
                            {[
                                { label: 'Current Password', val: curPwd, setter: setCurPwd, ph: '••••••••' },
                                { label: 'New Password', val: newPwd, setter: setNewPwd, ph: 'Min. 6 characters' },
                                { label: 'Confirm Password', val: confPwd, setter: setConfPwd, ph: 'Repeat new password' },
                            ].map(({ label, val, setter, ph }) => (
                                <Field key={label} label={label}>
                                    <Input type={showPwd ? 'text' : 'password'} value={val} onChange={e => setter(e.target.value)} placeholder={ph} />
                                </Field>
                            ))}
                            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', userSelect: 'none' }}>
                                <input type="checkbox" checked={showPwd} onChange={e => setShowPwd(e.target.checked)} style={{ accentColor: '#4f6ef7', width: 14, height: 14 }} />
                                <span style={{ fontSize: 12, color: '#9aa5c4', fontWeight: 500 }}>Show passwords</span>
                            </label>
                            <button onClick={handleChangePwd} disabled={pwdSaving} style={{ padding: '11px', background: '#4f6ef7', color: '#fff', border: 'none', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer', opacity: pwdSaving ? 0.6 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 4 }}>
                                {pwdSaving ? <><i className="fa-solid fa-circle-notch fa-spin" /> Updating…</> : 'Update password'}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

/* ─────────────────────────────────────────────────
   ADDRESSES TAB
───────────────────────────────────────────────── */
const AddressesTab = ({ user }) => {
    const [addresses, setAddresses] = useState(user?.addresses || []);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ label: 'Home', firstName: '', lastName: '', address1: '', address2: '', city: '', state: '', pin: '', phone: '' });

    const resetForm = () => setForm({ label: 'Home', firstName: '', lastName: '', address1: '', address2: '', city: '', state: '', pin: '', phone: '' });

    const handleSave = () => {
        if (editing !== null) {
            setAddresses(prev => prev.map((a, i) => i === editing ? form : a));
            setEditing(null);
        } else {
            setAddresses(prev => [...prev, { ...form, isDefault: prev.length === 0 }]);
        }
        resetForm(); setShowForm(false);
    };

    const handleDelete = (idx) => setAddresses(prev => prev.filter((_, i) => i !== idx));
    const handleSetDefault = (idx) => setAddresses(prev => prev.map((a, i) => ({ ...a, isDefault: i === idx })));
    const openEdit = (idx) => { setForm(addresses[idx]); setEditing(idx); setShowForm(true); };

    const LABEL_COLORS = { Home: { bg: '#e8f5e9', color: '#2e7d32' }, Work: { bg: '#fff8e1', color: '#f57c00' }, Other: { bg: '#f3e5f5', color: '#7b1fa2' } };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 720 }}>
            {addresses.map((addr, idx) => {
                const lc = LABEL_COLORS[addr.label] || LABEL_COLORS.Other;
                return (
                    <div key={idx} style={{ background: '#fff', borderRadius: 14, border: `1px solid ${addr.isDefault ? '#4f6ef7' : '#e2e8f8'}`, padding: '16px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                                <span style={{ fontSize: 11, fontWeight: 600, background: lc.bg, color: lc.color, padding: '3px 10px', borderRadius: 100 }}>{addr.label}</span>
                                {addr.isDefault && <span style={{ fontSize: 11, fontWeight: 600, background: '#eef2ff', color: '#3851d1', padding: '3px 10px', borderRadius: 100 }}>Default</span>}
                            </div>
                            <p style={{ fontSize: 13, fontWeight: 600, color: '#1a1f36' }}>{addr.firstName} {addr.lastName}</p>
                            <p style={{ fontSize: 12, color: '#9aa5c4', marginTop: 4, lineHeight: 1.7 }}>
                                {addr.address1}{addr.address2 ? ', ' + addr.address2 : ''}, {addr.city}, {addr.state} – {addr.pin}
                            </p>
                            <p style={{ fontSize: 12, color: '#9aa5c4' }}>{addr.phone}</p>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
                            <button onClick={() => openEdit(idx)} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#4f6ef7', background: '#eef2ff', border: 'none', borderRadius: 8, padding: '5px 12px', cursor: 'pointer', fontWeight: 500 }}>
                                <i className="fa-solid fa-pen-to-square" style={{ fontSize: 11 }} /> Edit
                            </button>
                            {!addr.isDefault && (
                                <button onClick={() => handleSetDefault(idx)} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#27ae60', background: '#e8f5e9', border: 'none', borderRadius: 8, padding: '5px 12px', cursor: 'pointer', fontWeight: 500 }}>
                                    <i className="fa-solid fa-map-pin" style={{ fontSize: 11 }} /> Set default
                                </button>
                            )}
                            <button onClick={() => handleDelete(idx)} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#c0392b', background: '#fce8e8', border: 'none', borderRadius: 8, padding: '5px 12px', cursor: 'pointer', fontWeight: 500 }}>
                                <i className="fa-solid fa-trash" style={{ fontSize: 11 }} /> Remove
                            </button>
                        </div>
                    </div>
                );
            })}

            {showForm ? (
                <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e2e8f8', overflow: 'hidden' }}>
                    <div style={{ padding: '14px 18px', borderBottom: '1px solid #f0f4ff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8faff' }}>
                        <h3 style={{ fontSize: 14, fontWeight: 600, color: '#1a1f36' }}>{editing !== null ? 'Edit address' : 'Add new address'}</h3>
                        <button onClick={() => { setShowForm(false); setEditing(null); resetForm(); }} style={{ fontSize: 12, fontWeight: 500, color: '#9aa5c4', background: 'none', border: 'none', cursor: 'pointer' }}>Cancel</button>
                    </div>
                    <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <Field label="Address Type">
                            <select value={form.label} onChange={e => setForm(f => ({ ...f, label: e.target.value }))} style={{ width: '100%', padding: '10px 14px', border: '1px solid #e2e8f8', borderRadius: 10, fontSize: 13, color: '#1a1f36', background: '#fff', fontFamily: 'inherit' }}>
                                <option>Home</option><option>Work</option><option>Other</option>
                            </select>
                        </Field>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                            <Field label="First Name"><Input value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} placeholder="First name" /></Field>
                            <Field label="Last Name"><Input value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} placeholder="Last name" /></Field>
                        </div>
                        <Field label="Address Line 1"><Input value={form.address1} onChange={e => setForm(f => ({ ...f, address1: e.target.value }))} placeholder="House/flat no, street name" /></Field>
                        <Field label="Address Line 2 (optional)"><Input value={form.address2} onChange={e => setForm(f => ({ ...f, address2: e.target.value }))} placeholder="Landmark, area" /></Field>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                            <Field label="City"><Input value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} placeholder="City" /></Field>
                            <Field label="State"><Input value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value }))} placeholder="State" /></Field>
                            <Field label="PIN Code"><Input value={form.pin} onChange={e => setForm(f => ({ ...f, pin: e.target.value }))} placeholder="000000" /></Field>
                        </div>
                        <Field label="Phone"><Input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+91 98765 43210" type="tel" /></Field>
                        <button onClick={handleSave} style={{ padding: '11px', background: '#4f6ef7', color: '#fff', border: 'none', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer', marginTop: 4 }}>
                            {editing !== null ? 'Update address' : 'Save address'}
                        </button>
                    </div>
                </div>
            ) : (
                <button onClick={() => { resetForm(); setShowForm(true); }} style={{ width: '100%', padding: '14px', border: '1.5px dashed #c8d4f8', borderRadius: 14, background: 'transparent', color: '#4f6ef7', fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <i className="fa-solid fa-plus" style={{ fontSize: 12 }} /> Add new address
                </button>
            )}
        </div>
    );
};

/* ─────────────────────────────────────────────────
   ORDERS TAB
───────────────────────────────────────────────── */
const OrdersTab = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selected, setSelected] = useState(null);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await getMyorders();
                if (data.success) setOrders(data.orders);
                else { const msg = data.error || 'Failed to load orders.'; setError(msg); toast.error(msg); }
            } catch (err) {
                const msg = err.response?.data?.error || 'Network error.';
                setError(msg); toast.error(msg);
            } finally { setLoading(false); }
        };
        fetchOrders();
    }, []);

    const STATUS_FILTERS = ['all', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

    if (loading) return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[1, 2, 3].map(i => <div key={i} style={{ height: 84, borderRadius: 14, background: '#f0f4ff', animation: 'pulse 1.5s infinite' }} />)}
        </div>
    );

    if (error) return (
        <div style={{ padding: '14px 18px', borderRadius: 14, background: '#fce8e8', border: '1px solid #f7c1c1', color: '#c0392b', fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 10 }}>
            <i className="fa-solid fa-triangle-exclamation" /> {error}
        </div>
    );

    return (
        <>
            {selected && <OrderModal order={selected} onClose={() => setSelected(null)} />}

            {orders.length > 0 && (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
                    {STATUS_FILTERS.map(f => (
                        <button key={f} onClick={() => setFilter(f)} style={{
                            padding: '6px 16px', borderRadius: 100, fontSize: 11, fontWeight: 600,
                            textTransform: 'capitalize', letterSpacing: '0.03em', cursor: 'pointer', border: 'none',
                            background: filter === f ? '#4f6ef7' : '#f0f4ff',
                            color: filter === f ? '#fff' : '#9aa5c4',
                            transition: 'all .15s',
                        }}>{f === 'all' ? 'All' : f}</button>
                    ))}
                </div>
            )}

            {orders.length === 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '60px 0', gap: 16 }}>
                    <div style={{ width: 72, height: 72, borderRadius: 20, background: '#f0f4ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <i className="fa-solid fa-bag-shopping" style={{ fontSize: 28, color: '#c8d4f8' }} />
                    </div>
                    <p style={{ fontSize: 18, fontWeight: 700, color: '#1a1f36' }}>No orders yet</p>
                    <p style={{ fontSize: 13, color: '#9aa5c4', maxWidth: 280 }}>When you place your first order it will show up here.</p>
                    <Link to="/">
                        <button style={{ marginTop: 8, padding: '10px 24px', background: '#4f6ef7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                            Start Shopping
                        </button>
                    </Link>
                </div>
            )}

            {orders.length > 0 && filtered.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px 0', color: '#9aa5c4', fontSize: 13 }}>No {filter} orders found.</div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {filtered.map(order => {
                    const first = order.items[0];
                    const more = order.items.length - 1;
                    return (
                        <button key={order._id} onClick={() => setSelected(order)} style={{
                            width: '100%', textAlign: 'left', background: '#fff', borderRadius: 14,
                            border: '0.5px solid #e2e8f8', overflow: 'hidden', cursor: 'pointer',
                            transition: 'all .2s', display: 'flex', alignItems: 'stretch',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = '#4f6ef7'; e.currentTarget.style.background = '#fafbff'; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f8'; e.currentTarget.style.background = '#fff'; }}
                        >
                            <div style={{ width: 76, flexShrink: 0, background: '#f0f4ff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 12, borderRight: '0.5px solid #e2e8f8' }}>
                                <img src={first?.image} alt={first?.name} style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 10 }} />
                            </div>
                            <div style={{ flex: 1, minWidth: 0, padding: '13px 16px' }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                                    <div style={{ minWidth: 0 }}>
                                        <p style={{ fontSize: 13, fontWeight: 700, color: '#1a1f36', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                            {first?.name}{more > 0 ? ` +${more} more` : ''}
                                        </p>
                                        <p style={{ fontSize: 11, color: '#9aa5c4', fontFamily: 'monospace', marginTop: 2 }}>{order.orderId}</p>
                                    </div>
                                    <StatusBadge status={order.status} />
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 11, color: '#9aa5c4' }}>
                                        <span><i className="fa-regular fa-calendar" style={{ marginRight: 4 }} />{fmtDate(order.placedAt)}</span>
                                        <span><i className="fa-solid fa-box" style={{ marginRight: 4 }} />{order.items.reduce((s, i) => s + i.quantity, 0)} items</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                        <span style={{ fontSize: 14, fontWeight: 700, color: '#1a1f36' }}>₹{fmt(order.pricing.total)}</span>
                                        <i className="fa-solid fa-chevron-right" style={{ fontSize: 10, color: '#c8d4f8' }} />
                                    </div>
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>
        </>
    );
};

/* ─────────────────────────────────────────────────
   MAIN ACCOUNT PAGE
───────────────────────────────────────────────── */
const TABS = [
    { id: 'profile', label: 'Profile', icon: 'fa-user' },
    { id: 'addresses', label: 'Addresses', icon: 'fa-map-pin' },
    { id: 'orders', label: 'My Orders', icon: 'fa-bag-shopping' },
];

const Account = () => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const activeTab = searchParams.get('tab') || 'profile';
    const { user, setUser, isUserLoading } = useAuth();

    useEffect(() => {
        if (!isUserLoading && !user && !localStorage.getItem('auth-token')) navigate('/login');
    }, [isUserLoading, user, navigate]);

    const handleLogout = () => {
        Swal.fire({
            title: 'Logging out?',
            text: 'You will need to sign in again.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Logout',
            confirmButtonColor: '#4f6ef7',
            cancelButtonText: 'Cancel',
        }).then(({ isConfirmed }) => {
            if (isConfirmed) { localStorage.removeItem('auth-token'); navigate('/'); window.location.reload(); }
        });
    };

    if (isUserLoading) return (
        <div style={{ maxWidth: 860, margin: '0 auto', padding: '60px 24px' }}>
            <div style={{ height: 48, width: 200, background: '#f0f4ff', borderRadius: 12, marginBottom: 24 }} />
            <div style={{ height: 280, background: '#f0f4ff', borderRadius: 20 }} />
        </div>
    );

    if (!user) return null;

    const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';

    return (
        <div style={{ minHeight: '100vh', background: '#f0f4ff', fontFamily: 'inherit' }}>

            {/* Header */}
            <div style={{ background: '#fff', borderBottom: '0.5px solid #e2e8f8' }}>
                <div style={{ maxWidth: 860, margin: '0 auto', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div style={{ width: 52, height: 52, borderRadius: 16, background: 'linear-gradient(135deg, #4f6ef7, #7c6ef7)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 18, fontWeight: 700, flexShrink: 0, boxShadow: '0 4px 14px rgba(79,110,247,0.3)' }}>
                            {initials}
                        </div>
                        <div>
                            <p style={{ fontSize: 11, color: '#9aa5c4', textTransform: 'uppercase', letterSpacing: '0.07em', fontWeight: 600 }}>Welcome back</p>
                            <h1 style={{ fontSize: 20, fontWeight: 700, color: '#1a1f36', lineHeight: 1.2 }}>{user?.name || 'Your Account'}</h1>
                            <p style={{ fontSize: 12, color: '#9aa5c4', marginTop: 1 }}>{user?.email}</p>
                        </div>
                    </div>
                    <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', border: '1px solid #e2e8f8', borderRadius: 10, background: '#fff', color: '#9aa5c4', fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all .15s' }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = '#fca5a5'; e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.background = '#fce8e8'; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f8'; e.currentTarget.style.color = '#9aa5c4'; e.currentTarget.style.background = '#fff'; }}
                    >
                        <i className="fa-solid fa-right-from-bracket" style={{ fontSize: 11 }} />
                        <span>Logout</span>
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div style={{ background: '#fff', borderBottom: '0.5px solid #e2e8f8' }}>
                <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 24px', display: 'flex', gap: 4 }}>
                    {TABS.map(tab => (
                        <button key={tab.id} onClick={() => setSearchParams({ tab: tab.id })} style={{
                            display: 'flex', alignItems: 'center', gap: 7,
                            padding: '14px 18px', fontSize: 13, fontWeight: activeTab === tab.id ? 600 : 400,
                            color: activeTab === tab.id ? '#4f6ef7' : '#9aa5c4',
                            background: 'none', border: 'none', borderBottom: `2px solid ${activeTab === tab.id ? '#4f6ef7' : 'transparent'}`,
                            cursor: 'pointer', transition: 'all .15s',
                        }}>
                            <i className={`fa-solid ${tab.icon}`} style={{ fontSize: 12 }} />
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div style={{ maxWidth: 860, margin: '0 auto', padding: '24px', paddingBottom: 60 }}>
                {activeTab === 'profile' && <ProfileTab user={user} onUserUpdate={setUser} />}
                {activeTab === 'addresses' && <AddressesTab user={user} />}
                {activeTab === 'orders' && <OrdersTab />}
            </div>
        </div>
    );
};

export default Account;
