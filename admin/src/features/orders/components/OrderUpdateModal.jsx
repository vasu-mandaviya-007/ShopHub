
// =============================================================================================
// DESIGN - 1
// =============================================================================================




import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton } from '@mui/material';
import { CheckCircle2, Clock, CreditCard, Loader2, Package, RotateCcw, Truck, X, XCircle } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { OrderStatusBadge } from './OrderStatusBadge';
import { IoWarning } from 'react-icons/io5';
import { showToast } from '../../../components/showToast';
import { updateOrder } from '../../../apis/orderApi';
import PrimaryButton from '../../../components/ui/PrimaryButton';

import { dialogSx } from './orderUtils.jsx';

const STATUS_FLOW = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const STATUS_CONFIG = {
    Pending: { color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-500/10', border: 'border-amber-200 dark:border-amber-500/20', icon: Clock, dot: 'bg-amber-400' },
    Processing: { color: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-50 dark:bg-sky-500/10', border: 'border-sky-200 dark:border-sky-500/20', icon: Package, dot: 'bg-sky-400' },
    Shipped: { color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-500/10', border: 'border-blue-200 dark:border-blue-500/20', icon: Truck, dot: 'bg-blue-400' },
    Delivered: { color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-500/10', border: 'border-emerald-200 dark:border-emerald-500/20', icon: CheckCircle2, dot: 'bg-emerald-400' },
    Cancelled: { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-500/10', border: 'border-red-200 dark:border-red-500/20', icon: XCircle, dot: 'bg-red-400' },
    Returned: { color: 'text-slate-600 dark:text-slate-400', bg: 'bg-slate-100 dark:bg-slate-500/10', border: 'border-slate-200 dark:border-slate-500/20', icon: RotateCcw, dot: 'bg-slate-400' },
};

const PAYMENT_STATUS_FLOW = ['Pending', 'Paid', 'Failed', 'Refunded'];

const PAYMENT_STATUS_CONFIG = {
    Pending: { color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-500/10', border: 'border-amber-200 dark:border-amber-500/20', icon: Clock },
    Paid: { color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-500/10', border: 'border-emerald-200 dark:border-emerald-500/20', icon: CreditCard },
    Failed: { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-500/10', border: 'border-red-200 dark:border-red-500/20', icon: XCircle },
    Refunded: { color: 'text-slate-600 dark:text-slate-400', bg: 'bg-slate-100 dark:bg-slate-500/10', border: 'border-slate-200 dark:border-slate-500/20', icon: RotateCcw },
}; 

const OrderUpdateModal = ({ open, order, onClose, onStatusUpdate }) => {

    
    const [newStatus, setNewStatus] = useState('');
    const [newPaymentStatus, setNewPaymentStatus] = useState('');
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    
    useEffect(() => {
        if (open && order) {
            setNewStatus(order?.status || '');
            setNewPaymentStatus(order?.payment?.status || '');
            setError('');
        }
    }, [open, order?.id]);

    if (!order) return null;

    const statusChanged = newStatus !== order?.status;
    const paymentChanged = newPaymentStatus !== order?.payment?.status;

    const isUnchanged = newStatus === order.status && newPaymentStatus === (order.payment?.status || 'Pending');

    const handleStatusUpdate = async () => {
        if (!statusChanged && !paymentChanged) {
            onClose();
            return;
        }

        setSaving(true);
        setError('');
 
        const payload = {};
        if (statusChanged) payload.status = newStatus;
        if (paymentChanged) payload.payment_status = newPaymentStatus;

        try {
            const data = await updateOrder(order.id, payload);

            if (data.success !== false && !data.error) {
                onStatusUpdate?.({
                    ...order,
                    ...(statusChanged && { status: newStatus }),
                    ...(paymentChanged && { payment: { ...order.payment, status: newPaymentStatus } })
                });
                showToast('Order updated successfully!', 'success');
                onClose();
            } else {
                setError(data.error || 'Update failed.');
                showToast(data.error || 'Update failed.', 'error');
            }
        } catch (err) {
            console.error('Update failed:', err);

            if (err.response?.data?.error) {
                const backendError = err.response.data.error;
                setError(backendError);
                showToast(backendError, 'error');
            } else {
                setError('Network error. Please try again.');
                showToast('Network error. Please try again.', 'error');
            }
        } finally {
            setSaving(false);
        }
    };

    return (

        <Dialog open={open} fullWidth maxWidth="sm" onClose={onClose} sx={dialogSx}>

            <DialogTitle className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-accent-gradient flex items-center justify-center">
                        <Package size={15} className="text-white" />
                    </div>
                    <div>
                        <h2 className="font-bold text-[15px] text-slate-900 dark:text-slate-50">Update Order</h2>
                        <p className="text-[11px] font-mono text-slate-400">{order?.orderId}</p>
                    </div>
                </div>
                <IconButton onClick={onClose} size="small"><X size={18} /></IconButton>
            </DialogTitle>

            <DialogContent dividers sx={{ px: 2.5, py: 2.5 }}>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {/* ── Order status column ── */}
                    <div>
                        <div className="flex items-center justify-between mb-3 p-2.5 rounded-xl bg-base-50 dark:bg-base-800/50 border border-base-100 dark:border-white/6">
                            <span className="text-[11px] font-bold text-base-500 dark:text-base-400">Current</span>
                            <OrderStatusBadge status={order?.status} />
                        </div>

                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Order Status</p>
                        <div className="flex flex-col gap-1.5">
                            {STATUS_FLOW.map(s => {
                                const c = STATUS_CONFIG[s];
                                const Icon = c.icon;
                                const isCur = s === order?.status;
                                const isSel = s === newStatus;

                                return (
                                    <button
                                        key={s}
                                        type="button"
                                        disabled={isCur}
                                        onClick={() => setNewStatus(s)}
                                        className={`relative flex items-center gap-2.5 px-3 py-2.5 rounded-xl border-2 text-left transition-all duration-150 ${isSel && !isCur
                                            ? 'border-accent-500 bg-accent-50 dark:bg-accent-500/10'
                                            : isCur
                                                ? 'border-base-100 dark:border-white/8 bg-base-50/50 dark:bg-base-800/20 opacity-50 cursor-not-allowed!'
                                                : 'border-base-100 dark:border-white/6 bg-white dark:bg-base-800/40 hover:border-accent-300 dark:hover:border-accent-300 hover:bg-accent-50/30 dark:hover:bg-accent-500/5'
                                            }`}
                                    >
                                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${c.bg} ${c.color}`}>
                                            <Icon size={13} />
                                        </div>
                                        <p className={`font-bold text-[12.5px] ${isSel && !isCur ? 'text-accent-600 dark:text-accent-400' : 'text-slate-800 dark:text-slate-100'}`}>{s}</p>
                                        {isSel && !isCur && <CheckCircle2 size={14} className="absolute top-2 right-2 text-accent-500" />}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* ── Payment status column ── */}
                    <div>
                        <div className="flex items-center justify-between mb-3 p-2.5 rounded-xl bg-base-50 dark:bg-base-800/50 border border-base-100 dark:border-white/6">
                            <span className="text-[11px] font-bold text-base-500 dark:text-base-400">Current</span>
                            {(() => {
                                const cur = PAYMENT_STATUS_CONFIG[order?.payment?.status] || PAYMENT_STATUS_CONFIG.Pending;
                                const CurIcon = cur.icon;
                                return (
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${cur.bg} ${cur.color} ${cur.border}`}>
                                        <CurIcon size={12} /> {order?.payment?.status || 'Pending'}
                                    </span>
                                );
                            })()}
                        </div>

                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Payment Status</p>
                        <div className="flex flex-col gap-1.5">
                            {PAYMENT_STATUS_FLOW.map(s => {
                                const c = PAYMENT_STATUS_CONFIG[s];
                                const Icon = c.icon;
                                const isCur = s === order?.payment?.status;
                                const isSel = s === newPaymentStatus;

                                return (
                                    <button
                                        key={s}
                                        type="button"
                                        disabled={isCur}
                                        onClick={() => setNewPaymentStatus(s)}
                                        className={`relative flex items-center gap-2.5 px-3 py-2.5 rounded-xl border-2 text-left transition-all duration-150 ${isSel && !isCur
                                            ? 'border-accent-500 bg-accent-50 dark:bg-accent-500/10'
                                            : isCur
                                                ? 'border-base-100 dark:border-white/8 bg-base-50/50 dark:bg-base-800/20 opacity-50 cursor-not-allowed!'
                                                : 'border-base-100 dark:border-white/6 bg-white dark:bg-base-800/40 hover:border-accent-300 dark:hover:border-accent-300 hover:bg-accent-50/30 dark:hover:bg-accent-500/5'
                                            }`}
                                    >
                                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${c.bg} ${c.color}`}>
                                            <Icon size={13} />
                                        </div>
                                        <p className={`font-bold text-[12.5px] ${isSel && !isCur ? 'text-accent-600 dark:text-accent-400' : 'text-slate-800 dark:text-slate-100'}`}>{s}</p>
                                        {isSel && !isCur && <CheckCircle2 size={14} className="absolute top-2 right-2 text-accent-500" />}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                </div>

                {error && (
                    <div className="mt-4 flex items-center gap-2 text-[12px] font-semibold text-red-500 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 px-3 py-2 rounded-lg">
                        <IoWarning className="shrink-0" /> {error}
                    </div>
                )}
            </DialogContent>

            <DialogActions sx={{ px: 2.5, pb: 2.5, pt: 1.5, gap: 1.5 }}>
                <Button variant="dark" onClick={onClose} sx={{ py: 1.1 }} disabled={saving}>
                    Cancel
                </Button>

                <PrimaryButton
                    onClick={handleStatusUpdate}
                    disabled={saving || (!statusChanged && !paymentChanged)}
                    loading={saving}
                    loadingPosition="start"
                    startIcon={<CheckCircle2 size={14} />}
                    loadingIndicator={<Loader2 size={14} className="animate-spin" />}
                    sx={{ py: 1.1 }}
                >
                    {saving ? 'Saving…' : 'Confirm Update'}
                </PrimaryButton>
            </DialogActions>

        </Dialog>

    )

}

export default OrderUpdateModal;














// =============================================================================================
// DESIGN - 2
// =============================================================================================





// import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton } from '@mui/material';
// import { CheckCircle2, Clock, Loader2, Package, RotateCcw, Truck, X, XCircle } from 'lucide-react';
// import React, { useState, useEffect } from 'react';
// import { OrderStatusBadge } from './OrderStatusBadge';
// import { IoWarning } from 'react-icons/io5';
// import { showToast } from '../../../components/showToast';
// import { updateOrder } from '../../../apis/orderApi';
// import PrimaryButton from '../../../components/ui/PrimaryButton';

// import { dialogSx } from './orderUtils.jsx';

// const STATUS_FLOW = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
// const PAYMENT_STATUS_FLOW = ['Pending', 'Paid', 'Failed'];

// const STATUS_CONFIG = {
//     Pending: { color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-500/10', border: 'border-amber-200 dark:border-amber-500/20', icon: Clock, dot: 'bg-amber-400' },
//     Processing: { color: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-50 dark:bg-sky-500/10', border: 'border-sky-200 dark:border-sky-500/20', icon: Package, dot: 'bg-sky-400' },
//     Shipped: { color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-500/10', border: 'border-blue-200 dark:border-blue-500/20', icon: Truck, dot: 'bg-blue-400' },
//     Delivered: { color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-500/10', border: 'border-emerald-200 dark:border-emerald-500/20', icon: CheckCircle2, dot: 'bg-emerald-400' },
//     Cancelled: { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-500/10', border: 'border-red-200 dark:border-red-500/20', icon: XCircle, dot: 'bg-red-400' },
//     Returned: { color: 'text-slate-600 dark:text-slate-400', bg: 'bg-slate-100 dark:bg-slate-500/10', border: 'border-slate-200 dark:border-slate-500/20', icon: RotateCcw, dot: 'bg-slate-400' },
// };

// // Reusing config style for payment
// const PAYMENT_CONFIG = {
//     Pending: { color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-500/10', icon: Clock },
//     Paid: { color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-500/10', icon: CheckCircle2 },
//     Failed: { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-500/10', icon: XCircle },
// };

// const OrderUpdateModal = ({ open, order, onClose, onStatusUpdate }) => {
//     const [newStatus, setNewStatus] = useState('');
//     const [newPaymentStatus, setNewPaymentStatus] = useState('');
//     const [saving, setSaving] = useState(false);
//     const [error, setError] = useState('');

//     // Sync state when modal opens
//     useEffect(() => {
//         if (open && order) {
//             setNewStatus(order.status || '');
//             setNewPaymentStatus(order.payment?.status || 'Pending');
//             setError('');
//         }
//     }, [open, order]);

//     if (!order) return null;

//     // Check if anything actually changed
//     const isUnchanged = newStatus === order.status && newPaymentStatus === (order.payment?.status || 'Pending');

//     const handleStatusUpdate = async () => {
//         if (isUnchanged) {
//             onClose();
//             return;
//         }

//         setSaving(true);
//         setError('');

//         const payload = {};
//         if (newStatus !== order.status) payload.status = newStatus;
//         if (newPaymentStatus !== order.payment?.status) payload.payment_status = newPaymentStatus;

//         try {
//             const data = await updateOrder(order.id, payload);

//             if (data.success !== false && !data.error) {
//                 // Return updated data to parent
//                 onStatusUpdate?.({
//                     ...order,
//                     ...(payload.status && { status: payload.status }),
//                     ...(payload.payment_status && { payment: { ...order.payment, status: payload.payment_status } })
//                 });
//                 showToast('Order updated successfully!', 'success');
//                 onClose();
//             } else {
//                 setError(data.error || 'Update failed.');
//                 showToast(data.error || 'Update failed.', 'error');
//             }
//         } catch (err) {
//             console.error('Update failed:', err);

//             // ── AXIOS ERROR HANDLING FOR DEMO MODE ──
//             if (err.response && err.response.data && err.response.data.error) {
//                 const backendError = err.response.data.error;
//                 setError(backendError);
//                 showToast(backendError, 'error');
//             } else {
//                 setError('Network error. Please try again.');
//                 showToast('Network error. Please try again.', 'error');
//             }
//         } finally {
//             setSaving(false);
//         }
//     };

//     return (
//         <Dialog open={open} fullWidth maxWidth="md" onClose={onClose} sx={dialogSx}>
//             <DialogTitle className="flex items-center justify-between">
//                 <div className="flex items-center gap-3">
//                     <div className="w-9 h-9 rounded-lg bg-accent-gradient flex items-center justify-center">
//                         <Package size={15} className="text-white" />
//                     </div>
//                     <div>
//                         <h2 className="font-bold text-[15px] text-slate-900 dark:text-slate-50">Update Order</h2>
//                         <p className="text-[11px] font-mono text-slate-400">{order?.orderId}</p>
//                     </div>
//                 </div>
//                 <IconButton onClick={onClose} size="small" disabled={saving}><X size={18} /></IconButton>
//             </DialogTitle>

//             <DialogContent dividers sx={{ px: 2.5, py: 2.5 }}>
//                 <div className='flex gap-4 flex-col md:flex-row'>
//                     {/* ── ORDER STATUS SECTION ── */}
//                     <div className='flex-1'>
//                         <div className="flex items-center justify-between mb-3 p-3 rounded-xl bg-base-50 dark:bg-base-800/50 border border-base-100 dark:border-white/6">
//                             <span className="text-[12px] font-bold text-base-500 dark:text-base-400">Order Status</span>
//                             <OrderStatusBadge status={order?.status} />
//                         </div>

//                         <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2.5">Set Order Status</p>
//                         <div className="flex flex-col gap-2 mb-6">
//                             {STATUS_FLOW.map(s => {
//                                 const c = STATUS_CONFIG[s];
//                                 const Icon = c.icon;
//                                 const isCur = s === order?.status;
//                                 const isSel = s === newStatus;

//                                 return (
//                                     <button
//                                         key={s}
//                                         type="button"
//                                         disabled={isCur}
//                                         onClick={() => setNewStatus(s)}
//                                         className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left transition-all duration-150 ${isSel && !isCur
//                                             ? 'border-accent-500 bg-accent-50 dark:bg-accent-500/10'
//                                             : isCur
//                                                 ? 'border-base-100 dark:border-white/8 bg-base-50/50 dark:bg-base-800/20 opacity-50 cursor-not-allowed!'
//                                                 : 'border-base-100 dark:border-white/6 bg-white dark:bg-base-800/40 hover:border-accent-300 dark:hover:border-accent-300 hover:bg-accent-50/30 dark:hover:bg-accent-500/5'
//                                             }`}
//                                     >
//                                         <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${c.bg} ${c.color}`}>
//                                             <Icon size={14} />
//                                         </div>
//                                         <div className="flex-1">
//                                             <p className={`font-bold text-[13px] ${isSel && !isCur ? 'text-accent-600 dark:text-accent-400' : 'text-slate-800 dark:text-slate-100'}`}>{s}</p>
//                                             {isCur && <p className="text-[11px] text-slate-400">Current status</p>}
//                                         </div>
//                                         {isSel && !isCur && <CheckCircle2 size={16} className="text-accent-500 shrink-0" />}
//                                     </button>
//                                 );
//                             })}
//                         </div>
//                     </div>

//                     {/* ── PAYMENT STATUS SECTION ── */}
//                     <div className='flex-1'>
//                         {/* <div className="border-t border-dashed border-base-200 dark:border-base-700 mb-6" /> */}

//                         <div className="flex items-center justify-between mb-3 p-3 rounded-xl bg-base-50 dark:bg-base-800/50 border border-base-100 dark:border-white/6">
//                             <span className="text-[12px] font-bold text-base-500 dark:text-base-400">Payment Status</span>
//                             <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
//                                 {order?.payment?.status || 'Pending'}
//                             </span>
//                         </div>

//                         <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2.5">Set Payment Status</p>
//                         <div className="flex flex-col gap-2">
//                             {PAYMENT_STATUS_FLOW.map(s => {
//                                 const c = PAYMENT_CONFIG[s];
//                                 const Icon = c.icon;
//                                 const isCur = s === (order?.payment?.status || 'Pending');
//                                 const isSel = s === newPaymentStatus;

//                                 return (
//                                     <button
//                                         key={s}
//                                         type="button"
//                                         disabled={isCur}
//                                         onClick={() => setNewPaymentStatus(s)}
//                                         className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border-2 text-left transition-all duration-150 ${isSel && !isCur
//                                             ? 'border-accent-500 bg-accent-50 dark:bg-accent-500/10'
//                                             : isCur
//                                                 ? 'border-base-100 dark:border-white/8 bg-base-50/50 dark:bg-base-800/20 opacity-50 cursor-not-allowed!'
//                                                 : 'border-base-100 dark:border-white/6 bg-white dark:bg-base-800/40 hover:border-accent-300 dark:hover:border-accent-300 hover:bg-accent-50/30 dark:hover:bg-accent-500/5'
//                                             }`}
//                                     >
//                                         <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${c.bg} ${c.color}`}>
//                                             <Icon size={13} />
//                                         </div>
//                                         <div className="flex-1">
//                                             <p className={`font-bold text-[13px] ${isSel && !isCur ? 'text-accent-600 dark:text-accent-400' : 'text-slate-800 dark:text-slate-100'}`}>{s}</p>
//                                         </div>
//                                         {isSel && !isCur && <CheckCircle2 size={15} className="text-accent-500 shrink-0" />}
//                                     </button>
//                                 );
//                             })}
//                         </div>
//                     </div>
//                 </div>

//                 {error && (
//                     <div className="mt-4 flex items-center gap-2 text-[12px] font-semibold text-red-500 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 px-3 py-2 rounded-lg">
//                         <IoWarning className="shrink-0" /> {error}
//                     </div>
//                 )}

//             </DialogContent>

//             <DialogActions sx={{ px: 2.5, pb: 2.5, pt: 1.5, gap: 1.5 }}>
//                 <Button variant="dark" onClick={onClose} sx={{ py: 1.1 }} disabled={saving}>
//                     Cancel
//                 </Button>

//                 <PrimaryButton
//                     onClick={handleStatusUpdate}
//                     disabled={saving || isUnchanged}
//                     loading={saving}
//                     loadingPosition="start"
//                     startIcon={<CheckCircle2 size={14} />}
//                     loadingIndicator={<Loader2 size={14} className="animate-spin" />}
//                     sx={{ py: 1.1 }}
//                 >
//                     {saving ? 'Saving…' : 'Confirm Update'}
//                 </PrimaryButton>
//             </DialogActions>
//         </Dialog>
//     )
// }

// export default OrderUpdateModal;



