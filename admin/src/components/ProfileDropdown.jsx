import { ChevronRight, HelpCircle, LogOut, Settings, Store, User } from "lucide-react";
import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";


export const ProfileDropdown = ({ open, onClose, admin, initials, onLogout }) => {

    const ref = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fn = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
        document.addEventListener('mousedown', fn);
        return () => document.removeEventListener('mousedown', fn);
    }, [onClose]);

    const goTo = (path) => { navigate(path); onClose(); };

    const items = [
        { icon: User, label: 'My Profile', sub: 'View and edit profile', gradient: 'from-sky-400 to-blue-500', tint: 'group-hover:bg-sky-50 dark:group-hover:bg-sky-500/10', path: '/admin/settings?tab=profile' },
        { icon: Settings, label: 'Settings', sub: 'Preferences & account', gradient: 'from-violet-400 to-purple-600', tint: 'group-hover:bg-violet-50 dark:group-hover:bg-violet-500/10', path: '/admin/settings' },
        { icon: Store, label: 'Store Settings', sub: 'Configure your store', gradient: 'from-emerald-400 to-teal-500', tint: 'group-hover:bg-emerald-50 dark:group-hover:bg-emerald-500/10', path: '/admin/settings?tab=store' },
        // { icon: HelpCircle, label: 'Help & Support', sub: 'Docs and contact us', gradient: 'from-amber-400 to-orange-500', tint: 'group-hover:bg-amber-50 dark:group-hover:bg-amber-500/10', path: '/admin/help' },
    ];

    if (!open) return null;

    return (

        <div ref={ref}
            className="absolute right-0 top-[calc(100%+10px)] w-76 rounded-xl bg-white/90 dark:bg-base-900/90 backdrop-blur-xl shadow-2xl shadow-black/15 dark:shadow-black/50 border border-white/60 dark:border-white/10 overflow-hidden z-50"
            style={{ animation: 'dropFade .18s ease-out' }}>

            {/* ── Identity header ── */}
            <button
                onClick={() => goTo('/admin/settings?tab=profile')}
                className="relative w-full px-4 pt-4 pb-4 overflow-hidden text-left bg-linear-to-br from-accent-400 via-accent-500 to-accent-600 group"
            >
                <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(circle,#fff_1px,transparent_1px)] bg-size-[16px_16px]" />
                <div className="absolute -top-10 -right-6 w-32 h-32 bg-white/20 rounded-full blur-2xl" />
                <div className="absolute -bottom-10 -left-6 w-28 h-28 bg-black/10 rounded-full blur-2xl" />

                <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-sm text-white text-[9px] font-bold uppercase tracking-widest border border-white/20">
                    Admin
                </span>

                <div className="relative flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center text-white text-[16px] font-black shrink-0 backdrop-blur-sm shadow-inner">
                        {initials}
                    </div>
                    <div className="min-w-0">
                        <p className="text-white text-[13.5px] font-bold truncate">{admin?.name || 'Admin'}</p>
                        <p className="text-white/70 text-[11px] truncate">{admin?.email || 'admin@store.com'}</p>
                    </div>
                </div>

            </button>

            {/* ── Menu items ── */}
            <div className="p-2">
                {items.map(({ icon: Icon, label, sub, gradient, tint, path }) => (
                    <button key={label} onClick={() => goTo(path)}
                        className={`w-full flex items-center gap-3 px-2.5 py-2.5 rounded-2xl transition-colors text-left group ${tint}`}>
                        <span className={`w-8 h-8 rounded-lg bg-linear-to-br ${gradient} flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform`}>
                            <Icon size={15} className="text-white" />
                        </span>
                        <div className="min-w-0">
                            <p className="text-[12px] font-semibold text-slate-700 dark:text-base-200">{label}</p>
                            <p className="text-[10px] text-slate-400 truncate">{sub}</p>
                        </div>
                        <ChevronRight size={13} className="ml-auto text-slate-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </button>
                ))}
            </div>

            {/* ── Logout ── */}
            <div className="px-2 pb-2">
                <div className="border-t border-slate-100 dark:border-base-800 mb-2" />
                <button onClick={() => { onLogout(); onClose(); }}
                    className="w-full flex items-center gap-3 px-2.5 py-2.5 rounded-2xl text-[13px] font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors group">
                    <span className="w-9 h-9 rounded-xl bg-linear-to-br from-rose-400 to-red-500 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                        <LogOut size={15} className="text-white" />
                    </span>
                    Sign Out
                </button>
            </div>
        </div>
    );
};