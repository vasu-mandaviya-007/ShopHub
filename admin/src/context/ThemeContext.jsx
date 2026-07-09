
import React, { createContext, useContext, useState, useEffect } from 'react';
import { getAppearance, updateAppearance } from '../apis/adminApi';
import { showToast } from '../components/showToast';

const ThemeContext = createContext();

const ACCENT_CLASSES = [
    'theme-sky', 'theme-violet', 'theme-emerald', 'theme-rose',
    'theme-amber', 'theme-indigo', 'theme-pink', 'theme-ocean', 'theme-sunset'
];

export const AppThemeProvider = ({ children }) => {

    const [theme, setThemeState] = useState(() => localStorage.getItem('theme') || 'system');
    const [accent, setAccentState] = useState(() => localStorage.getItem('admin-accent') || 'sky');
    const [compact, setCompactState] = useState(() => localStorage.getItem('admin-compact') === 'true');
    const [isDarkMode, setIsDarkMode] = useState(false);

    const applyThemeToDOM = (t) => {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const isDark = t === 'dark' || (t === 'system' && prefersDark);
        document.documentElement.classList.toggle('dark', isDark);
        setIsDarkMode(isDark);
        localStorage.setItem('theme', t);
    };

    const applyAccentToDOM = (a) => {
        const root = document.documentElement;
        root.classList.remove(...ACCENT_CLASSES);
        if (a && a !== 'sky') root.classList.add(`theme-${a}`);
        localStorage.setItem('admin-accent', a);
    };

    const applyCompactToDOM = (c) => {
        document.body.classList.toggle('compact-mode', c);
        localStorage.setItem('admin-compact', String(c));
    };

    useEffect(() => {

        applyThemeToDOM(theme);
        applyAccentToDOM(accent);
        applyCompactToDOM(compact);
 
        const syncFromDB = async () => {

            const token = localStorage.getItem('admin-token');
            if (!token) {
                return; 
            }

            try {
                const data = await getAppearance();
                if (data.success && data.appearance) {
                    const { theme: dbTheme, accent: dbAccent, compact: dbCompact } = data.appearance;
                    setThemeState(dbTheme);
                    setAccentState(dbAccent);
                    setCompactState(dbCompact); 
                }
            } catch (err) {
                console.warn('DB Appearance sync failed', err);
            }
        };
        syncFromDB();

        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const systemThemeHandler = () => {
            if (localStorage.getItem('theme') === 'system') {
                applyThemeToDOM('system');
            }
        };
        mq.addEventListener('change', systemThemeHandler);
        return () => mq.removeEventListener('change', systemThemeHandler);
    }, []);

    useEffect(() => { applyThemeToDOM(theme); }, [theme]);
    useEffect(() => { applyAccentToDOM(accent); }, [accent]);
    useEffect(() => { applyCompactToDOM(compact); }, [compact]);


    const saveToDatabase = async (newSettings) => {
        try {
            await updateAppearance({ theme, accent, compact, ...newSettings });
            return { success: true };
        } catch (err) {
            console.error("Theme DB sync failed", err);
            return { success: false, error: err };
        }
    };

    const changeTheme = (newTheme) => {
        setThemeState(newTheme);
    };

    const changeAccent = (newAccent) => {
        setAccentState(newAccent);
    };

    const changeCompact = (isCompact) => {
        setCompactState(isCompact);
    };

    const toggleTheme = () => {
        const nextTheme = isDarkMode ? 'light' : 'dark';
        setThemeState(nextTheme);
        saveToDatabase({ theme: nextTheme });
    };

    const value = {
        theme, isDarkMode, changeTheme, toggleTheme,
        accent, changeAccent,
        compact, changeCompact,
        saveToDatabase
    };

    return (
        <ThemeContext.Provider value={value}>
            {children} 
        </ThemeContext.Provider>
    );
};

export const useThemeContext = () => {
    return useContext(ThemeContext);
};