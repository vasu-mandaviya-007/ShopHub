

// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';

// import { validateEmail } from './ValidateData';
// import AuthLayout from './AuthLayout';
// import AuthField from './AuthField';
// import { forgetPassword } from '../../apis/userApi';
// import { showToast } from '../showToast';

// const ForgetPass = () => {

//     const navigate = useNavigate();

//     const [email, setEmail] = useState('');
//     const [error, setError] = useState('');
//     const [loading, setLoading] = useState(false);

//     // const handleSubmit = async (e) => {

//     //     e?.preventDefault();

//     //     const err = validateEmail(email);
//     //     setError(err);

//     //     if (err) return;

//     //     setLoading(true);

//     //     try {

//     //         const data = await forgetPassword({ email });

//     //         toast.success(data.message, { position: 'top-center', autoClose: 3000 });

//     //         localStorage.setItem('passToken', data.token);
//     //         localStorage.setItem('forgetEmail', email);
//     //         sessionStorage.setItem('otpSent', 'true');

//     //         navigate('/verify', { state: { email } });

//     //     } catch (err) {

//     //         console.log(err);

//     //         const errorMessage = err.response?.data?.error || 'Network error. Please try again.';
//     //         toast.error(errorMessage, { position: 'top-center', autoClose: 3000 });

//     //     } finally {

//     //         setLoading(false);

//     //     }

//     // };


//     const handleSubmit = async (e) => { 

//         e?.preventDefault();

//         const err = validateEmail(email);
//         setError(err);
//         if (err) return;

//         setLoading(true);

//         try {
//             const data = await forgetPassword({ email });

//             // toast.success(data.message, { position: 'top-center', autoClose: 3000 });
//             showToast(data?.message, "success");

//             // OTP flag ko session storage me rakhna thik he (survives refresh but clears on tab close)
//             sessionStorage.setItem('otpSent', 'true');

//             // Email aur Token dono ko safely route state ke through bhej do
//             // Isse data sirf memory me rahega aur secure rahega
//             navigate('/verify', {
//                 state: {
//                     email: email,
//                     passToken: data.token
//                 }
//             });

//         } catch (err) {
//             console.log(err);
//             const errorMessage = err.response?.data?.error || 'Network error. Please try again.';
//             toast.error(errorMessage, { position: 'top-center', autoClose: 3000 });
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (

//         <AuthLayout title="Forgot Password" subtitle="Enter your email to receive a 6-digit OTP">

//             {/* Illustration icon */}
//             <div className="flex justify-center mb-6">
//                 <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-400 text-2xl">
//                     <i className="fa-solid fa-lock" />
//                 </div>
//             </div>

//             <form onSubmit={handleSubmit} className="flex flex-col gap-4">

//                 <AuthField
//                     type="email"
//                     name="email"
//                     label="Registered email address"
//                     value={email}
//                     autoComplete='on'
//                     onChange={(e) => { setEmail(e.target.value); setError(''); }}
//                     onKeyUp={() => setError(validateEmail(email))}
//                     error={error}
//                     success={!error && email.length > 3}
//                 />

//                 <button
//                     type="submit"
//                     disabled={loading}
//                     className="w-full py-3.5 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-bold tracking-wide rounded-xl hover:shadow-lg hover:shadow-blue-500/30 hover:scale-[1.02] transition-all duration-300 active:scale-95 disabled:opacity-60 flex items-center justify-center gap-2"
//                 >
//                     {loading ? (
//                         <>
//                             <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
//                                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
//                                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
//                             </svg>
//                             Sending OTP…
//                         </>
//                     ) : (
//                         <><i className="fa-solid fa-paper-plane text-xs" /> Send OTP</>
//                     )}
//                 </button>

//             </form>

//             <p className="text-center text-sm text-zinc-500 mt-6">
//                 Remember your password?{' '}
//                 <span onClick={() => navigate('/login')} className="text-rose-500 font-semibold cursor-pointer hover:underline">
//                     Sign in
//                 </span>
//             </p>

//         </AuthLayout>

//     );

// };

// export default ForgetPass;




import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { validateEmail } from './ValidateData';
import AuthLayout from './AuthLayout';
import AuthField from './AuthField';
import { forgetPassword } from '../../apis/userApi';
import { showToast } from '../showToast';

const ForgetPass = () => {

    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e?.preventDefault();

        const err = validateEmail(email);
        setError(err);
        if (err) return;

        setLoading(true);
        try {
            // 🚨 Backend ab reset-token ko httpOnly cookie me set karta he (withCredentials: true zaroori)
            // Isliye ab yaha localStorage me kabhi kuch store nahi karna — token JS ko dikhta hi nahi.
            const data = await forgetPassword({ email });

            showToast(data?.message, "success");

            sessionStorage.setItem('otpSent', 'true');
            sessionStorage.setItem('forgetEmail', email); // sirf display/resend ke liye, secret nahi he

            navigate('/verify');

        } catch (err) {
            const errorMessage = err.response?.data?.error || 'Network error. Please try again.';
            showToast(errorMessage, "error");
        } finally {
            setLoading(false);
        }
    };

    return (

        <AuthLayout title="Forgot Password" subtitle="Enter your email to receive a 6-digit OTP">

            <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-400 text-2xl">
                    <i className="fa-solid fa-lock" />
                </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                <AuthField
                    type="email"
                    name="email"
                    label="Registered email address"
                    value={email}
                    autoComplete='on'
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    onKeyUp={() => setError(validateEmail(email))}
                    error={error}
                    success={!error && email.length > 3}
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-bold tracking-wide rounded-xl hover:shadow-lg hover:shadow-blue-500/30 hover:scale-[1.02] transition-all duration-300 active:scale-95 disabled:opacity-60 flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <>
                            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                            </svg>
                            Sending OTP…
                        </>
                    ) : (
                        <><i className="fa-solid fa-paper-plane text-xs" /> Send OTP</>
                    )}
                </button>

            </form>

            <p className="text-center text-sm text-zinc-500 mt-6">
                Remember your password?{' '}
                <span onClick={() => navigate('/login')} className="text-rose-500 font-semibold cursor-pointer hover:underline">
                    Sign in
                </span>
            </p>

        </AuthLayout>

    );

};

export default ForgetPass;