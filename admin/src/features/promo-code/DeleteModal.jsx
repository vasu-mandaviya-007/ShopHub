import { Button, Dialog, DialogContent } from "@mui/material";
import { AlertTriangle, Loader2, Ticket, Trash2 } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { IoClose, IoWarning } from "react-icons/io5";
import { dialogSx, fmtAmt, ZoomTransition } from "./promoUtils";
import { showToast } from "../../components/showToast";
import { deletePromoCode } from "../../apis/adminPromoApi";

export const DeleteModal = ({ open, promo, onClose, onDeleted }) => {

    const [loading, setLoading] = useState(false);

    const isMountedRef = useRef(true);
    useEffect(() => {
        isMountedRef.current = true;
        return () => { isMountedRef.current = false; };
    }, []);

    const handleDelete = async () => {

        setLoading(true);

        try {
            const data = await deletePromoCode(promo._id || promo.id);

            if (!isMountedRef.current) return;

            if (data.success) {
                showToast('Promo code deleted permanently.', 'success');
                onDeleted?.(promo._id || promo.id);
                onClose();
            } else {
                showToast(data.error || 'Failed to delete promo code.', 'error');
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
                    <div className="w-16 h-16 bg-red-50 dark:bg-red-500/10 text-red-500 rounded-2xl flex items-center justify-center mx-auto">
                        <Trash2 size={28} />
                    </div>
                    <span className="absolute inset-0 rounded-2xl border-2 border-red-300/50 dark:border-red-500/25 animate-ping" />
                </div>

                <h3 className="text-xl font-extrabold text-base-900 dark:text-base-50 mb-2">Delete Permanently?</h3>

                <div className="flex items-center justify-between gap-3 my-4 px-4 py-3 rounded-lg bg-base-50 dark:bg-base-800 border border-base-100 dark:border-white/6">
                    <div className="flex items-center gap-2">
                        <Ticket size={14} className="text-sky-500 shrink-0" />
                        <span className="font-extrabold text-[14px] font-mono text-base-800 dark:text-base-100 tracking-widest">{promo.code}</span>
                    </div>
                    <span className="text-[12px] font-bold text-sky-600 dark:text-sky-400">
                        {promo.discountType === 'percentage' ? `${promo.discountValue}% off` : `₹${fmtAmt(promo.discountValue)} off`}
                    </span>
                </div>

                <div className="flex items-start gap-3 bg-red-50 dark:bg-red-500/10 border-l-4 border-red-500 p-3 rounded-r-xl text-left mb-5">
                    <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={18} />
                    <div>
                        <p className="text-red-700 dark:text-red-400 font-bold text-[13px]">This cannot be undone</p>
                        <p className="text-red-600 dark:text-red-500 font-medium text-[12px]">
                            The code and its usage history will be permanently removed. If you just want to stop customers from using it, use Deactivate instead.
                        </p>
                    </div>
                </div>

                <div className="flex gap-3">

                    <Button fullWidth variant="dark" onClick={onClose} sx={{ py: 1.1 }}>
                        Cancel
                    </Button>

                    {/* <Button fullWidth variant="contained" onClick={handleDelete} disabled={loading}
                        startIcon={loading ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                        sx={{ borderRadius: '12px', textTransform: 'none', fontWeight: 700, fontSize: '13px', fontFamily: 'inherit', py: 1.2, bgcolor: '#ef4444', boxShadow: '0 4px 14px rgba(239,68,68,0.28)', '&:hover': { bgcolor: '#dc2626', boxShadow: '0 6px 20px rgba(239,68,68,0.38)' } }}>
                        {loading ? 'Deleting…' : 'Delete Permanently'}
                    </Button> */}

                    <Button
                        fullWidth
                        variant="contained"
                        color="error"
                        onClick={handleDelete}
                        disabled={loading}
                        loading={loading}
                        loadingPosition="start"
                        startIcon={<Trash2 size={14} />}
                        loadingIndicator={<Loader2 size={14} className="animate-spin" />}
                        sx={{
                            borderRadius: '8px',
                            textTransform: 'none',
                            fontWeight: 700,
                            fontSize: '13px',
                            fontFamily: 'inherit',
                            py: 1.2,
                            bgcolor: '#ef4444',
                            boxShadow: '0 4px 14px rgba(239,68,68,0.28)',
                            '&:hover': { bgcolor: '#dc2626', boxShadow: '0 6px 20px rgba(239,68,68,0.38)' }
                        }}
                    >
                        {loading ? 'Deleting…' : 'Delete Permanently'}
                    </Button>

                </div>

            </DialogContent>

        </Dialog>
    );
};