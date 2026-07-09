
import { Button, Dialog, DialogContent } from "@mui/material";
import { Loader2, Ticket, ToggleLeft } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { IoClose, IoWarning } from "react-icons/io5";
import { dialogSx, fmtAmt, ZoomTransition } from "./promoUtils";
import { showToast } from "../../components/showToast";
import { deactivatePromoCode } from "../../apis/adminPromoApi";


export const DeactivateModal = ({ open, promo, onClose, onDeactivated }) => {


    const [loading, setLoading] = useState(false);

    const isMountedRef = useRef(true);
    
    useEffect(() => {
        isMountedRef.current = true;
        return () => { isMountedRef.current = false; };
    }, []);

    const handleDeactivate = async () => {
        setLoading(true);
        try {
            const data = await deactivatePromoCode(promo._id || promo.id);

            if (!isMountedRef.current) return;

            if (data.success) {
                showToast('Promo code deactivated successfully.', 'success');
                onDeactivated?.(promo._id || promo.id);
                onClose();
            } else {
                showToast(data.error || 'Failed to deactivate promo code.', 'error');
            }
        } catch (err) {
            const errorMessage = err.response?.data?.error || 'Network error. Please try again.';
            showToast(errorMessage, 'error');
        } finally {
            if (isMountedRef.current) setLoading(false);
        }
    };

    if (!promo) return null;

    return (

        <Dialog open={open} slots={{ transition: ZoomTransition }} keepMounted fullWidth maxWidth="xs" onClose={onClose} sx={dialogSx}>

            <DialogContent sx={{ textAlign: 'center', py: 4, px: 3 }}>

                <IoClose onClick={onClose} className="absolute top-4 right-4 text-2xl text-base-400 cursor-pointer hover:text-base-600 transition-colors" />

                <div className="relative mb-5 inline-block">
                    <div className="w-16 h-16 bg-amber-50 dark:bg-amber-500/10 text-amber-500 rounded-2xl flex items-center justify-center mx-auto">
                        <ToggleLeft size={28} />
                    </div>
                    <span className="absolute inset-0 rounded-2xl border-2 border-amber-300/50 dark:border-amber-500/25 animate-ping" />
                </div>

                <h3 className="text-xl font-extrabold text-base-900 dark:text-base-50 mb-2">Deactivate Code?</h3>

                <div className="flex items-center justify-between gap-3 my-4 px-4 py-3 rounded-lg bg-base-50 dark:bg-base-800 border border-base-100 dark:border-white/6">
                    <div className="flex items-center gap-2">
                        <Ticket size={14} className="text-sky-500 shrink-0" />
                        <span className="font-extrabold text-[14px] font-mono text-base-800 dark:text-base-100 tracking-widest">{promo.code}</span>
                    </div>
                    <span className="text-[12px] font-bold text-sky-600 dark:text-sky-400">
                        {promo.discountType === 'percentage' ? `${promo.discountValue}% off` : `₹${fmtAmt(promo.discountValue)} off`}
                    </span>
                </div>

                <div className="flex items-start gap-3 bg-amber-50 dark:bg-amber-500/10 border-l-4 border-amber-500 p-3 rounded-r-xl text-left mb-5">
                    <IoWarning className="text-amber-500 text-lg mt-0.5 shrink-0" />
                    <div>
                        <p className="text-amber-700 dark:text-amber-400 font-bold text-[13px]">This won't delete the code</p>
                        <p className="text-amber-600 dark:text-amber-500 font-medium text-[12px]">Customers won't be able to use it, but usage history is preserved. You can reactivate it later.</p>
                    </div>
                </div>

                <div className="flex gap-3">
                    <Button fullWidth variant="outlined" onClick={onClose}
                        sx={{ borderRadius: '12px', textTransform: 'none', fontWeight: 700, fontSize: '13px', fontFamily: 'inherit', borderColor: '#e2e8f0', color: '#64748b', py: 1.2 }}>
                        Cancel
                    </Button>
                    <Button fullWidth variant="contained" onClick={handleDeactivate} disabled={loading}
                        startIcon={loading ? <Loader2 size={14} className="animate-spin" /> : <ToggleLeft size={14} />}
                        sx={{ borderRadius: '12px', textTransform: 'none', fontWeight: 700, fontSize: '13px', fontFamily: 'inherit', py: 1.2, bgcolor: '#f59e0b', boxShadow: '0 4px 14px rgba(245,158,11,0.28)', '&:hover': { bgcolor: '#d97706', boxShadow: '0 6px 20px rgba(245,158,11,0.38)' } }}>
                        {loading ? 'Deactivating…' : 'Deactivate'}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};