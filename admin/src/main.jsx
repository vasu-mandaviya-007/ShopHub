

import { StrictMode, useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

// MUI Imports
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Toaster } from 'react-hot-toast';
import { AppThemeProvider } from './context/ThemeContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';

/* ─────────────────────────────────────────────────
   MUI THEME WRAPPER & LOADING SCREEN
───────────────────────────────────────────────── */
const MuiThemeWrapper = ({ children }) => {
    const [isThemeReady, setIsThemeReady] = useState(false);
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initialDark = savedTheme === 'dark' || (!savedTheme && prefersDark);

        setIsDark(initialDark);

        if (initialDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }

        setIsThemeReady(true);

        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    setIsDark(document.documentElement.classList.contains('dark'));
                }
            });
        });

        observer.observe(document.documentElement, { attributes: true });

        return () => observer.disconnect();
    }, []);

    const muiTheme = useMemo(() => createTheme({
        palette: {
            mode: isDark ? 'dark' : 'light',
            primary: { main: '#3b82f6' },
        },
        typography: { fontFamily: 'inherit' },
        components: {
            MuiPaper: {
                styleOverrides: {
                    root: { backgroundImage: 'none' }
                }
            },
            MuiButton: {
                variants: [
                    {
                        props: { variant: 'dark' },
                        style: {
                            borderRadius: '8px',
                            textTransform: 'none',
                            fontWeight: 700,
                            fontSize: '13px',
                            fontFamily: 'inherit',
                            padding: '6px 24px',

                            // Light Mode (Default) Styles: Black Button
                            backgroundColor: '#434343',
                            color: '#ffffff',
                            '&:hover': {
                                backgroundColor: '#262626',
                            },
                            boxShadow: "0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12)",

                            '&:hover': {
                                boxShadow: "0px 2px 4px -1px rgba(0, 0, 0, 0.5), 0px 4px 5px 0px rgba(0, 0, 0, 0.14), 0px 1px 10px 0px rgba(0, 0, 0, 0.12)",
                            },

                            '&.Mui-disabled': {
                                backgroundColor: '#e5e7eb', 
                                color: '#9ca3af',
                                boxShadow: 'none', 
                                cursor: 'not-allowed', 
                            },

                            // Dark Mode Styles: White Button
                            '.dark &': {
                                backgroundColor: '#f8fafc',
                                color: '#374151',
                                '&:hover': {
                                    backgroundColor: '#e2e8f0',
                                    boxShadow: "0px 2px 4px -1px rgba(255, 255, 255, 0.2), 0px 4px 5px 0px rgba(255, 255, 255, 0.14), 0px 1px 10px 0px rgba(255, 255, 255, 0.12)",
                                },
                                '&.Mui-disabled': {
                                    backgroundColor: '#374151', 
                                    color: '#6b7280', 
                                    boxShadow: 'none',
                                    cursor: 'not-allowed',
                                },
                            },


                        },
                    },
                    {
                        props: { variant: 'primary' },
                        style: {
                            borderRadius: '8px',
                            textTransform: 'none',
                            fontWeight: 700,
                            fontSize: '13px',
                            fontFamily: 'inherit',
                            padding: '6px 24px', 
                            color: '#ffffff', 

                            background: 'linear-gradient(135deg, #38bdf8, #2563eb)',
                            transition: 'all 0.3s ease',

                            '&:hover': {
                                boxShadow: '0 4px 14px rgba(14,165,233,0.4)',
                            },

                            '&.Mui-disabled': {
                                background: '#e0e0e0',
                                color: '#9e9e9e',
                                boxShadow: 'none',
                            }
                        },
                    },
                ],
            },
        }
    }), [isDark]);

    // ── LOADING SCREEN ──
    if (!isThemeReady) {
        return (
            <div className="h-screen w-screen flex flex-col items-center justify-center bg-white dark:bg-base-main transition-colors duration-300">
                <Loader2 className="animate-spin text-accent-500 mb-4" size={40} />
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium animate-pulse tracking-wide">
                    Loading Shopix Admin...
                </p>
            </div>
        );
    }

    return (
        <ThemeProvider theme={muiTheme}>
            {children}
        </ThemeProvider>
    );
};

createRoot(document.getElementById('root')).render(

    <AppThemeProvider>
        <AuthProvider>
            <BrowserRouter>
                <MuiThemeWrapper>
                    <Toaster  />
                    <App />
                </MuiThemeWrapper>
            </BrowserRouter>
        </AuthProvider>
    </AppThemeProvider>

)