

import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Step, StepLabel, Stepper } from '@mui/material';
import {
    Calendar, CheckCircle2, Clock, CreditCard, MapPin,
    Package, RotateCcw, ShoppingBag, Truck, X, XCircle,
} from 'lucide-react';
import React from 'react';
import PrimaryButton from '../../../components/ui/PrimaryButton';
import { dialogSx, labelCls, fmt, fmtDate } from './orderUtils.jsx';
import { OrderStatusBadge } from './OrderStatusBadge.jsx';

const PAYMENT_STATUS_STYLES = {
    Pending: { color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-500/10', icon: Clock, gradient: 'from-amber-400 to-orange-500' },
    Paid: { color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-500/10', icon: CheckCircle2, gradient: 'from-emerald-400 to-teal-500' },
    Failed: { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-500/10', icon: XCircle, gradient: 'from-rose-400 to-red-500' },
    Refunded: { color: 'text-slate-600 dark:text-slate-400', bg: 'bg-slate-100 dark:bg-slate-500/10', icon: RotateCcw, gradient: 'from-slate-400 to-slate-600' },
};

const PaymentStatusBadge = ({ status }) => {
    const s = PAYMENT_STATUS_STYLES[status] || PAYMENT_STATUS_STYLES.Pending;
    const Icon = s.icon;
    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${s.bg} ${s.color}`}>
            <Icon size={11} /> {status || 'Pending'}
        </span>
    );
};

const StatTile = ({ icon: Icon, gradient, label, value }) => (
    <div className="rounded-2xl border border-base-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-sm p-3.5">
        <div className={`w-8 h-8 rounded-xl bg-linear-to-br ${gradient} flex items-center justify-center mb-2.5 shadow-sm`}>
            <Icon size={14} className="text-white" />
        </div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-base-400 mb-0.5">{label}</p>
        <p className="text-[13px] font-extrabold text-base-800 dark:text-base-100 truncate">{value}</p>
    </div>
);

const SectionHeader = ({ icon: Icon, gradient, children }) => (
    <div className="flex items-center gap-2 mb-3">
        <div className={`w-7 h-7 rounded-lg bg-linear-to-br ${gradient} flex items-center justify-center shrink-0 shadow-sm`}>
            <Icon size={13} className="text-white" />
        </div>
        <p className={labelCls}>{children}</p>
    </div>
);


const STEP_ICONS = { 1: Clock, 2: Package, 3: Truck, 4: CheckCircle2 };

const GradientStepIcon = ({ active, completed, icon }) => {
    const Icon = STEP_ICONS[icon] || Clock;
    return (
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${completed || active
            ? 'bg-linear-to-br from-accent-400 to-accent-600 text-white shadow-md shadow-accent'
            : 'bg-base-200 dark:bg-base-700 text-base-400'
            }`}>
            <Icon size={14} />
        </div>
    );
};

const OrderViewModal = ({ open, order, onClose, onStatusUpdate }) => {
    if (!order) return null;

    const flowSteps = ['Pending', 'Processing', 'Shipped', 'Delivered'];
    const activeStep = flowSteps.indexOf(order.status);
    const isCancelled = order.status === 'Cancelled';
    const isDelivered = order.status === 'Delivered';
    const paymentStyle = PAYMENT_STATUS_STYLES[order.payment?.status] || PAYMENT_STATUS_STYLES.Pending;

    return (

        <Dialog open={open} fullWidth maxWidth="md" onClose={onClose} sx={dialogSx}>

            <DialogTitle className="flex items-center justify-between">

                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-accent-gradient flex items-center justify-center shadow-accent">
                        <ShoppingBag size={15} className="text-white" />
                    </div>
                    <div>
                        <h2 className="font-bold text-[15px] text-base-900 dark:text-base-50">Order Details</h2>
                        <p className="text-[11px] font-mono text-base-400 -mt-0.5">{order.orderId}</p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <OrderStatusBadge status={order.status} />
                    <IconButton onClick={onClose} size="small"><X size={18} /></IconButton>
                </div>

            </DialogTitle>

            <DialogContent dividers sx={{ px: 0, py: 0 }}>

                <div className="p-5 space-y-5">
                    
                    <div className="grid grid-cols-3 gap-3">
                        <StatTile
                            icon={Calendar} gradient="from-violet-400 to-purple-600"
                            label="Placed" value={fmtDate(order.placedAt || order.createdAt)}
                        />
                        <StatTile
                            icon={Package} gradient="from-sky-400 to-blue-500"
                            label="Items" value={`${order.items?.length || 0} item${order.items?.length === 1 ? '' : 's'}`}
                        />
                        <StatTile
                            icon={CreditCard} gradient={paymentStyle.gradient}
                            label="Payment" value={order.payment?.status || 'Pending'}
                        />
                    </div>

                    {!isCancelled && (

                        <div className="rounded-2xl border border-base-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-sm p-4">
                            
                            <p className={`${labelCls} mb-5`}>Order Progress</p>

                            <Stepper activeStep={activeStep} alternativeLabel
                                sx={{
                                    '& .MuiStepLabel-label': { fontSize: '11px', fontWeight: 600, fontFamily: 'inherit' },
                                    '& .MuiStepLabel-label.Mui-active': { fontWeight: 800, color: 'var(--color-accent-600)' },
                                    '& .MuiStepConnector-line': { borderColor: '#e2e8f0', borderTopWidth: 2 },
                                    '& .Mui-completed .MuiStepConnector-line': { borderColor: 'var(--color-accent-400)' },
                                    '& .Mui-active .MuiStepConnector-line': { borderColor: 'var(--color-accent-300)' },
                                }}>
                                {flowSteps.map(s => (
                                    <Step key={s}>
                                        <StepLabel StepIconComponent={GradientStepIcon}>{s}</StepLabel>
                                    </Step>
                                ))}
                            </Stepper>

                            {isDelivered && order.deliveredAt && (
                                <p className="text-center text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-4">
                                    Delivered on {fmtDate(order.deliveredAt)}
                                </p>
                            )}

                        </div>

                    )}

                    {isCancelled && (
                        <div className="rounded-2xl border border-red-100 dark:border-red-500/20 bg-linear-to-br from-red-50 to-rose-50 dark:from-red-500/10 dark:to-rose-500/5 p-4 flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-red-400 to-rose-500 flex items-center justify-center shrink-0 shadow-sm">
                                <XCircle size={16} className="text-white" />
                            </div>
                            <div>
                                <p className="font-bold text-[13px] text-red-600 dark:text-red-400">Order Cancelled</p>
                                <p className="text-[12px] text-red-500/80 dark:text-red-400/70">This order has been cancelled.</p>
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        <div className="rounded-2xl border border-base-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-sm p-4">
                            
                            <SectionHeader icon={MapPin} gradient="from-rose-400 to-pink-500">Shipping Info</SectionHeader>
                            
                            <div className="space-y-2">

                                <p className="font-bold text-[14px] text-base-800 dark:text-base-100">
                                    {order.shipping?.firstName} {order.shipping?.lastName}
                                </p>
                                <p className="text-[12px] text-base-500 dark:text-base-400">{order.shipping?.email}</p>
                                <p className="text-[12px] text-base-500 dark:text-base-400">{order.shipping?.phone}</p>
                                <div className="h-px bg-base-200/70 dark:bg-white/10 my-2" />
                                <p className="text-[12px] text-base-600 dark:text-base-300 leading-relaxed">
                                    {order.shipping?.address1}
                                    {order.shipping?.address2 && `, ${order.shipping.address2}`}
                                    <br />
                                    {order.shipping?.city}, {order.shipping?.state} — {order.shipping?.pin}
                                </p>

                            </div>

                        </div>

                        <div className="rounded-2xl border border-base-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-sm p-4">
                            
                            <SectionHeader icon={CreditCard} gradient="from-emerald-400 to-teal-500">Payment & Pricing</SectionHeader>
                            
                            <div className="space-y-2">

                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase bg-base-100 dark:bg-base-700 text-base-600 dark:text-base-300">
                                        <CreditCard size={10} />
                                        {order.payment?.method === 'cod' ? 'Cash on Delivery' : order.payment?.method?.toUpperCase() || '—'}
                                    </span>
                                    <PaymentStatusBadge status={order.payment?.status} />
                                </div>

                                {order.payment?.status === 'Paid' && order.payment?.paidAt && (
                                    <p className="text-[11px] text-base-400">
                                        Paid on <span className="font-semibold text-base-600 dark:text-base-300">{fmtDate(order.payment.paidAt)}</span>
                                    </p>
                                )}

                                <div className="h-px bg-base-200/70 dark:bg-white/10 my-2" />

                                {[
                                    { label: 'Subtotal', val: `₹${fmt(order.pricing?.subtotal)}` },
                                    { label: 'Discount', val: order.pricing?.discountAmt > 0 ? `-₹${fmt(order.pricing.discountAmt)}` : '—', green: order.pricing?.discountAmt > 0 },
                                    { label: 'Shipping', val: order.pricing?.shippingFee === 0 ? 'Free' : `₹${fmt(order.pricing?.shippingFee)}` },
                                    { label: 'Promo Code', val: order.pricing?.promoCode || '—' },
                                ].map(({ label, val, green }) => (
                                    <div key={label} className="flex justify-between text-[12px]">
                                        <span className="text-base-400 dark:text-base-500">{label}</span>
                                        <span className={`font-semibold ${green ? 'text-emerald-500' : 'text-base-700 dark:text-base-300'}`}>{val}</span>
                                    </div>
                                ))}

                                <div className="flex justify-between text-[13px] pt-2 border-t border-base-200/70 dark:border-white/10 mt-1">
                                    <span className="font-bold text-base-700 dark:text-base-200">Total</span>
                                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400">₹{fmt(order.pricing?.total)}</span>
                                </div>

                            </div>

                        </div>
                        
                    </div>

                    <div className="rounded-2xl border border-base-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-sm overflow-hidden">
                        
                        <div className="px-4 pt-4">
                            <SectionHeader icon={Package} gradient="from-indigo-400 to-violet-500">
                                Order Items ({order.items?.length || 0})
                            </SectionHeader>
                        </div>
                        
                        <div className="divide-y divide-base-200/60 dark:divide-white/8 px-2 pb-2">
                            
                            {order.items?.map((item, i) => (

                                <div key={i} className="flex items-center gap-3 px-2.5 py-3 rounded-xl hover:bg-white/70 dark:hover:bg-white/5 transition-colors">
                                    
                                    <div className="w-11 h-11 rounded-xl bg-base-50 dark:bg-base-800 border border-base-200/70 dark:border-white/10 flex items-center justify-center shrink-0 overflow-hidden">
                                        {item.image
                                            ? <img src={item.image} alt={item.name} className="w-8 h-8 object-contain" />
                                            : <Package size={14} className="text-base-300" />
                                        }
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="font-semibold text-[13px] text-base-800 dark:text-base-100 truncate">{item.name}</p>
                                        <p className="text-[11px] text-base-400 dark:text-base-500 capitalize">{item.category} · qty {item.quantity}</p>
                                    </div>

                                    <div className="text-right shrink-0">
                                        <p className="font-extrabold text-[13px] text-emerald-600 dark:text-emerald-400">₹{fmt(item.price * item.quantity)}</p>
                                        <p className="text-[11px] text-base-400">₹{fmt(item.price)} × {item.quantity}</p>
                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                    {/* ── Meta ── */}
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-base-400 dark:text-base-500 px-1">
                        <span>Placed <span className="text-base-600 dark:text-base-300">{fmtDate(order.placedAt || order.createdAt)}</span></span>
                        {isDelivered && order.deliveredAt && (
                            <>
                                <span className="text-base-200 dark:text-base-700">•</span>
                                <span>Delivered <span className="text-base-600 dark:text-base-300">{fmtDate(order.deliveredAt)}</span></span>
                            </>
                        )}
                        <span className="text-base-200 dark:text-base-700">•</span>
                        <span>User <span className="text-base-500">{order.userId}</span></span>
                    </div>

                </div>

            </DialogContent>

            <DialogActions sx={{ px: 2.5, pb: 2.5, pt: 1.5, gap: 1.5 }}>

                <Button variant="dark" sx={{ py: 1.1 }} onClick={onClose}>Close</Button>

                <PrimaryButton
                    onClick={() => { onClose(); setTimeout(() => onStatusUpdate?.('_open_status_' + order._id), 100); }}
                    startIcon={<Package size={14} />}
                >
                    Update Status
                </PrimaryButton>

            </DialogActions>

        </Dialog>

    );
    
};

export default OrderViewModal;
