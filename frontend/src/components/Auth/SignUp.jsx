
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { validateUsername, validateEmail, validatePassword } from './ValidateData';
import AuthLayout from './AuthLayout';
import AuthField from './AuthField';
import googleimg from './google.png';
import { registerUser } from '../../apis/userApi';
import { showToast } from '../showToast';
import { useAuth } from '../../context/AuthContext'; // 🚨 was missing

const SignUp = () => {

    const navigate = useNavigate();
    const { login } = useAuth(); // 🚨 was missing — login() was undefined before

    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [errors, setErrors] = useState({ username: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);

    const validators = {
        username: validateUsername,
        email: validateEmail,
        password: validatePassword,
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(f => ({ ...f, [name]: value }));
        setErrors(er => ({ ...er, [name]: '' }));
    };

    const handleBlur = (name) => {
        setErrors(er => ({ ...er, [name]: validators[name](formData[name]) }));
    };

    const handleSubmit = async (e) => {
        e?.preventDefault();

        const newErrors = {
            username: validateUsername(formData.username),
            email: validateEmail(formData.email),
            password: validatePassword(formData.password),
        };
        setErrors(newErrors);
        if (Object.values(newErrors).some(Boolean)) return;

        setLoading(true);
        try {
            const data = await registerUser(formData);

            // 🚨 FIX: was `data1.token` (undefined variable, always crashed)
            if (data.success && data.token) {
                await login(data.token);
                showToast('Account created successfully!', 'success');
                navigate('/');
            } else {
                throw new Error(data.error || "Registration failed. Please try again.");
            }

        } catch (err) {
            // 🚨 FIX: was showing a hardcoded "Sign Up Failed" and ignoring the real reason
            const errorMessage = err.response?.data?.error || err.message || 'Network error. Please try again.';
            showToast(errorMessage, "error");

        } finally {
            setLoading(false);
        }
    };

    const fields = [
        { name: 'username', type: 'text', label: 'Username' },
        { name: 'email', type: 'email', label: 'Email address' },
        { name: 'password', type: 'password', label: 'Password' },
    ];

    return (

        <AuthLayout title="Create account" subtitle="Join ShopEase and start shopping">

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                {fields.map(({ name, type, label }) => (
                    <AuthField
                        key={name}
                        type={type}
                        name={name}
                        label={label}
                        value={formData[name]}
                        onChange={handleChange}
                        onKeyUp={() => handleBlur(name)}
                        error={errors[name]}
                        success={!errors[name] && formData[name].length > (name === 'password' ? 7 : 2)}
                    />
                ))}

                <p className="text-[11px] text-zinc-400 -mt-2 pl-1">
                    Min. 8 characters with a number and a letter
                </p>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 mt-1 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-bold tracking-wide rounded-xl hover:shadow-lg hover:shadow-rose-500/30 hover:scale-[1.02] transition-all duration-300 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <>
                            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                            </svg>
                            Creating account…
                        </>
                    ) : 'Create Account'}
                </button>

            </form>

            <div className="relative my-6">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-zinc-100" /></div>
                <div className="relative flex justify-center">
                    <span className="bg-white px-3 text-xs text-zinc-400 font-medium">or sign up with</span>
                </div>
            </div>

            <div className="flex flex-col gap-3">

                <button
                    onClick={() => showToast("Coming Soon", "info")}
                    className="flex items-center justify-center gap-3 w-full py-3 rounded-xl bg-[#4267b2] text-white text-sm font-medium hover:bg-[#375596] hover:shadow-md transition-colors"
                >
                    <i className="fa-brands fa-facebook text-base" /> Continue with Facebook
                </button>

                <button
                    onClick={() => showToast("Coming Soon", "info")}
                    className="flex items-center justify-center gap-3 w-full py-3 rounded-xl border border-zinc-200 text-zinc-700 text-sm font-medium hover:border-gary-400 hover:shadow transition-colors"
                >
                    <img src={googleimg} alt="Google" className="w-5 h-5 object-contain" /> Continue with Google
                </button>

            </div>

            <p className="text-center text-sm text-zinc-500 mt-6">
                Already have an account?{' '}
                <span onClick={() => navigate('/login')} className="text-rose-500 font-semibold cursor-pointer hover:underline">
                    Sign in
                </span>
            </p>

        </AuthLayout>
    );
};

export default SignUp;