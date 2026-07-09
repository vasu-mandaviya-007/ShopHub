
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { useThemeContext } from '../context/ThemeContext';
import { useAuthContext } from '../context/AuthContext';
import CommandPalette from './Commandpalette';
import { ProfileDropdown } from './ProfileDropdown';
import { NotificationDropdown } from './NotificationDropdown';
import { Bell, ChevronDown, Command, Menu, Moon, Search, Sun } from 'lucide-react';



/* ─────────────────────────────────────────────────
   MAIN HEADER
───────────────────────────────────────────────── */
const AdminHeader = ({ collapsed, setCollapsed }) => { 

    const navigate = useNavigate();
    const [notifOpen, setNotifOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [search, setSearch] = useState('');

    const { isDarkMode, toggleTheme } = useThemeContext();
    const { admin, initials, triggerLogout } = useAuthContext();
    const [paletteOpen, setPaletteOpen] = useState(false);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setPaletteOpen(true);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const handleLogout = () => {
        triggerLogout();
    };

    const handleProfileOpen = () => {
        setProfileOpen(!profileOpen); 
        setNotifOpen(false);
    }

    return (
        <header className="h-15 bg-white dark:bg-base-950 border-b border-slate-200 dark:border-base-800 flex items-center px-4 lg:px-6 gap-4 sticky top-0 z-30 shrink-0 transition-colors duration-300">

            <button onClick={() => setCollapsed(p => !p)}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50 transition-colors shrink-0">
                <Menu size={18} />
            </button>

            <button
                onClick={() => setPaletteOpen(true)}
                className="flex-1 max-w-90 relative hidden sm:flex items-center gap-2.5 bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-white/5 rounded-xl py-2 pr-3 pl-3.5 text-left hover:border-accent-300 dark:hover:border-accent-500/30 transition-all group"
            >
                <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-accent-500 transition-colors shrink-0" />
                <span className="flex-1 text-[13px] text-slate-400 dark:text-slate-500">
                    Search orders, products, customers…
                </span>
                <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white dark:bg-base-800 border border-slate-200 dark:border-base-700 text-[10px] font-bold text-slate-400 shrink-0">
                    <Command size={9} />K
                </span>
            </button>

            <button
                onClick={() => setPaletteOpen(true)}
                className="sm:hidden w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-white/5 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors shrink-0"
            >
                <Search size={16} />
            </button>

            <div className="ml-auto! flex items-center gap-2.5">

                <button onClick={toggleTheme}
                    className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-white/5 flex items-center justify-center text-slate-500 hover:bg-slate-200 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50 transition-colors"
                    aria-label="Toggle Dark Mode">
                    {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
                </button>

                <div className="relative">
                    <button onClick={() => { setNotifOpen(o => !o); setProfileOpen(false); }}
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors relative
                            ${notifOpen
                                ? 'bg-accent-50 dark:bg-accent-500/10 border-accent-200 dark:border-accent-500/20 text-accent-500'
                                : 'bg-slate-100 dark:bg-slate-800/50 border-slate-200 dark:border-white/5 text-slate-500 hover:bg-slate-200 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50'}`}>
                        <Bell size={16} />
                        <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-accent-500 border border-white dark:border-slate-900" />
                    </button>
                    <NotificationDropdown open={notifOpen} onClose={() => setNotifOpen(false)} />
                </div>

                <div className="w-px h-6 bg-slate-200 dark:bg-base-800 mx-0.5 hidden sm:block" />

                <div className="relative">
                    <button onClick={handleProfileOpen}
                        className={`flex items-center gap-2 pl-1 pr-1 sm:pr-2.5 py-1 rounded-xl border transition-all duration-200
                            ${profileOpen
                                ? 'border-accent-300 dark:border-accent-500/40 bg-accent-50/50 dark:bg-accent-500/5'
                                : 'border-transparent hover:bg-slate-50 dark:hover:bg-base-800/60'}`}>
                        <div className="w-9 h-9 rounded-xl bg-accent-gradient flex items-center justify-center font-bold text-[13px] text-white cursor-pointer shrink-0 shadow-accent">
                            {initials}
                        </div>
                        <div className="hidden sm:flex flex-col items-start leading-none">
                            <span className="text-[12px] font-bold text-slate-800 dark:text-base-100 max-w-25 truncate">
                                {admin?.name?.split(' ')[0] || 'Admin'}
                            </span>
                            <span className="text-[10px] text-slate-400 mt-0.5">Administrator</span>
                        </div>
                        <ChevronDown size={13} className={`text-slate-400 hidden sm:block transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <ProfileDropdown open={profileOpen} onClose={() => setProfileOpen(false)} admin={admin} initials={initials} onLogout={handleLogout} />
                </div>
            </div>

            <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

            <style>{`
                @keyframes dropFade {
                    from { opacity: 0; transform: translateY(-6px) scale(0.98); }
                    to   { opacity: 1; transform: translateY(0)    scale(1);    }
                }
            `}</style>
        </header>
    );
};

export default AdminHeader;