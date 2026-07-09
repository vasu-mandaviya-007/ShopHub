

import { Zoom } from "@mui/material";
import React from "react";

export const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
export const fmtAmt = (n) => Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });
export const isExpired = (d) => d && new Date(d) < new Date();

/* ── MUI dialog paper ── */
export const dialogSx = {
    '& .MuiDialog-paper': {
        borderRadius: '16px',
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.05), rgba(255,255,255,0.05))',
    },
};
export const ZoomTransition = React.forwardRef((props, ref) => <Zoom ref={ref} {...props} />);

export const inputCls = `
    w-full px-3.5 py-2.5 rounded-md
    border border-base-200 dark:border-base-700
    bg-white dark:bg-base-800
    text-[13px] text-base-900 dark:text-base-50
    outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/10
    transition-all placeholder-base-300 dark:placeholder-base-600
`;
export const labelCls = 'text-[11px] font-bold uppercase tracking-widest text-base-500 dark:text-base-500 mb-1.5 block';

export const SORT_OPTIONS = [
    { val: 'newest', label: 'Newest first' },
    { val: 'oldest', label: 'Oldest first' },
    { val: 'mostUsed', label: 'Most used' },
    { val: 'expiringSoon', label: 'Expiring soon' },
    { val: 'codeAZ', label: 'Code A–Z' },
];

export const sortPromos = (list, sortBy) => {
    const arr = [...list];
    switch (sortBy) {
        case 'oldest':
            return arr.sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));
        case 'mostUsed':
            return arr.sort((a, b) => (b.usedCount || 0) - (a.usedCount || 0));
        case 'expiringSoon':
            return arr.sort((a, b) => {
                if (!a.expiresAt && !b.expiresAt) return 0;
                if (!a.expiresAt) return 1;   // "never expires" sorts last
                if (!b.expiresAt) return -1;
                return new Date(a.expiresAt) - new Date(b.expiresAt);
            });
        case 'codeAZ':
            return arr.sort((a, b) => (a.code || '').localeCompare(b.code || ''));
        case 'newest':
        default:
            return arr.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    }
};