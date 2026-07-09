

// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';

// import { validatePassword, validateConfirmPass } from './ValidateData';
// import AuthLayout from './AuthLayout';
// import AuthField from './AuthField';
// import { updatePass } from '../../apis/userApi';

// const UpdatePass = () => {
//      const navigate = useNavigate();

//      useEffect(() => {
//           if (!sessionStorage.getItem('otpVerified')) navigate('/verify');
//      }, [navigate]);

//      const [formData, setFormData] = useState({ password: '', confirmpass: '' });
//      const [errors, setErrors] = useState({ password: '', confirmpass: '' });
//      const [loading, setLoading] = useState(false);

//      const handleChange = (e) => {
//           const { name, value } = e.target;
//           setFormData(f => ({ ...f, [name]: value }));
//           setErrors(er => ({ ...er, [name]: '' }));
//      };

//      const handleBlur = (name) => {
//           if (name === 'password') {
//                setErrors(er => ({ ...er, password: validatePassword(formData.password) }));
//           } else {
//                setErrors(er => ({ ...er, confirmpass: validateConfirmPass(formData.password, formData.confirmpass) }));
//           }
//      };

//      // const handleSubmit = async (e) => {
//      //      e?.preventDefault();
//      //      const passErr = validatePassword(formData.password);
//      //      const confirmErr = validateConfirmPass(formData.password, formData.confirmpass);
//      //      setErrors({ password: passErr, confirmpass: confirmErr });
//      //      if (passErr || confirmErr) return;

//      //      setLoading(true);
//      //      try {
//      //           const response = await fetch(api_paths.UpdatePass, {
//      //                method: 'POST',
//      //                headers: { 'Content-Type': 'application/json' },
//      //                body: JSON.stringify({ password: formData.password, token: localStorage.getItem('passToken') }),
//      //           });
//      //           const result = await response.json();

//      //           if (result.success) {
//      //                toast.success(result.message);
//      //                sessionStorage.clear();
//      //                localStorage.removeItem('passToken');
//      //                localStorage.removeItem('forgetEmail');
//      //                navigate('/login');
//      //           } else {
//      //                toast.error(result.error);
//      //           }
//      //      } catch {
//      //           toast.error('Something went wrong. Please try again.');
//      //      } finally {
//      //           setLoading(false);
//      //      }
//      // }; 



//      const handleSubmit = async (e) => {
//           e?.preventDefault();
//           const passErr = validatePassword(formData.password);
//           const confirmErr = validateConfirmPass(formData.password, formData.confirmpass);

//           setErrors({ password: passErr, confirmpass: confirmErr });
//           if (passErr || confirmErr) return;

//           setLoading(true);
//           try {
//                const token = localStorage.getItem('passToken');

//                const data = await updatePass({
//                     password: formData.password,
//                     token
//                });

//                toast.success(data.message);

//                // Safai
//                sessionStorage.clear();
//                localStorage.removeItem('passToken');
//                localStorage.removeItem('forgetEmail');

//                navigate('/login');

//           } catch (err) {
//                const errorMessage = err.response?.data?.error || 'Something went wrong. Please try again.';
//                toast.error(errorMessage);
//           } finally {
//                setLoading(false);
//           }
//      };

//      return (
//           <AuthLayout title="New Password" subtitle="Set a strong password for your account">

//                {/* Icon */}
//                <div className="flex justify-center mb-6">
//                     <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 text-2xl">
//                          <i className="fa-solid fa-rotate" />
//                     </div>
//                </div>

//                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

//                     <AuthField
//                          type="password"
//                          name="password"
//                          label="New Password"
//                          value={formData.password}
//                          onChange={handleChange}
//                          onKeyUp={() => handleBlur('password')}
//                          error={errors.password}
//                          success={!errors.password && formData.password.length >= 8}
//                     />

//                     <AuthField
//                          type="password"
//                          name="confirmpass"
//                          label="Confirm Password"
//                          value={formData.confirmpass}
//                          onChange={handleChange}
//                          onKeyUp={() => handleBlur('confirmpass')}
//                          error={errors.confirmpass}
//                          success={!errors.confirmpass && formData.confirmpass && formData.confirmpass === formData.password}
//                     />

//                     <p className="text-[11px] text-zinc-400 -mt-2 pl-1">
//                          Min. 8 characters with a number and a letter
//                     </p>

//                     <button
//                          type="submit"
//                          disabled={loading}
//                          className="w-full py-3.5 mt-1 bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-bold tracking-wide rounded-xl hover:shadow-lg hover:shadow-rose-500/30 hover:scale-[1.02] transition-all duration-300 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//                     >
//                          {loading ? (
//                               <>
//                                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
//                                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
//                                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
//                                    </svg>
//                                    Updating…
//                               </>
//                          ) : (
//                               <><i className="fa-solid fa-shield-check text-xs" /> Update Password</>
//                          )}
//                     </button>

//                </form>

//                <p className="text-center text-sm text-zinc-500 mt-6">
//                     <span onClick={() => navigate('/login')} className="text-rose-500 font-semibold cursor-pointer hover:underline">
//                          ← Back to Login
//                     </span>
//                </p>

//           </AuthLayout>
//      );
// };

// export default UpdatePass; 



















import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { validatePassword, validateConfirmPass } from './ValidateData';
import AuthLayout from './AuthLayout';
import AuthField from './AuthField';
import { updatePass } from '../../apis/userApi';
import { showToast } from '../showToast';

const UpdatePass = () => {
     const navigate = useNavigate();

     useEffect(() => {
          if (!sessionStorage.getItem('otpVerified')) navigate('/verify');
     }, [navigate]);

     const [formData, setFormData] = useState({ password: '', confirmpass: '' });
     const [errors, setErrors] = useState({ password: '', confirmpass: '' });
     const [loading, setLoading] = useState(false);

     const handleChange = (e) => {
          const { name, value } = e.target;
          setFormData(f => ({ ...f, [name]: value }));
          setErrors(er => ({ ...er, [name]: '' }));
     };

     const handleBlur = (name) => {
          if (name === 'password') {
               setErrors(er => ({ ...er, password: validatePassword(formData.password) }));
          } else {
               setErrors(er => ({ ...er, confirmpass: validateConfirmPass(formData.password, formData.confirmpass) }));
          }
     };

     const handleSubmit = async (e) => {
          e?.preventDefault();
          const passErr = validatePassword(formData.password);
          const confirmErr = validateConfirmPass(formData.password, formData.confirmpass);

          setErrors({ password: passErr, confirmpass: confirmErr });
          if (passErr || confirmErr) return;

          setLoading(true);
          try {
               // 🚨 token body me nahi bhejna — cookie se automatically jaata he
               const data = await updatePass({ password: formData.password });

               showToast(data.message, "success");

               sessionStorage.clear(); // otpSent, otpVerified, forgetEmail sab clear
               // backend ne resetToken cookie already clear kar di he (res.clearCookie)

               navigate('/login');

          } catch (err) {
               const errorMessage = err.response?.data?.error || 'Something went wrong. Please try again.';
               showToast(errorMessage,"error");
          } finally {
               setLoading(false);
          }
     };

     return (
          <AuthLayout title="New Password" subtitle="Set a strong password for your account">

               {/* Icon */}
               <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 text-2xl">
                         <i className="fa-solid fa-rotate" />
                    </div>
               </div>

               <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    <AuthField
                         type="password"
                         name="password"
                         label="New Password"
                         value={formData.password}
                         onChange={handleChange}
                         onKeyUp={() => handleBlur('password')}
                         error={errors.password}
                         success={!errors.password && formData.password.length >= 8}
                    />

                    <AuthField
                         type="password"
                         name="confirmpass"
                         label="Confirm Password"
                         value={formData.confirmpass}
                         onChange={handleChange}
                         onKeyUp={() => handleBlur('confirmpass')}
                         error={errors.confirmpass}
                         success={!errors.confirmpass && formData.confirmpass && formData.confirmpass === formData.password}
                    />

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
                                   Updating…
                              </>
                         ) : (
                              <><i className="fa-solid fa-shield-check text-xs" /> Update Password</>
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

export default UpdatePass;











