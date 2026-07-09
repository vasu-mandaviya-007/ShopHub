
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton } from "@mui/material";
import { Calendar, IndianRupee, Loader2, Percent, Plus, Ticket, Users, X } from "lucide-react";
import React, { useEffect, useState, useRef } from "react";
import { IoWarning } from "react-icons/io5";
import { createPromoCode } from "../../apis/adminPromoApi";
import { dialogSx, inputCls, labelCls, fmtAmt, fmtDate } from "./promoUtils";
import { showToast } from "../../components/showToast";

export const CreatePromoModal = ({ open, onClose, onCreated }) => {
    const EMPTY = {
        code: '', discountType: 'percentage', discountValue: '',
        maxDiscountAmt: '', minOrderAmt: '', usageLimit: '', expiresAt: '',
    };
    const [form, setForm] = useState(EMPTY);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const isMountedRef = useRef(true);
    useEffect(() => {
        isMountedRef.current = true;
        return () => { isMountedRef.current = false; };
    }, []);

    useEffect(() => { if (!open) { setForm(EMPTY); setError(''); } }, [open]);

    const handle = (e) => {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }));
        if (error) setError('');
    };

    const validate = () => {
        if (!form.code.trim()) return 'Promo code is required.';
        if (!form.discountValue) return 'Discount value is required.';
        if (form.discountType === 'percentage' && (Number(form.discountValue) <= 0 || Number(form.discountValue) > 100))
            return 'Percentage must be between 1 and 100.';
        if (form.discountType === 'flat' && Number(form.discountValue) <= 0)
            return 'Flat discount must be greater than 0.';
        return '';
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const validationErr = validate();
        if (validationErr) {
            setError(validationErr);
            showToast(validationErr, "error")
            return;
        }

        setSaving(true);
        setError('');

        try {
            const payload = {
                code: form.code.trim().toUpperCase(),
                discountType: form.discountType,
                discountValue: Number(form.discountValue),
                maxDiscountAmt: form.maxDiscountAmt ? Number(form.maxDiscountAmt) : undefined,
                minOrderAmt: form.minOrderAmt ? Number(form.minOrderAmt) : 0,
                usageLimit: form.usageLimit ? Number(form.usageLimit) : undefined,
                expiresAt: form.expiresAt || undefined,
            };

            const data = await createPromoCode(payload);

            if (!isMountedRef.current) return;

            if (data.success) {
                showToast('Promo code created successfully!', 'success');
                onCreated?.(data.promo);
                onClose();
            } else {
                const errorMessage = data.error || 'Failed to create promo code.';
                setError(errorMessage);
                showToast(errorMessage, 'error');
            }
        } catch (err) {
            console.error("Create Promo Error:", err);
            const errorMessage = err.response?.data?.error || 'Network error. Please try again.';
            if (isMountedRef.current) {
                setError(errorMessage);
                showToast(errorMessage, 'error');
            }
        } finally {
            if (isMountedRef.current) setSaving(false);
        }
    };

    /* live preview */
    const preview = form.code.trim().toUpperCase() || 'YOURCODE';
    const previewDiscount = form.discountValue
        ? form.discountType === 'percentage'
            ? `${form.discountValue}% off`
            : `₹${fmtAmt(form.discountValue)} off`
        : '—';

    return ( 

        <Dialog open={open} fullWidth maxWidth="sm" onClose={onClose} sx={dialogSx}>

            <DialogTitle className="flex items-center relative justify-between px-5 py-4">

                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-linear-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-md shadow-sky-500/25">
                        <Ticket size={16} className="text-white" />
                    </div>
                    <div>
                        <h2 className="font-extrabold text-[15px] text-base-900 dark:text-base-50">Create Promo Code</h2>
                        <p className="text-[11px] text-base-400 mt-0.5">Fill in the details below</p>
                    </div>
                </div>

                <IconButton onClick={onClose} size="small"
                    sx={{ color: '#94a3b8', bgcolor: '#f8fafc', borderRadius: '10px', border: '1px solid #e2e8f0', '&:hover': { bgcolor: '#f1f5f9' } }}>
                    <X size={15} />
                </IconButton>

                {/* {error && (
                    <div className="absolute w-[90%] mx-auto! top-[calc(100%+15px)] flex items-center gap-2 text-[12px] font-semibold text-red-500 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 px-3 py-2.5 rounded-lg">
                        <IoWarning className="text-base shrink-0" /> {error} <X size={15} onClick={() => setError("")} className="ml-auto cursor-pointer" />
                    </div>
                )} */}

            </DialogTitle>


            <DialogContent dividers sx={{ px: 2.5, py: 2.5 }}>

                <form onSubmit={handleSubmit} id="create-promo-form">

                    {/* Live coupon preview */}
                    <div className="mb-5 rounded-2xl overflow-hidden border border-dashed border-sky-200 dark:border-sky-500/30">
                        <div className="bg-linear-to-br from-sky-50 to-blue-50 dark:from-sky-900/20 dark:to-blue-900/10 px-5 py-4 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-lg bg-linear-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-md shadow-sky-500/20 shrink-0">
                                    <Ticket size={20} className="text-white" />
                                </div>
                                <div>
                                    <p className="font-extrabold text-lg text-base-900 dark:text-base-50 font-mono tracking-widest leading-none">
                                        {preview}
                                    </p>
                                    <p className="text-[12px] font-semibold text-sky-600 dark:text-sky-400 mt-0.5">{previewDiscount}</p>
                                </div>
                            </div>
                            {form.minOrderAmt && (
                                <div className="text-right">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-base-400">Min order</p>
                                    <p className="text-[13px] font-extrabold text-base-700 dark:text-base-200">₹{fmtAmt(form.minOrderAmt)}</p>
                                </div>
                            )}
                        </div>
                        <div className="h-px relative flex items-center">
                            <div className="absolute -left-1.5 w-3 h-3 rounded-full bg-white dark:bg-base-900 border border-base-200 dark:border-base-700" />
                            <div className="flex-1 border-t border-dashed border-sky-200 dark:border-sky-500/30" />
                            <div className="absolute -right-1.5 w-3 h-3 rounded-full bg-white dark:bg-base-900 border border-base-200 dark:border-base-700" />
                        </div>
                        <div className="bg-linear-to-br from-sky-50 to-blue-50 dark:from-sky-900/20 dark:to-blue-900/10 px-5 py-2 flex items-center gap-4 text-[11px] font-semibold text-base-400 dark:text-base-500">
                            {form.expiresAt && <span><Calendar size={10} className="inline mr-1" />Expires {fmtDate(form.expiresAt)}</span>}
                            {form.usageLimit && <span><Users size={10} className="inline mr-1" />{form.usageLimit} uses max</span>}
                            {form.maxDiscountAmt && form.discountType === 'percentage' && (
                                <span>Max save ₹{fmtAmt(form.maxDiscountAmt)}</span>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <div>
                            <label className={labelCls}>Promo Code</label>
                            <input name="code" className={inputCls} value={form.code}
                                onChange={e => setForm(f => ({ ...f, code: e.target.value.toUpperCase().replace(/\s/g, '') }))}
                                placeholder="e.g. SAVE20" maxLength={20} />
                        </div>

                        <div>
                            <label className={labelCls}>Discount Type</label>
                            <div className="flex gap-2">
                                {[
                                    { val: 'percentage', icon: Percent, label: 'Percentage' },
                                    { val: 'flat', icon: IndianRupee, label: 'Flat Amount' },
                                ].map(({ val, icon: Icon, label }) => (
                                    <button key={val} type="button"
                                        onClick={() => setForm(f => ({ ...f, discountType: val }))}
                                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border-2 text-[13px] font-bold transition-all ${form.discountType === val
                                            ? 'border-sky-400 bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400'
                                            : 'border-base-200 dark:border-base-700 text-base-500 hover:border-base-300 bg-white dark:bg-base-800'
                                            }`}>
                                        <Icon size={14} /> {label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className={labelCls}>
                                {form.discountType === 'percentage' ? 'Discount (%)' : 'Discount Amount (₹)'}
                            </label>
                            <div className="relative">
                                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-400 pointer-events-none">
                                    {form.discountType === 'percentage' ? <Percent size={14} /> : <IndianRupee size={14} />}
                                </div>
                                <input name="discountValue" type="number" className={`${inputCls} pl-9`}
                                    value={form.discountValue} onChange={handle}
                                    placeholder={form.discountType === 'percentage' ? '10' : '100'}
                                    min={1} max={form.discountType === 'percentage' ? 100 : undefined} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className={labelCls}>Min Order (₹)</label>
                                <input name="minOrderAmt" type="number" className={inputCls}
                                    value={form.minOrderAmt} onChange={handle} placeholder="0 = no minimum" min={0} />
                            </div>
                            {form.discountType === 'percentage' && (
                                <div>
                                    <label className={labelCls}>Max Discount (₹)</label>
                                    <input name="maxDiscountAmt" type="number" className={inputCls}
                                        value={form.maxDiscountAmt} onChange={handle} placeholder="Leave blank = unlimited" min={0} />
                                </div>
                            )}
                            <div>
                                <label className={labelCls}>Usage Limit</label>
                                <input name="usageLimit" type="number" className={inputCls}
                                    value={form.usageLimit} onChange={handle} placeholder="Leave blank = unlimited" min={1} />
                            </div>
                            <div>
                                <label className={labelCls}>Expires On</label>
                                <input name="expiresAt" type="date" className={inputCls}
                                    value={form.expiresAt} onChange={handle}
                                    min={new Date().toISOString().split('T')[0]} />
                            </div>
                        </div>

                    </div>

                </form>

            </DialogContent>

            <DialogActions sx={{ px: 2.5, pb: 2.5, pt: 1.5, gap: 1.5 }}>

                <Button variant="contained" onClick={onClose} disabled={saving}
                    className="bg-[#434343]! dark:bg-base-700! text-white!"
                    sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 700, fontSize: '13px', fontFamily: 'inherit', px: 3, py: 1.1 }}>
                    Cancel
                </Button>

                <Button
                    type="submit"
                    form="create-promo-form"
                    variant="contained"
                    disabled={saving}
                    loading={saving}
                    loadingPosition="start"
                    startIcon={<Plus size={14} />}
                    loadingIndicator={<Loader2 size={14} className="animate-spin" />}
                    sx={{
                        borderRadius: '10px', textTransform: 'none', fontWeight: 700, fontSize: '13px', fontFamily: 'inherit', px: 3, py: 1.1,
                        background: 'linear-gradient(135deg,#38bdf8,#2563eb)',
                        boxShadow: '0 4px 14px rgba(14,165,233,0.3)',
                        '&:hover': { boxShadow: '0 6px 20px rgba(14,165,233,0.45)', transform: 'translateY(-1px)' },
                        '&.Mui-disabled': { background: 'linear-gradient(135deg,#93c5fd,#60a5fa)', color: '#fff', opacity: 1 }
                    }}>

                    {saving ? 'Creating…' : 'Create Code'}

                </Button>

            </DialogActions>

        </Dialog>

    );

};