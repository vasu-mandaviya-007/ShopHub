
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { validateEmail, validatePassword } from './ValidateData';
import AuthLayout from './AuthLayout';
import AuthField from './AuthField';
import googleimg from './google.png';
import { loginUser } from '../../apis/userApi';
import { showToast } from '../showToast';
import { useAuth } from '../../context/AuthContext';


const Login = () => {

     const navigate = useNavigate();

     const { login } = useAuth();

     const [formData, setFormData] = useState({ email: '', password: '' });
     const [errors, setErrors] = useState({ email: '', password: '' });
     const [loading, setLoading] = useState(false);

     const handleChange = (e) => {
          const { name, value } = e.target;
          setFormData(f => ({ ...f, [name]: value }));
          // Clear error on type
          setErrors(er => ({ ...er, [name]: '' }));
     };

     const handleBlur = (name) => {
          const err = name === 'email' ? validateEmail(formData.email) : validatePassword(formData.password);
          setErrors(er => ({ ...er, [name]: err }));
     };


     const handleSubmit = async (e) => {
          e?.preventDefault();

          const emailErr = validateEmail(formData.email);
          const passErr = validatePassword(formData.password);
          setErrors({ email: emailErr, password: passErr });
          if (emailErr || passErr) return;

          setLoading(true);
          try {
               // Maan lete hain loginUser Axios call kar raha hai aur res.data return kar raha hai
               const data = await loginUser(formData);

               if (data.success) {

                    await login(data.token)

                    navigate("/");

               }

          } catch (err) {
               // 🚨 AXIOS ERROR HANDLING LOGIC 🚨
               // Axios backend ka response 'err.response.data' me rakhta hai
               const errorMessage = err.response?.data?.error || 'Something went wrong. Please try again.';

               // Asli error message yahan show hoga (e.g., "Wrong Password")
               showToast(errorMessage, "error");
          } finally {
               setLoading(false);
          }
     };

     return (
          <AuthLayout title="Welcome back" subtitle="Sign in to your ShopEase account">

               <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    <AuthField
                         type="email"
                         name="email"
                         label="Email address"
                         value={formData.email}
                         autoComplete='on'
                         onChange={handleChange}
                         onKeyUp={() => handleBlur('email')}
                         error={errors.email}
                         success={!errors.email && formData.email.length > 3}
                    />

                    <AuthField
                         type="password"
                         name="password"
                         label="Password"
                         value={formData.password}
                         onChange={handleChange}
                         onKeyUp={() => handleBlur('password')}
                         error={errors.password}
                         success={!errors.password && formData.password.length >= 8}
                    />

                    {/* Forgot password */}
                    <div className="text-right -mt-2">
                         <Link to="/forgetPass" className="linearext-xs text-sm text-rose-500 font-semibold hover:underline">
                              Forgot password?
                         </Link>
                    </div>

                    {/* Submit */}
                    <button
                         type="submit"
                         disabled={loading}
                         className="w-full py-3.5 mt-1 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-bold tracking-wide rounded-xl hover:shadowlinearlg hover:shadow-rose-500/30 hover:scale-[1.02] transition-all duration-300 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                         {loading ? (
                              <>
                                   <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                   </svg>
                                   Signing in…
                              </>
                         ) : 'Sign In'}
                    </button>

               </form>

               {/* Divider */}
               <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                         <div className="w-full border-t border-zinc-100" />
                    </div>
                    <div className="relative flex justify-center">
                         <span className="bg-white px-3 text-xs text-zinc-400 font-medium">or continue with</span>
                    </div>
               </div>

               {/* Social */}
               <div className="flex flex-col gap-3">
                    <button
                         onClick={() => {
                              showToast("Comming Soon", "info")
                         }}
                         className="flex items-center justify-center gap-3 w-full py-3 rounded-xl bg-[#4267b2] text-white text-sm font-medium hover:bg-[#375596] hover:shadow-md transition-colors"
                    >
                         <i className="fa-brands fa-facebook text-base" /> Continue with Facebook
                    </button>

                    <button
                         onClick={() => {
                              showToast("Comming Soon", "info")
                         }}
                         className="flex items-center justify-center gap-3 w-full py-3 rounded-xl border border-zinc-200 text-zinc-700 text-sm font-medium hover:border-gary-400 hover:shadow transition-colors"
                    >
                         <img src={googleimg} alt="Google" className="w-5 h-5 object-contain" /> Continue with Google
                    </button>
               </div>

               {/* Footer link */}
               <p className="text-center text-sm text-zinc-500 mt-6">
                    Don't have an account?{' '}
                    <span onClick={() => navigate('/signup')} className="text-rose-500 font-semibold cursor-pointer hover:underline" >
                         Sign up
                    </span>
               </p>

          </AuthLayout>
     );
};

export default Login;