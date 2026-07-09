import React, { useState, useEffect, useRef } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

const ThemeToggle = () => {
    // Local storage se theme get karo ya default 'system' rakho
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'system');
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Theme apply karne ka logic
    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');

        if (theme === 'system') {
            const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            root.classList.add(systemTheme);
        } else {
            root.classList.add(theme);
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    // Outside click par dropdown close karne ke liye
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const options = [
        { value: 'light', icon: Sun, label: 'Light' },
        { value: 'dark', icon: Moon, label: 'Dark' },
        { value: 'system', icon: Monitor, label: 'System' }
    ];

    const CurrentIcon = options.find(o => o.value === theme)?.icon || Monitor;

    return (
        <div className="fixed top-6 right-6 z-50" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm transition-colors outline-none focus:border-accent-400"
                aria-label="Toggle theme"
            >
                <CurrentIcon size={18} />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-36 p-1.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg flex flex-col gap-1">
                    {options.map(({ value, icon: Icon, label }) => (
                        <button
                            key={value}
                            onClick={() => { setTheme(value); setIsOpen(false); }}
                            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-semibold transition-colors ${theme === value
                                    ? 'text-accent-600 dark:text-accent-400 bg-accent-50 dark:bg-accent-500/10'
                                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                }`}
                        >
                            <Icon size={15} /> {label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ThemeToggle;