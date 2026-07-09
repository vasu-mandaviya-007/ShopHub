
import React, { useState, useEffect, useRef } from 'react';

import {
    User, Lock, Bell, Globe, Palette, Shield,
    Save, Eye, EyeOff, AlertTriangle, Check,
    ChevronRight, Upload, Trash2, RefreshCw, X,
    Edit3,
    Loader2,
    Smartphone, Monitor, AlertCircle, LogOut,
    Settings2

} from 'lucide-react';


import { showToast } from '../components/showToast';
import { useSearchParams } from "react-router-dom";
import { clearCache, deleteAccount, exportData, getAppearance, getNotificationSettings, getProfile, getStoreSettings, updateAppearance, updateNotificationSettings, updateProfile, updateStoreSettings } from '../apis/adminApi';
import AppearanceSection from '../features/adminSettings/AppearanceSection';
import ProfileSection from '../features/adminSettings/ProfileSection';
import SecuritySection from '../features/adminSettings/SecuritySection';
import StoreSection from '../features/adminSettings/StoreSection';
import NotificationsSection from '../features/adminSettings/NotificationSection';
import DangerSection from '../features/adminSettings/DangerSection';
import ProfileSection2 from '../features/adminSettings/ProfileSection';


const inputCls = `
        w-full px-3.5 py-2.5 rounded-lg 
        border border-base-200 dark:border-base-700
        bg-white dark:bg-base-800
        text-[13px] text-base-900 dark:text-base-50
        outline-none
        focus:ring-2 
        disabled:bg-base-50 dark:disabled:bg-base-800/60
        disabled:text-base-400 dark:disabled:text-base-500
        disabled:cursor-not-allowed
        transition-all placeholder-base-300 dark:placeholder-base-600
    `;

const labelCls = 'text-[11px] font-bold uppercase tracking-widest text-base-400 mb-1.5 block';


/* ─────────────────────────────────────────────────
   SIDEBAR NAV
───────────────────────────────────────────────── */
const SECTIONS = [
    {
        id: 'profile',
        label: 'Profile',
        icon: User,
        accent: 'from-sky-400 to-blue-500',
        bg_tint: 'bg-sky-500/10',
    },
    {
        id: 'security',
        label: 'Security',
        icon: Lock,
        accent: 'from-violet-400 to-purple-600',
        bg_tint: 'bg-violet-500/10',
    },
    {
        id: 'store',
        label: 'Store Settings',
        icon: Globe,
        accent: 'from-emerald-400 to-teal-500',
        bg_tint: 'bg-emerald-500/10',
    },
    {
        id: 'notifications',
        label: 'Notifications',
        icon: Bell,
        accent: 'from-amber-400 to-orange-500',
        bg_tint: 'bg-amber-500/10',
    },
    {
        id: 'appearance',
        label: 'Appearance',
        icon: Palette,
        accent: 'from-rose-400 to-pink-500',
        bg_tint: 'bg-rose-500/10',
    },
];

const DANGER_SECTION = { id: 'danger', label: 'Danger Zone', icon: Shield, accent: 'from-rose-500 to-red-600' };

/* ─────────────────────────────────────────────────
   MAIN SETTINGS PAGE
───────────────────────────────────────────────── */
const AdminSettings = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const urlTab = searchParams.get('tab');

    const isValidTab = SECTIONS.some(section => section.id === urlTab) || DANGER_SECTION.id === urlTab;

    const activeSection = isValidTab ? urlTab : 'profile';

    useEffect(() => {
        
        if (!isValidTab) {
            setSearchParams({ tab: 'profile' }, { replace: true });
        }

    }, [urlTab, isValidTab, setSearchParams]);


    const handleTabChange = (id) => {
        setSearchParams({ tab: id });
    };

    const SECTION_COMPONENTS = {
        profile: <ProfileSection labelCls={labelCls} inputCls={inputCls} />,
        security: <SecuritySection labelCls={labelCls} inputCls={inputCls} />,
        store: <StoreSection labelCls={labelCls} inputCls={inputCls} />,
        notifications: <NotificationsSection labelCls={labelCls} inputCls={inputCls} />,
        appearance: <AppearanceSection labelCls={labelCls} inputCls={inputCls} />,
        danger: <DangerSection labelCls={labelCls} inputCls={inputCls} />,
    };

    return (
        <div className="flex gap-6 w-full h-full p-2 mx-auto">
            <style>{`
                @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
                .afu{animation:fadeUp .3s ease both}
            `}</style>

            <div className="hidden lg:flex flex-col gap-1 w-52 shrink-0 sticky top-1 self-start">

                <div className="flex items-center gap-3 pb-6 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-base-900 dark:bg-white flex items-center justify-center shadow-lg">
                        <Settings2 size={20} className="text-white dark:text-base-900" />
                    </div>
                    <div>
                        <h2 className="text-base font-extrabold text-base-900 dark:text-white tracking-wide">Settings</h2>
                        <p className="text-[12px] font-medium text-base-500 dark:text-base-400">Manage workspace</p>
                    </div>
                </div>

                {SECTIONS.map(({ id, label, icon: Icon, bg_tint, accent }) => {

                    const isActive = activeSection === id;

                    return (

                        <button
                            key={id}
                            onClick={() => handleTabChange(id)}
                            className={`relative overflow-hidden border flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-semibold text-left transition-all duration-150
                            ${isActive
                                    ? 'text-base-900 dark:text-base-50 shadow-sm border-base-200 dark:border-base-800'
                                    : 'text-base-500 dark:text-base-400 hover:bg-white/60 dark:hover:bg-base-800/40 hover:text-base-800 border-transparent dark:hover:text-base-200'}`}
                        >

                            {isActive && <div className={`absolute inset-0 ${bg_tint} opacity-100  transition-all duration-300`} />}
                            {!isActive && <div className="absolute inset-0 bg-base-100/0 group-hover:bg-base-100/80 dark:group-hover:bg-base-800/50  transition-colors duration-200" />}

                            <div className={`w-6 h-6 rounded-lg bg-linear-to-br ${accent} flex items-center justify-center shrink-0`}>
                                <Icon size={12} className="text-white" />
                            </div>

                            {label}

                            {isActive && <ChevronRight size={13} className="ml-auto text-base-400" />}

                        </button>

                    )

                })}

                <div className="my-2 border-t border-base-200 dark:border-base-800" />

                <button
                    onClick={() => handleTabChange(DANGER_SECTION.id)}
                    className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold text-left transition-all duration-150
                        ${activeSection === DANGER_SECTION.id
                            ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-500/20'
                            : 'text-base-500 dark:text-base-400 hover:bg-rose-50/60 dark:hover:bg-rose-500/5 hover:text-rose-600 dark:hover:text-rose-400 border border-transparent'}`}
                >
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-all duration-150 bg-linear-to-br from-rose-500 to-red-600 `}>
                        <Shield size={12} className={activeSection === DANGER_SECTION.id ? 'text-white' : 'text-white transition-colors'} />
                    </div>
                    {DANGER_SECTION.label}
                    {activeSection === DANGER_SECTION.id && <ChevronRight size={13} className="ml-auto text-rose-400" />}
                </button>

            </div>

            {/* ── Mobile tab bar ── */}
            <div className="flex lg:hidden gap-1 flex-wrap mb-2 w-full">
                {SECTIONS.map(({ id, label, icon: Icon }) => (
                    <button key={id} onClick={() => handleTabChange(id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12px] font-bold transition-all
                            ${activeSection === id
                                ? 'bg-base-900 dark:bg-base-50 text-white dark:text-base-900'
                                : 'bg-white dark:bg-base-900 text-base-500 border border-base-200 dark:border-base-800'}`}>
                        <Icon size={12} />
                        {label}
                    </button>
                ))}
            </div>

            {/* ── Content ── */}
            <div className="flex-1 min-w-0">
                <div key={activeSection} className="afu">
                    {SECTION_COMPONENTS[activeSection]}
                </div>
            </div>
        </div>
    );
};



export default AdminSettings;


