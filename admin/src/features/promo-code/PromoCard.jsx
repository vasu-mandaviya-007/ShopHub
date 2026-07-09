
import { Check, CheckCircle2, Clock, Copy, IndianRupee, Loader2, Pencil, Percent, ShieldOff, ToggleLeft, ToggleRight, Trash2 } from "lucide-react";
import React from "react";
import { fmtAmt, fmtDate, isExpired } from "./promoUtils";


/* ── Promo card status pill ── */
const StatusPill = ({ promo }) => {
    if (!promo.isActive) return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-base-100 dark:bg-base-800 text-base-500 dark:text-base-400 border border-base-200 dark:border-base-700"><ShieldOff size={10} /> Inactive</span>;
    if (isExpired(promo.expiresAt)) return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-50 dark:bg-red-500/10 text-red-500 border border-red-100 dark:border-red-500/20"><Clock size={10} /> Expired</span>;
    return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-500/20"><CheckCircle2 size={10} /> Active</span>;
};


export const PromoCard = ({ promo, onDeactivate, onReactivate, onEdit, onDelete, copied, onCopy, isReactivating }) => {

    const expired = isExpired(promo.expiresAt);
    const inactive = !promo.isActive || expired;
    const usagePct = promo.usageLimit ? Math.min((promo.usedCount / promo.usageLimit) * 100, 100) : null;

    return (

        <div className={`relative bg-white dark:bg-base-900 border rounded-xl overflow-hidden transition-all duration-200 group

            ${inactive
                ? 'border-base-200 dark:border-base-800 opacity-70'
                : 'border-base-200 dark:border-base-800 hover:border-sky-200 dark:hover:border-sky-500/30 hover:shadow-lg hover:shadow-sky-500/8 hover:-translate-y-0.5'
            }`}>

            {!inactive && (
                <div className="h-1 bg-linear-to-r from-sky-400 to-blue-600" />
            )}

            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-base-100 dark:bg-base-950 border border-base-200 dark:border-base-800 z-10" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 rounded-full bg-base-100 dark:bg-base-950 border border-base-200 dark:border-base-800 z-10" />

            <div className="px-5 py-4">

                <div className="flex items-start justify-between gap-3 mb-3">

                    <div className="flex items-center gap-2.5 min-w-0">

                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-sm ${inactive
                            ? 'bg-base-100 dark:bg-base-800'
                            : 'bg-linear-to-br from-sky-400 to-blue-600 shadow-sky-500/20'
                            }`}>
                            {promo.discountType === 'percentage'
                                ? <Percent size={16} className={inactive ? 'text-base-400' : 'text-white'} />
                                : <IndianRupee size={16} className={inactive ? 'text-base-400' : 'text-white'} />
                            }
                        </div>

                        <div className="min-w-0">

                            <div className="flex items-center gap-2">

                                <span className="font-extrabold text-[15px] font-mono tracking-widest text-base-900 dark:text-base-50 truncate">
                                    {promo.code}
                                </span>
                                
                                <button
                                    onClick={() => onCopy(promo.code)}
                                    className="shrink-0 w-6 h-6 rounded-lg bg-base-100 dark:bg-base-800 flex items-center justify-center hover:bg-sky-100 dark:hover:bg-sky-500/15 transition-colors"
                                    title="Copy code">
                                    {copied === promo.code
                                        ? <Check size={11} className="text-emerald-500" />
                                        : <Copy size={11} className="text-base-400" />
                                    }
                                </button>

                            </div>

                            <p className="text-[12px] font-bold text-sky-600 dark:text-sky-400 mt-0.5">
                                {promo.discountType === 'percentage'
                                    ? `${promo.discountValue}% off${promo.maxDiscountAmt ? ` (max ₹${fmtAmt(promo.maxDiscountAmt)})` : ''}`
                                    : `₹${fmtAmt(promo.discountValue)} off`
                                }
                            </p>

                        </div>

                    </div>

                    <StatusPill promo={promo} />

                </div>

                <div className="border-t border-dashed border-base-200 dark:border-base-700/60 my-3" />

                <div className="grid grid-cols-3 gap-2 mb-3">

                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-base-400 dark:text-base-500 mb-0.5">Min Order</p>
                        <p className="text-[12px] font-bold text-base-700 dark:text-base-200">
                            {promo.minOrderAmt > 0 ? `₹${fmtAmt(promo.minOrderAmt)}` : 'None'}
                        </p>
                    </div>

                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-base-400 dark:text-base-500 mb-0.5">Expires</p>
                        <p className={`text-[12px] font-bold ${expired ? 'text-red-500' : 'text-base-700 dark:text-base-200'}`}>
                            {promo.expiresAt ? fmtDate(promo.expiresAt) : 'Never'}
                        </p>
                    </div>

                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-base-400 dark:text-base-500 mb-0.5">Used</p>
                        <p className="text-[12px] font-bold text-base-700 dark:text-base-200">
                            {promo.usedCount ?? 0}{promo.usageLimit ? ` / ${promo.usageLimit}` : ''}
                        </p>
                    </div>

                </div>

                {usagePct !== null && (
                    <div className="mb-3">
                        <div className="w-full h-1.5 rounded-full bg-base-100 dark:bg-base-800 overflow-hidden">
                            <div
                                className={`h-full rounded-full transition-all ${usagePct >= 90 ? 'bg-red-400' : usagePct >= 60 ? 'bg-amber-400' : 'bg-sky-400'}`}
                                style={{ width: `${usagePct}%` }}
                            />
                        </div>
                        <p className="text-[10px] text-base-400 mt-1 text-right">{Math.round(usagePct)}% used</p>
                    </div>
                )}

                <div className="flex gap-2">

                    <button
                        onClick={() => onEdit(promo)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-base-200 dark:border-base-700 text-[12px] font-bold text-base-500 dark:text-base-400 hover:border-sky-300 dark:hover:border-sky-500/30 hover:bg-sky-50 dark:hover:bg-sky-500/10 hover:text-sky-600 dark:hover:text-sky-400 transition-all">
                        <Pencil size={13} /> Edit
                    </button>

                    {promo.isActive && !expired && (
                        <button
                            onClick={() => onDeactivate(promo)}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-base-200 dark:border-base-700 text-[12px] font-bold text-base-500 dark:text-base-400 hover:border-amber-300 dark:hover:border-amber-500/30 hover:bg-amber-50 dark:hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400 transition-all">
                            <ToggleLeft size={13} /> Deactivate
                        </button>
                    )}

                    {!promo.isActive && !expired && (
                        <button
                            onClick={() => onReactivate(promo)}
                            disabled={isReactivating}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-base-200 dark:border-base-700 text-[12px] font-bold text-base-500 dark:text-base-400 hover:border-emerald-300 dark:hover:border-emerald-500/30 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all disabled:opacity-50">
                            {isReactivating
                                ? <><Loader2 size={13} className="animate-spin" /> Reactivating…</>
                                : <><ToggleRight size={13} /> Reactivate</>}
                        </button>
                    )}

                </div>

                <button
                    onClick={() => onDelete(promo)}
                    className="w-full mt-2 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[11px] font-bold text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                    <Trash2 size={12} /> Delete permanently
                </button>

            </div>

        </div>

    );
    
};