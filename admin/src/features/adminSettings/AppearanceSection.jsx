
import React, { useState, useEffect } from 'react';

import { Palette, Check, RefreshCw, Loader2, Undo, RotateCw, Moon, MoonStar, Info } from 'lucide-react';
import { IoSunnyOutline, IoMoon } from 'react-icons/io5';

import { IconButton } from '@mui/material';

import { showToast } from '../../components/showToast';
import { getAppearance, updateAppearance } from '../../apis/adminApi';

import SectionCard from '../../components/ui/SectionCard';

import { useThemeContext } from '../../context/ThemeContext';
import { useAuthContext } from '../../context/AuthContext';


const labelCls = 'text-[11px] font-bold uppercase tracking-widest text-base-400 mb-2 block';


const THEMES = [
    { val: 'light', label: 'Light', icon: <IoSunnyOutline className='text-orange-400' /> },
    { val: 'dark', label: 'Dark', icon: <IoMoon className='text-gray-500' /> },
    { val: 'system', label: 'System', icon: '💻' },
];


const ACCENTS = [
    { val: 'sky', label: 'Sky', color: 'color-sky-500' },
    { val: 'violet', label: 'Violet', color: 'color-violet-500' },
    { val: 'emerald', label: 'Emerald', color: 'color-emerald-500' },
    { val: 'rose', label: 'Rose', color: 'color-rose-500' },
    { val: 'amber', label: 'Amber', color: 'color-amber-500' },
    { val: 'indigo', label: 'Indigo', color: 'color-indigo-500' },
    { val: 'pink', label: 'Pink', color: 'color-pink-500' },
    { val: 'ocean', label: 'Ocean', color: 'color-cyan-500' },
    { val: 'sunset', label: 'Sunset', color: 'color-orange-500' },
];


const AppearanceSection = () => {

    const {
        theme, changeTheme,
        accent, changeAccent,
        compact, changeCompact,
        saveToDatabase
    } = useThemeContext();

    const { admin } = useAuthContext();

    const [saving, setSaving] = useState(false);
    const [reset, setReset] = useState(false);

    const isDemo = admin?.isDemo;

    const handleThemeChange = (t) => {
        changeTheme(t);
    };

    const handleAccentChange = (a) => {
        changeAccent(a);
    };

    const handleCompactChange = (val) => {
        changeCompact(val);
    };

    /* ── Persist to DB ── */
    const handleSave = async () => {
        setSaving(true);
        try {

            const data = await saveToDatabase({ theme, accent, compact });

            if (data.success !== false && !data.error) {
                showToast?.('Appearance settings saved!', 'success');
            } else {
                showToast?.(data.error || 'Failed to save.', 'error');
            }
        } catch(err) {
            console.log(err);
            
            showToast?.('Saved locally (API not connected).', 'success');
        } finally {
            setSaving(false);
        }
    };

    return (

        <SectionCard
            title="Appearance"
            subtitle="Customize the look and feel of your admin panel"
            icon={Palette}
            accent="from-rose-400 to-pink-500"
            action={
                <IconButton onClick={() => setReset(!reset)} className='transition-colors! bg-base-200! hover:bg-base-300!  dark:text-white! rounded-full! dark:bg-white/15! dark:hover:bg-white/20!'>
                    <RotateCw size={16} />
                </IconButton>
            }
        >

            <div className="flex flex-col gap-6">

                {/* ── Theme ── */}
                <div>
                    <label className={labelCls}>Theme</label>
                    <div className="grid grid-cols-3 gap-3">
                        {THEMES.map(({ val, label, icon }) => (

                            <button
                                key={val}
                                type="button"
                                onClick={() => handleThemeChange(val)}
                                className={`relative overflow-hidden flex flex-col items-center gap-2.5 py-5 rounded-xl border text-[13px] font-bold transition-all duration-300
                                    ${theme === val
                                        ? "border-accent-500 bg-accent-50 dark:bg-accent-500/10 text-accent-600 dark:text-accent-400 shadow-accent"
                                        : "border-base-200 dark:border-base-700 text-base-500 dark:text-base-400 hover:border-base-300 dark:hover:border-base-600 bg-white dark:bg-base-800"
                                    }
                                `}
                            >
                                {/* Active indicator */}
                                {theme === val && (
                                    <>
                                        <div className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-accent-500" />

                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-16 w-8 bg-accent-500/30 blur-xl" />
                                    </>
                                )}

                                <span className="text-2xl leading-none">{icon}</span>
                                {label}
                            </button>


                        ))}
                    </div>
                </div>

                {/* ── Accent colour ── */}
                <div>

                    <label className={labelCls}>Accent Color</label>

                    <p className="text-[11px] text-base-400 -mt-1 mb-3">
                        Changes button colors, active states, and highlights everywhere in the admin panel.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">

                        {ACCENTS.map(({ val, label, color }) => (

                            <button key={val} type="button" onClick={() => handleAccentChange(val)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-[13px] font-semibold transition-all duration-200 text-left
                                ${accent === val
                                        ? 'border-accent-400 bg-accent-50 dark:bg-accent-500/10 shadow-sm shadow-accent'
                                        : 'border-base-200 dark:border-base-700 text-base-600 dark:text-base-300 hover:border-base-300 dark:hover:border-base-600 bg-white dark:bg-base-800'}`}
                            >

                                {/* Colour */}
                                <span
                                    className="w-8 h-8 rounded-xl shrink-0 shadow-sm"
                                    style={{ background: `linear-gradient(135deg,color-mix(in srgb,var(--${color}) 80%, transparent),var(--${color}))` }}
                                />

                                <span className="flex-1">{label}</span>

                                {/* Live mini preview */}
                                <span
                                    className="px-3 py-1 rounded-lg text-white text-[11px] font-bold"
                                    style={{ background: `linear-gradient( 135deg, color-mix(in srgb, var(--${color}) 80%, transparent), var(--${color}))` }}
                                >
                                    Preview
                                </span>

                                {accent === val && (
                                    <Check size={15} className="text-accent-500 shrink-0" />
                                )}

                            </button>

                        ))}

                    </div>

                </div>

                {/* ── Compact mode ── */}
                {/* <div className="flex items-center justify-between px-4 py-4 rounded-2xl bg-base-50 dark:bg-base-800 border border-base-100 dark:border-base-700">
                    <div>
                        <p className="text-[13px] font-semibold text-base-800 dark:text-base-100">Compact Mode</p>
                        <p className="text-[11px] text-base-400 mt-0.5">Reduce spacing for denser information display</p>
                    </div>
                    <button type="button" onClick={() => handleCompactChange(!compact)}
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200
                        ${compact ? 'bg-accent-gradient shadow-md shadow-accent' : 'bg-base-200 dark:bg-base-700'}`}>
                        <span className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-md transform transition-transform duration-200 ${compact ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                </div> */}

                {/* ── Save button ── */}
                <div className="flex justify-end mt-5 mb-3">
                    {isDemo ? (
                        <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400 text-[13px] font-bold border border-sky-100 dark:border-sky-500/20">
                            <Info size={16} />
                            Auto-saved locally in Demo Mode
                        </div>
                    ) : (
                        <button onClick={handleSave} disabled={saving}
                            className="flex items-center gap-2 px-7 py-3 rounded-xl bg-accent-gradient text-white text-[13px] font-bold shadow-md shadow-accent hover:shadow-accent-lg hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0">
                            {saving
                                ? <><Loader2 size={14} className="animate-spin" /> Saving…</>
                                : <><Palette size={14} /> Apply Changes</>}
                        </button>
                    )}
                </div>

            </div>

        </SectionCard>

    );
};


export default AppearanceSection;