




// import React, { useEffect, useMemo, useRef, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import Countdown from 'react-countdown';

// import AuthLayout from './AuthLayout';

// import "./otp.css";
// import { getOtpTimer, verifyOtp } from '../../apis/userApi';

// /* ─── Custom OTP Input ───────────────────────────────────────── */
// const OtpInputCustom = ({ value, onChange, length = 6, disabled }) => {
//     const inputsRef = useRef([]);
//     const [shake, setShake] = useState(false);

//     // Keep internal array in sync with parent string
//     const digits = Array.from({ length }, (_, i) => value[i] || '');

//     const focusAt = (idx) => {
//         const el = inputsRef.current[idx];
//         if (el) { el.focus(); el.select(); }
//     };

//     const triggerShake = () => {
//         setShake(true);
//         setTimeout(() => setShake(false), 450);
//     };

//     const handleKeyDown = (e, idx) => {
//         if (e.key === 'Backspace') {
//             e.preventDefault();
//             const next = [...digits];
//             if (next[idx]) {
//                 next[idx] = '';
//                 onChange(next.join(''));
//             } else if (idx > 0) {
//                 next[idx - 1] = '';
//                 onChange(next.join(''));
//                 focusAt(idx - 1);
//             }
//             return;
//         }
//         if (e.key === 'ArrowLeft' && idx > 0) { e.preventDefault(); focusAt(idx - 1); return; }
//         if (e.key === 'ArrowRight' && idx < length - 1) { e.preventDefault(); focusAt(idx + 1); return; }
//     };

//     const handleInput = (e, idx) => {
//         const raw = e.target.value.replace(/\D/g, '');
//         if (!raw) return;

//         // Handle paste of multiple digits
//         if (raw.length > 1) {
//             const next = [...digits];
//             let cursor = idx;
//             for (let i = 0; i < raw.length && cursor < length; i++, cursor++) {
//                 next[cursor] = raw[i];
//             }
//             onChange(next.join(''));
//             focusAt(Math.min(idx + raw.length, length - 1));
//             return;
//         }

//         const next = [...digits];
//         next[idx] = raw[0];
//         onChange(next.join(''));
//         if (idx < length - 1) focusAt(idx + 1);
//     };

//     const handlePaste = (e) => {
//         e.preventDefault();
//         const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
//         if (!pasted) return;
//         const next = Array.from({ length }, (_, i) => pasted[i] || '');
//         onChange(next.join(''));
//         focusAt(Math.min(pasted.length, length - 1));
//     };

//     // Expose triggerShake via ref — not needed externally here, but useful
//     return (
//         <div className={`otp-input-wrapper${shake ? ' shake' : ''}`} onPaste={handlePaste}>
//             {Array.from({ length }, (_, idx) => (
//                 <React.Fragment key={idx}>
//                     {/* Separator dot between digit 3 and 4 */}
//                     {/* {idx === 3 && <span className="otp-separator" aria-hidden="true" />} */}

//                     <div className="otp-cell">
//                         <input
//                             ref={(el) => (inputsRef.current[idx] = el)}
//                             type="text"
//                             inputMode="numeric"
//                             pattern="[0-9]*"
//                             maxLength={1}
//                             value={digits[idx]}
//                             disabled={disabled}
//                             autoFocus={idx === 0}
//                             className={digits[idx] ? 'filled' : ''}
//                             onChange={(e) => handleInput(e, idx)}
//                             onKeyDown={(e) => handleKeyDown(e, idx)}
//                             onFocus={(e) => e.target.select()}
//                             aria-label={`OTP digit ${idx + 1}`}
//                         />
//                     </div>
//                 </React.Fragment>
//             ))}
//         </div>
//     );
// };

// /* ─── Page Component ─────────────────────────────────────────── */
// const OtpVerification = () => {
//     const navigate = useNavigate();
//     const [otp, setOtp] = useState('');
//     const [otpTimer, setOtpTimer] = useState(null);
//     const [isExpired, setIsExpired] = useState(false);
//     const [loading, setLoading] = useState(false);
//     const [resendLoading, setResendLoading] = useState(false);

//     const targetTime = useMemo(() => Date.now() + (otpTimer ?? 0), [otpTimer]);

//     useEffect(() => {
//         if (!sessionStorage.getItem('otpSent')) navigate('/forgetpass');

//         const getTime = async () => {
//             try {
//                 // const response = await fetch(api_path.GetOtpTimer, {
//                 //     method: 'POST',
//                 //     headers: { 'Content-Type': 'application/json' },
//                 //     body: JSON.stringify(),
//                 // });
//                 // const result = await response.json();

//                 const result = await getOtpTimer({ token: localStorage.getItem('passToken') });

//                 if (result.success) {
//                     const remaining = new Date(result.sendtime).getTime() - Date.now();
//                     remaining > 0 ? setOtpTimer(remaining) : setIsExpired(true);
//                 } else {
//                     toast.error(result.error);
//                 }
//             } catch {
//                 toast.error('Could not fetch OTP timer.');
//             }
//         };
//         getTime();
//     }, [navigate]);

//     // const handleResend = async () => {
//     //     setResendLoading(true);
//     //     try {
//     //         const res = await fetch(api_path.forgetpass, {
//     //             method: 'POST',
//     //             headers: { 'Content-Type': 'application/json' },
//     //             body: JSON.stringify({ email: localStorage.getItem('forgetEmail') }),
//     //         });
//     //         const result = await res.json();
//     //         if (result.success) {
//     //             toast.success(result.message, { position: 'top-center', autoClose: 3000 });
//     //             localStorage.setItem('passToken', result.token);
//     //             setOtpTimer(60 * 1000);
//     //             setIsExpired(false);
//     //             setOtp('');
//     //         } else {
//     //             toast.error(result.error, { position: 'top-center' });
//     //         }
//     //     } finally {
//     //         setResendLoading(false);
//     //     }
//     // }; 

//     // const handleVerify = async (e) => {
//     //     e?.preventDefault();
//     //     if (otp.length < 6) {
//     //         toast.error('Please enter the complete 6-digit OTP', { position: 'top-center' });
//     //         return;
//     //     }
//     //     setLoading(true);
//     //     try {
//     //         const res = await fetch(api_path.otpverify, {
//     //             method: 'POST',
//     //             headers: { 'Content-Type': 'application/json' },
//     //             body: JSON.stringify({ otp }),
//     //         });
//     //         const result = await res.json();
//     //         if (result.success) {
//     //             toast.success(result.message, { position: 'top-center', autoClose: 2000 });
//     //             sessionStorage.setItem('otpVerified', 'true');
//     //             navigate('/updatepass');
//     //         } else {
//     //             toast.error(result.error, { position: 'top-center' });
//     //         }
//     //     } finally {
//     //         setLoading(false);
//     //     }
//     // };


//     const handleResend = async () => {
//         setResendLoading(true);
//         try {
//             const email = localStorage.getItem('forgetEmail');
//             const data = await forgetPassword({ email });

//             toast.success(data.message, { position: 'top-center', autoClose: 3000 });
//             localStorage.setItem('passToken', data.token);

//             // 🚨 FIX: Backend ke hisaab se 3 minutes (180 seconds) ka timer set karo
//             setOtpTimer(3 * 60 * 1000);
//             setIsExpired(false);
//             setOtp('');

//         } catch (err) {
//             const errorMessage = err.response?.data?.error || 'Failed to resend OTP.';
//             toast.error(errorMessage, { position: 'top-center' });
//         } finally {
//             setResendLoading(false);
//         }
//     };

//     const handleVerify = async (e) => {
//         e?.preventDefault();
//         if (otp.length < 6) {
//             toast.error('Please enter the complete 6-digit OTP', { position: 'top-center' });
//             return;
//         }

//         setLoading(true);
//         try {
//             // 🚨 CRITICAL FIX: Backend ko ab OTP ke sath Token bhi chahiye!
//             const token = localStorage.getItem('passToken');

//             const data = await verifyOtp({ otp, token });

//             toast.success(data.message, { position: 'top-center', autoClose: 2000 });
//             sessionStorage.setItem('otpVerified', 'true');
//             navigate('/updatepass');

//         } catch (err) {
//             const errorMessage = err.response?.data?.error || 'Invalid OTP';
//             toast.error(errorMessage, { position: 'top-center' });
//         } finally {
//             setLoading(false);
//         }
//     };

//     const email = localStorage.getItem('forgetEmail') || '';
//     const maskedEmail = email
//         ? email.replace(/(.{2})(.*)(@.*)/, (_, a, b, c) => a + '*'.repeat(b.length) + c)
//         : '';

//     return (
//         <AuthLayout title="Verify OTP" subtitle={`Code sent to ${maskedEmail}`}>

//             {/* Icon */}
//             <div className="flex justify-center mb-6">
//                 <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-cyan-500 text-2xl">
//                     <i className="fa-solid fa-envelope-open-text" />
//                 </div>
//             </div>

//             <form onSubmit={handleVerify} className="flex flex-col items-center gap-6">

//                 {/* Custom OTP Input */}
//                 <OtpInputCustom
//                     value={otp}
//                     onChange={setOtp}
//                     length={6}
//                     disabled={loading}
//                 />

//                 {/* Timer / resend */}
//                 <div className="text-sm text-zinc-500">
//                     {otpTimer !== null && !isExpired ? (
//                         <span>
//                             Resend OTP in{' '}
//                             <span className="font-bold text-rose-500">
//                                 <Countdown date={targetTime} onComplete={() => setIsExpired(true)} />
//                             </span>
//                         </span>
//                     ) : (
//                         <span>
//                             Didn't receive code?{' '}
//                             <button
//                                 type="button"
//                                 onClick={handleResend}
//                                 disabled={resendLoading}
//                                 className="text-rose-500 font-semibold hover:underline disabled:opacity-60"
//                             >
//                                 {resendLoading ? 'Sending…' : 'Resend OTP'}
//                             </button>
//                         </span>
//                     )}
//                 </div>

//                 <button
//                     type="submit"
//                     disabled={loading || otp.length < 6}
//                     className="w-full py-3.5 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-bold tracking-wide rounded-xl hover:shadow-lg hover:shadow-rose-500/30 hover:scale-[1.02] transition-all duration-300 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//                 >
//                     {loading ? (
//                         <>
//                             <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
//                                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
//                                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
//                             </svg>
//                             Verifying…
//                         </>
//                     ) : (
//                         <><i className="fa-solid fa-shield-check text-xs" /> Verify OTP</>
//                     )}
//                 </button>

//             </form>

//             <p className="text-center text-sm text-zinc-500 mt-6">
//                 <span onClick={() => navigate('/login')} className="text-rose-500 font-semibold cursor-pointer hover:underline">
//                     ← Back to Login
//                 </span>
//             </p>

//         </AuthLayout>
//     );
// };

// export default OtpVerification;















import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Countdown from 'react-countdown';

import AuthLayout from './AuthLayout';
import "./otp.css";
import { getOtpTimer, verifyOtp, forgetPassword } from '../../apis/userApi'; // 🚨 forgetPassword was missing
import { showToast } from '../showToast';

const OtpInputCustom = ({ value, onChange, length = 6, disabled }) => {
    const inputsRef = useRef([]);
    const [shake, setShake] = useState(false);

    // Keep internal array in sync with parent string
    const digits = Array.from({ length }, (_, i) => value[i] || '');

    const focusAt = (idx) => {
        const el = inputsRef.current[idx];
        if (el) { el.focus(); el.select(); }
    };

    const triggerShake = () => {
        setShake(true);
        setTimeout(() => setShake(false), 450);
    };

    const handleKeyDown = (e, idx) => {
        if (e.key === 'Backspace') {
            e.preventDefault();
            const next = [...digits];
            if (next[idx]) {
                next[idx] = '';
                onChange(next.join(''));
            } else if (idx > 0) {
                next[idx - 1] = '';
                onChange(next.join(''));
                focusAt(idx - 1);
            }
            return;
        }
        if (e.key === 'ArrowLeft' && idx > 0) { e.preventDefault(); focusAt(idx - 1); return; }
        if (e.key === 'ArrowRight' && idx < length - 1) { e.preventDefault(); focusAt(idx + 1); return; }
    };

    const handleInput = (e, idx) => {
        const raw = e.target.value.replace(/\D/g, '');
        if (!raw) return;

        // Handle paste of multiple digits
        if (raw.length > 1) {
            const next = [...digits];
            let cursor = idx;
            for (let i = 0; i < raw.length && cursor < length; i++, cursor++) {
                next[cursor] = raw[i];
            }
            onChange(next.join(''));
            focusAt(Math.min(idx + raw.length, length - 1));
            return;
        }

        const next = [...digits];
        next[idx] = raw[0];
        onChange(next.join(''));
        if (idx < length - 1) focusAt(idx + 1);
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
        if (!pasted) return;
        const next = Array.from({ length }, (_, i) => pasted[i] || '');
        onChange(next.join(''));
        focusAt(Math.min(pasted.length, length - 1));
    };

    // Expose triggerShake via ref — not needed externally here, but useful
    return (
        <div className={`otp-input-wrapper${shake ? ' shake' : ''}`} onPaste={handlePaste}>
            {Array.from({ length }, (_, idx) => (
                <React.Fragment key={idx}>
                    {/* Separator dot between digit 3 and 4 */}
                    {/* {idx === 3 && <span className="otp-separator" aria-hidden="true" />} */}

                    <div className="otp-cell">
                        <input
                            ref={(el) => (inputsRef.current[idx] = el)}
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            maxLength={1}
                            value={digits[idx]}
                            disabled={disabled}
                            autoFocus={idx === 0}
                            className={digits[idx] ? 'filled' : ''}
                            onChange={(e) => handleInput(e, idx)}
                            onKeyDown={(e) => handleKeyDown(e, idx)}
                            onFocus={(e) => e.target.select()}
                            aria-label={`OTP digit ${idx + 1}`}
                        />
                    </div>
                </React.Fragment>
            ))}
        </div>
    );
};

const OtpVerification = () => {
    const navigate = useNavigate();
    const [otp, setOtp] = useState('');
    const [otpTimer, setOtpTimer] = useState(null);
    const [isExpired, setIsExpired] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);

    const targetTime = useMemo(() => Date.now() + (otpTimer ?? 0), [otpTimer]);

    useEffect(() => {

        if (!sessionStorage.getItem('otpSent')) {
            navigate('/forgetpass');
            return;
        }

        const getTime = async () => {
            try {
                // 🚨 token ab cookie se automatically jaata he — body me kuch bhejne ki zaroorat nahi
                const result = await getOtpTimer();

                if (result.success) {
                    const remaining = new Date(result.sendtime).getTime() - Date.now();
                    remaining > 0 ? setOtpTimer(remaining) : setIsExpired(true);
                } else {
                    showToast(result.error, "error");
                }
            } catch (err) {
                const msg = err.response?.data?.error || 'Could not fetch OTP timer.';
                showToast(msg, "error");
                if (err.response?.status === 400 || err.response?.status === 404) {
                    navigate('/forgetpass'); // session invalid, wapas bhej do
                }
            }
        };
        getTime();
    }, [navigate]);

    const handleResend = async () => {
        setResendLoading(true);
        try {
            const email = sessionStorage.getItem('forgetEmail'); // 🚨 was localStorage.forgetEmail (never set)
            const data = await forgetPassword({ email });

            showToast(data.message, "success");
            // token cookie backend khud set/refresh kar deta he — yaha kuch store nahi karna
            setOtpTimer(3 * 60 * 1000);
            setIsExpired(false);
            setOtp('');

        } catch (err) {
            const errorMessage = err.response?.data?.error || 'Failed to resend OTP.';
            showToast(errorMessage, "error");
        } finally {
            setResendLoading(false);
        }
    };

    const handleVerify = async (e) => {
        e?.preventDefault();
        if (otp.length < 6) {
            showToast('Please enter the complete 6-digit OTP', "error");
            return;
        }

        setLoading(true);
        try {
            // 🚨 token ab body me nahi, cookie se automatically jaata he
            const data = await verifyOtp({ otp });
            showToast(data.message, "success");
            sessionStorage.setItem('otpVerified', 'true');
            navigate('/updatepass');

        } catch (err) {
            const errorMessage = err.response?.data?.error || 'Invalid OTP';
            showToast(errorMessage, "error");
        } finally {
            setLoading(false);
        }
    };

    const email = sessionStorage.getItem('forgetEmail') || ''; // 🚨 was localStorage
    const maskedEmail = email
        ? email.replace(/(.{2})(.*)(@.*)/, (_, a, b, c) => a + '*'.repeat(b.length) + c)
        : '';

    return (
        <AuthLayout title="Verify OTP" subtitle={`Code sent to ${maskedEmail}`}>

            {/* Icon */}
            <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-cyan-500 text-2xl">
                    <i className="fa-solid fa-envelope-open-text" />
                </div>
            </div>

            <form onSubmit={handleVerify} className="flex flex-col items-center gap-6">

                {/* Custom OTP Input */}
                <OtpInputCustom
                    value={otp}
                    onChange={setOtp}
                    length={6}
                    disabled={loading}
                />

                {/* Timer / resend */}
                <div className="text-sm text-zinc-500">
                    {otpTimer !== null && !isExpired ? (
                        <span>
                            Resend OTP in{' '}
                            <span className="font-bold text-rose-500">
                                <Countdown date={targetTime} onComplete={() => setIsExpired(true)} />
                            </span>
                        </span>
                    ) : (
                        <span>
                            Didn't receive code?{' '}
                            <button
                                type="button"
                                onClick={handleResend}
                                disabled={resendLoading}
                                className="text-rose-500 font-semibold hover:underline disabled:opacity-60"
                            >
                                {resendLoading ? 'Sending…' : 'Resend OTP'}
                            </button>
                        </span>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={loading || otp.length < 6}
                    className="w-full py-3.5 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-bold tracking-wide rounded-xl hover:shadow-lg hover:shadow-rose-500/30 hover:scale-[1.02] transition-all duration-300 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <>
                            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                            </svg>
                            Verifying…
                        </>
                    ) : (
                        <><i className="fa-solid fa-shield-check text-xs" /> Verify OTP</>
                    )}
                </button>

            </form>

            <p className="text-center text-sm text-zinc-500 mt-6">
                <span onClick={() => navigate('/login')} className="text-rose-500 font-semibold cursor-pointer hover:underline">
                    ← Back to Login
                </span>
            </p>

        </AuthLayout>
    );
};

export default OtpVerification;