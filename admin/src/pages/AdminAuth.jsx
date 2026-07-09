
import React, { useState, useRef, useEffect } from 'react';
import { Mail, Loader2, ArrowRight, ArrowLeft, ShieldCheck, KeyRound, RotateCw, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';
import { sendOtp, verifyOtp } from '../apis/adminApi';
import { showToast } from '../components/showToast';
import ThemeToggle from '../components/ThemeToggle';

const ADMIN_DASHBOARD_ROUTE = '/admin/dashboard';
const OTP_LENGTH = 6;
const RESEND_COOLDOWN = 30;

const AdminAuth = () => {

    const { login } = useAuthContext();
    const navigate = useNavigate();

    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(''));
    const [loading, setLoading] = useState(false);
    const [demoLoading, setDemoLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [cooldown, setCooldown] = useState(0);

    const otpRefs = useRef([]);

    // Countdown ticker for resend OTP
    useEffect(() => {
        if (cooldown <= 0) return;
        const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
        return () => clearTimeout(timer);
    }, [cooldown]);

    const otp = otpDigits.join('');

    const resetFeedback = () => {
        setError('');
        setMessage('');
    };

    const handleSendOTP = async (e) => {
        e.preventDefault();
        if (!email.trim() || !email.includes('@')) {
            setError('Enter a valid email address.');
            return;
        }

        setLoading(true);
        resetFeedback();

        try {
            const data = await sendOtp(email);

            if (data.success) {
                setMessage(data.message || 'OTP sent. Check your inbox.');
                setOtpDigits(Array(OTP_LENGTH).fill(''));
                setStep(2);
                setCooldown(RESEND_COOLDOWN);
            } else {
                setError(data.error || 'Failed to send OTP.');
            }
        } catch (err) {
            const msg = err.response?.data?.error || 'Network connection error.';
            setError(msg);
            showToast(msg, 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = async () => {
        if (cooldown > 0 || loading) return;
        setLoading(true);
        resetFeedback();

        try {
            const data = await sendOtp(email);
            if (data.success) {
                setMessage('New OTP sent.');
                setOtpDigits(Array(OTP_LENGTH).fill(''));
                otpRefs.current[0]?.focus();
                setCooldown(RESEND_COOLDOWN);
            } else {
                setError(data.error || 'Failed to resend OTP.');
            }
        } catch (err) {
            const msg = err.response?.data?.error || 'Network connection error.';
            setError(msg);
            showToast(msg, 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        if (otp.length < OTP_LENGTH) {
            setError(`Enter the ${OTP_LENGTH}-digit code.`);
            return;
        }

        setLoading(true);
        setError('');

        try {
            const data = await verifyOtp({ email, otp });

            if (data.success) {
                await login(data.token, data.admin);
                navigate(ADMIN_DASHBOARD_ROUTE);
            } else {
                setError(data.error || 'Invalid OTP.');
            }
        } catch (err) {
            const msg = err.response?.data?.error || 'Network error.'; 
            setError(msg);
            showToast(msg, 'error');
        } finally {
            setLoading(false);
        }
    }; 

    const handleDemoLogin = async () => {
        setDemoLoading(true);
        resetFeedback();

        try {
            const data = await verifyOtp({ email: import.meta.env.VITE_DEMO_ADMIN_EMAIL, otp: import.meta.env.VITE_DEMO_ADMIN_OTP });

            if (data.success) {
                await login(data.token, data.admin);
                navigate(ADMIN_DASHBOARD_ROUTE);
            } else {
                setError(data.error || 'Demo login is unavailable right now.');
            }
        } catch (err) {
            const msg = err.response?.data?.error || 'Network error.';
            setError(msg);
            showToast(msg, 'error');
        } finally {
            setDemoLoading(false);
        }
    };

    const handleBackToEmail = () => {
        resetFeedback();
        setOtpDigits(Array(OTP_LENGTH).fill(''));
        setStep(1);
    };

    // ── OTP box handling ──
    const handleOtpChange = (index, value) => {
        const digit = value.replace(/\D/g, '').slice(-1);
        const next = [...otpDigits];
        next[index] = digit;
        setOtpDigits(next);

        if (digit && index < OTP_LENGTH - 1) {
            otpRefs.current[index + 1]?.focus();
        }
    };

    const handleOtpKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
            otpRefs.current[index - 1]?.focus();
        }
    };

    const handleOtpPaste = (e) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
        if (!pasted) return;
        const next = Array(OTP_LENGTH).fill('');
        pasted.split('').forEach((char, i) => { next[i] = char; });
        setOtpDigits(next);
        otpRefs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus();
    };

    return (

        <div className="min-h-screen flex bg-white dark:bg-slate-950">

            <ThemeToggle />

            {/* ── Left brand panel ── */}
            <div className="hidden lg:flex lg:w-[46%] relative overflow-hidden bg-linear-to-br from-accent-600 via-accent-500 to-accent-700">
                
                <div className="absolute inset-0 opacity-[0.15] bg-[linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] bg-size-[44px_44px]" />
                <div className="absolute -top-24 -left-16 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-md h-112 bg-black/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

                <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">

                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-white/15 backdrop-blur-sm flex items-center justify-center ring-1 ring-white/20">
                            <ShieldCheck size={18} />
                        </div>
                        <span className="font-extrabold tracking-tight text-lg">Shopix Admin</span>
                    </div>

                    <div className="max-w-sm">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 ring-1 ring-white/20 text-[11px] font-semibold uppercase tracking-widest mb-6">
                            <Sparkles size={12} />
                            Secure access
                        </div>
                        <h1 className="text-3xl font-extrabold leading-tight tracking-tight mb-4">
                            Every sign-in is verified, every time.
                        </h1>
                        <p className="text-white/75 text-[15px] leading-relaxed">
                            No passwords to leak or forget. We send a one-time code to your
                            inbox so only you can get into the control room.
                        </p>
                    </div>

                    <ul className="flex flex-col gap-3 text-[13px] font-medium text-white/85">
                        <li className="flex items-center gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
                            Passwordless, OTP-secured login
                        </li>
                        <li className="flex items-center gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
                            Session tokens, not stored credentials
                        </li>
                        <li className="flex items-center gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
                            Admin-only area — customers never see this
                        </li>
                    </ul>

                </div>

            </div>

            {/* ── Right form panel ── */}
            <div className="flex-1 flex items-center justify-center p-6 sm:p-10 relative">

                <div className="lg:hidden absolute top-10 left-1/2 -translate-x-1/2 w-72 h-72 bg-accent-400/20 rounded-full blur-3xl -z-10" />

                <div className="w-full max-w-sm">

                    <div className="lg:hidden flex flex-col items-center text-center mb-8">
                        <div className="w-14 h-14 bg-linear-to-br from-accent-400 to-accent-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-accent">
                            <ShieldCheck size={26} className="text-white" />
                        </div>
                        <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">Shopix Admin</h1>
                    </div>

                    <div className="hidden lg:block mb-8">
                        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
                            {step === 1 ? 'Welcome back' : 'Check your inbox'}
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 text-[14px] mt-1.5">
                            {step === 1
                                ? 'Sign in with your admin email to continue.'
                                : <>We sent a code to <span className="font-semibold text-slate-700 dark:text-slate-200">{email}</span></>}
                        </p>
                    </div>

                    {/* Step indicator */}
                    <div className="flex items-center gap-2 mb-6" aria-hidden="true">
                        <div className={`h-1.5 rounded-full transition-all duration-300 ${step >= 1 ? 'w-8 bg-accent-500' : 'w-4 bg-slate-200 dark:bg-slate-700'}`} />
                        <div className={`h-1.5 rounded-full transition-all duration-300 ${step >= 2 ? 'w-8 bg-accent-500' : 'w-4 bg-slate-200 dark:bg-slate-700'}`} />
                    </div>

                    {error && (
                        <div role="alert" className="mb-5 px-4 py-3 bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl text-[13px] font-semibold text-center">
                            {error}
                        </div>
                    )}
                    {message && step === 2 && !error && (
                        <div role="status" className="mb-5 px-4 py-3 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl text-[13px] font-semibold text-center">
                            {message}
                        </div>
                    )}

                    {step === 1 ? (
                        <form onSubmit={handleSendOTP} className="flex flex-col gap-4">
                            <div className="relative">
                                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@shopix.com"
                                    name="email"
                                    aria-label="Admin email"
                                    disabled={loading}
                                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:text-white dark:bg-slate-900/50 text-[14px] outline-none focus:border-accent-400 font-medium disabled:opacity-60 transition-colors"
                                    autoFocus
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-linear-to-r from-accent-400 to-accent-600 text-white text-[14px] font-bold shadow-lg shadow-accent disabled:opacity-60 hover:brightness-105 active:scale-[0.99] transition-all"
                            >
                                {loading ? <Loader2 size={18} className="animate-spin" /> : <>Send OTP <ArrowRight size={16} /></>}
                            </button>

                            <div className="relative flex items-center py-2 mt-2">
                                <div className="grow border-t border-slate-200 dark:border-slate-700" />
                                <span className="shrink-0 px-4 text-[11px] font-bold tracking-widest uppercase text-slate-400">For recruiters</span>
                                <div className="grow border-t border-slate-200 dark:border-slate-700" />
                            </div>

                            <button
                                type="button"
                                onClick={handleDemoLogin}
                                disabled={demoLoading || loading}
                                className="flex items-center justify-center gap-2 w-full py-3.5 disabled:cursor-not-allowed! rounded-xl border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-[13px] font-bold hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60 transition-colors"
                            >
                                {demoLoading ? <Loader2 size={16} className="animate-spin" /> : 'Try demo admin'}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyOTP} className="flex flex-col gap-5">
                            <div className="flex justify-between gap-2" onPaste={handleOtpPaste}>
                                {otpDigits.map((digit, i) => (
                                    <input
                                        key={i}
                                        ref={(el) => (otpRefs.current[i] = el)}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        value={digit}
                                        disabled={loading}
                                        onChange={(e) => handleOtpChange(i, e.target.value)}
                                        onKeyDown={(e) => handleOtpKeyDown(i, e)}
                                        aria-label={`OTP digit ${i + 1}`}
                                        className="w-full aspect-square rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 dark:text-white text-xl font-bold text-center outline-none focus:border-accent-400 focus:ring-4 focus:ring-accent-400/15 disabled:opacity-60 transition-all"
                                    />
                                ))}
                            </div>

                            <button
                                type="submit"
                                disabled={loading || otp.length < OTP_LENGTH}
                                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-linear-to-r from-accent-400 to-accent-600 text-white text-[14px] font-bold shadow-lg shadow-accent disabled:opacity-60 hover:brightness-105 active:scale-[0.99] transition-all"
                            >
                                {loading ? <Loader2 size={18} className="animate-spin" /> : <>Verify & login <KeyRound size={16} /></>}
                            </button>

                            <div className="flex items-center justify-between text-[13px] font-semibold">
                                <button
                                    type="button"
                                    onClick={handleBackToEmail}
                                    disabled={loading}
                                    className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 disabled:opacity-60 transition-colors"
                                >
                                    <ArrowLeft size={14} /> Change email
                                </button>

                                <button
                                    type="button"
                                    onClick={handleResendOTP}
                                    disabled={cooldown > 0 || loading}
                                    className="flex items-center gap-1.5 text-accent-600 dark:text-accent-400 hover:text-accent-700 disabled:text-slate-400 dark:disabled:text-slate-600 transition-colors"
                                >
                                    <RotateCw size={14} className={loading ? 'animate-spin' : ''} />
                                    {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend OTP'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
                
            </div>

        </div>
    );
};

export default AdminAuth;