import React, { useState } from 'react';

import { X, Loader2, CheckCircle2 } from 'lucide-react';
import { activatePromoCode } from '../../apis/adminPromoApi';
import { showToast } from '../../components/showToast';

export const ActivateModal = ({ open, promo, onClose, onActivated }) => {
    const [loading, setLoading] = useState(false);

    if (!open || !promo) return null;

    const handleActivate = async () => {
        setLoading(true);
        try {
            const data = await activatePromoCode(promo._id || promo.id);
            if (data.success) {
                showToast('Promo code activated successfully.', 'success');
                onActivated?.(promo._id || promo.id);
                onClose();
            } else {
                showToast(data.error || 'Failed to activate.', 'error');
            }
        } catch (err) {
            showToast(err.response?.data?.error || 'Network error. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-base-950/60 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-sm bg-white dark:bg-base-900 rounded-2xl shadow-xl p-6 text-center animate-in zoom-in-95 duration-200">
                <button onClick={onClose} className="absolute right-4 top-4 text-base-400 hover:text-base-600 transition-colors">
                    <X size={20} />
                </button>
                
                <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={28} className="text-emerald-500" />
                </div>
                
                <h3 className="text-lg font-bold text-base-900 dark:text-white mb-2">Activate Promo Code?</h3>
                <p className="text-sm text-base-500 dark:text-base-400 mb-6">
                    Are you sure you want to activate <strong className="text-base-900 dark:text-white">{promo.code}</strong>? Users will be able to use it again.
                </p>
                
                <div className="flex gap-3">
                    <button onClick={onClose} disabled={loading} className="flex-1 py-2.5 rounded-lg border border-base-200 dark:border-base-700 text-sm font-bold text-base-600 dark:text-base-300 hover:bg-base-50 dark:hover:bg-base-800 transition-colors">
                        Cancel
                    </button>
                    <button onClick={handleActivate} disabled={loading} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold shadow-md transition-colors disabled:opacity-70">
                        {loading ? <Loader2 size={16} className="animate-spin" /> : 'Yes, Activate'}
                    </button>
                </div>
            </div>
        </div>
    );
};