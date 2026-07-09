import { Package, ShoppingBag, Users } from "lucide-react";
import React, { useEffect, useRef } from "react";




export const NotificationDropdown = ({ open, onClose }) => {

    const ref = useRef(null);
    
    useEffect(() => {
        const fn = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
        document.addEventListener('mousedown', fn);
        return () => document.removeEventListener('mousedown', fn);
    }, [onClose]);

    const notifications = [
        { icon: ShoppingBag, color: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500', title: 'New order placed', desc: 'Order #ORD-8842 — ₹2,499', time: '2 min ago', unread: true },
        { icon: Package, color: 'bg-amber-50 dark:bg-amber-500/10 text-amber-500', title: 'Low stock alert', desc: 'Blue Denim Jacket — 3 left', time: '1 hour ago', unread: true },
        { icon: Users, color: 'bg-accent-50 dark:bg-accent-500/10 text-accent-500', title: 'New customer signed up', desc: 'Riya Sharma joined', time: '3 hours ago', unread: false },
    ];
    const unreadCount = notifications.filter(n => n.unread).length;

    if (!open) return null;

    return (

        <div ref={ref}
            className="absolute right-0 top-[calc(100%+10px)] w-80 bg-white dark:bg-base-900 rounded-2xl shadow-2xl shadow-black/15 dark:shadow-black/40 border border-slate-100 dark:border-base-800 overflow-hidden z-50"
            style={{ animation: 'dropFade .18s ease-out' }}>

            <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100 dark:border-base-800">
                <div className="flex items-center gap-2">
                    <p className="font-extrabold text-slate-900 dark:text-base-50 text-[14px]">Notifications</p>
                    {unreadCount > 0 && (
                        <span className="w-5 h-5 rounded-full bg-accent-500 text-white text-[10px] font-bold flex items-center justify-center">{unreadCount}</span>
                    )}
                </div>
                <button className="text-[11px] font-bold text-accent-500 hover:underline">Mark all read</button>
            </div>

            <div className="max-h-80 overflow-y-auto">

                {notifications.map((n, i) => (

                    <button key={i} className="w-full flex items-start gap-3 px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-base-800/60 transition-colors text-left border-b border-slate-50 dark:border-base-800/60 last:border-0">
                        
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${n.color}`}>
                            <n.icon size={15} />
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                                <p className="text-[13px] font-bold text-slate-800 dark:text-base-100 truncate">{n.title}</p>
                                {n.unread && <span className="w-1.5 h-1.5 rounded-full bg-accent-500 shrink-0" />}
                            </div>
                            <p className="text-[12px] text-slate-400 truncate mt-0.5">{n.desc}</p>
                            <p className="text-[10px] text-slate-300 dark:text-slate-600 mt-1">{n.time}</p>
                        </div>

                    </button>
                ))}

            </div>

            <button className="w-full py-3 text-[12px] font-bold text-accent-500 hover:bg-accent-50 dark:hover:bg-accent-500/10 transition-colors border-t border-slate-100 dark:border-base-800">
                View All Notifications
            </button>

        </div>

    );

};
