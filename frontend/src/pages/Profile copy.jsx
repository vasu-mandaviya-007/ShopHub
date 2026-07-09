

// import React, { useEffect, useContext } from 'react';
// import { useNavigate, useSearchParams } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';
// import Swal from 'sweetalert2';
// import ProfileSidebar from '../features/profile/ProfileSidebar';
// import ProfileBanner from '../features/profile/ProfileBanner';
// import ProfileTab from '../features/profile/ProfileTab';
// import OrderTab from '../features/profile/OrderTab';
// import PasswordTab from '../features/profile/PasswordTab';
// import AddressTab from '../features/profile/AddressTab'; // Nayi file
// import { Box, KeyRound, UserCircle2, MapPin } from 'lucide-react';

// /* ── Status helpers ── */
// const STATUS_STYLES = {
//     // Pending: 'bg-zinc-100 text-zinc-600 border-zinc-200',
//     // Processing: 'bg-sky-100 text-sky-700 border-sky-200',
//     // Shipped: 'bg-purple-100 text-purple-700 border-purple-200',
//     // Delivered: 'bg-emerald-100 text-emerald-700 border-emerald-200',
//     // Cancelled: 'bg-rose-100 text-rose-600 border-rose-200',
//     // Returned: 'bg-orange-100 text-orange-700 border-orange-200',
//     Pending: 'bg-blue-50 text-blue-600 border-blue-100',
//     Processing: 'bg-cyan-50 text-cyan-600 border-cyan-100',
//     Shipped: 'bg-amber-50 text-amber-600 border-amber-100',
//     Delivered: 'bg-emerald-50 text-emerald-600 border-emerald-100',
//     Cancelled: 'bg-rose-50 text-rose-500 border-rose-100',
//     Returned: 'bg-purple-50 text-purple-600 border-purple-100', // Naya status
// };

// const STATUS_ICONS = {
//     Pending: 'fa-receipt',
//     Processing: 'fa-gear',
//     Shipped: 'fa-truck-fast',
//     Delivered: 'fa-box-open',
//     Cancelled: 'fa-ban',
//     Returned: 'fa-arrow-rotate-left',
// };

// export const StatusBadge = ({ status }) => (
//     <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${STATUS_STYLES[status] ?? STATUS_STYLES.Pending}`}>
//         <i className={`fa-solid ${STATUS_ICONS[status] ?? 'fa-receipt'}`} />
//         {status}
//     </span>
// );

// export const PremiumInput = ({ label, ...props }) => (
//     <div className="flex flex-col gap-1.5">
//         <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 ml-1">{label}</label>
//         <input
//             className="w-full px-5 py-3.5 rounded-lg border border-zinc-200 text-sm font-semibold text-zinc-800 outline-none
//             focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 transition-all placeholder-zinc-300 bg-white disabled:bg-zinc-50 disabled:cursor-not-allowed disabled:text-zinc-400 disabled:opacity-70 disabled:border-zinc-200"
//             {...props}
//         />
//     </div>
// );

// const fmt = (n) => Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
// const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });


// const Profile = () => {
//     const navigate = useNavigate();
//     const [searchParams, setSearchParams] = useSearchParams(); 
//     const activeTab = searchParams.get('tab') || 'profile';
//     const { user, isUserLoading } = useContext(ShopContext);

//     useEffect(() => {
//         if (!isUserLoading && !user && !localStorage.getItem('auth-token')) {
//             navigate('/login');
//         }
//     }, [isUserLoading, user, navigate]);

//     if (isUserLoading) return (
//         <div className="min-h-screen bg-zinc-50 flex items-center justify-center animate-pulse">
//             <div className="text-center">
//                 <i className="fa-solid fa-circle-notch fa-spin text-3xl text-zinc-300" />
//                 <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mt-4">Loading Profile</p>
//             </div>
//         </div>
//     );

//     if (!user) return null;

//     return (
//         <div className="max-w-7xl mx-auto min-h-screen bg-white text-zinc-900 px-6 py-6">

//             <ProfileBanner />
//             <div className="flex flex-col md:flex-row items-start gap-10 mt-8">

//                 {/* 🚨 User data pass kiya gaya hai */}
//                 <ProfileSidebar activeTab={activeTab} searchParams={searchParams} setSearchParams={setSearchParams} user={user} />

//                 <main className="flex-1 min-w-0">
//                     <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
//                         {activeTab === 'profile' && <ProfileTab user={user} />}
//                         {activeTab === 'address' && <AddressTab user={user} />}
//                         {activeTab === 'orders' && <OrderTab fmt={fmt} fmtDate={fmtDate} />}
//                         {activeTab === 'password' && <PasswordTab />}
//                     </div>
//                 </main>
//             </div>

//             <style>{`
//                 @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@900&display=swap');
//                 .scrollbar-hide::-webkit-scrollbar { display: none; }
//                 .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
//             `}</style>
//         </div>
//     );
// };

// export default Profile;






// import React, { useEffect, useContext } from 'react';
// import { useNavigate, useSearchParams } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';
// import Swal from 'sweetalert2';
// import ProfileSidebar from '../features/profile/ProfileSidebar';
// import ProfileBanner from '../features/profile/ProfileBanner';
// import ProfileTab from '../features/profile/ProfileTab';
// import OrderTab from '../features/profile/OrderTab';
// import PasswordTab from '../features/profile/PasswordTab';
// import AddressTab from '../features/profile/AddressTab';
// import { Box, KeyRound, UserCircle2, MapPin } from 'lucide-react';

// /* ── Status helpers ── */
// const STATUS_STYLES = {
//     Pending: 'bg-blue-50 text-blue-600 border-blue-100',
//     Processing: 'bg-cyan-50 text-cyan-600 border-cyan-100',
//     Shipped: 'bg-amber-50 text-amber-600 border-amber-100',
//     Delivered: 'bg-emerald-50 text-emerald-600 border-emerald-100',
//     Cancelled: 'bg-rose-50 text-rose-500 border-rose-100',
//     Returned: 'bg-purple-50 text-purple-600 border-purple-100',
// };

// const STATUS_ICONS = {
//     Pending: 'fa-receipt',
//     Processing: 'fa-gear',
//     Shipped: 'fa-truck-fast',
//     Delivered: 'fa-box-open',
//     Cancelled: 'fa-ban',
//     Returned: 'fa-arrow-rotate-left',
// };

// export const StatusBadge = ({ status }) => (
//     <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${STATUS_STYLES[status] ?? STATUS_STYLES.Pending}`}>
//         <i className={`fa-solid ${STATUS_ICONS[status] ?? 'fa-receipt'}`} />
//         {status}
//     </span>
// );

// export const PremiumInput = ({ label, ...props }) => (
//     <div className="flex flex-col gap-1.5">
//         <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 ml-1">{label}</label>
//         <input
//             className="w-full px-5 py-3.5 rounded-lg border border-zinc-200 text-sm font-semibold text-zinc-800 outline-none
//             focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 transition-all placeholder-zinc-300 bg-white disabled:bg-zinc-50 disabled:cursor-not-allowed disabled:text-zinc-400 disabled:opacity-70 disabled:border-zinc-200"
//             {...props}
//         />
//     </div>
// );

// const fmt = (n) => Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
// const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

// const Profile = () => {
//     const navigate = useNavigate();
//     const [searchParams, setSearchParams] = useSearchParams();
//     const activeTab = searchParams.get('tab') || 'profile';

//     // 🚨 FIX 1: Defensive Context Check to prevent crashes
//     const shopCtx = useContext(ShopContext) || {};
//     const { user = null, isUserLoading = true } = shopCtx;

//     useEffect(() => {
//         if (!isUserLoading && !user && !localStorage.getItem('auth-token')) {
//             navigate('/login');
//         }
//     }, [isUserLoading, user, navigate]);

//     // 🚨 FIX 2: Layout-Accurate Skeleton Loader
//     if (isUserLoading) {
//         return (
//             <div className="max-w-7xl mx-auto min-h-screen bg-white px-6 py-6 animate-pulse">
//                 {/* Banner Skeleton */}
//                 <div className="w-full h-48 sm:h-64 bg-zinc-200 rounded-3xl mb-8" />

//                 <div className="flex flex-col md:flex-row items-start gap-10">
//                     {/* Sidebar Skeleton */}
//                     <div className="w-full md:w-72 shrink-0 flex flex-col gap-3">
//                         <div className="h-12 w-full bg-zinc-100 rounded-xl" />
//                         <div className="h-12 w-full bg-zinc-100 rounded-xl" />
//                         <div className="h-12 w-full bg-zinc-100 rounded-xl" />
//                         <div className="h-12 w-full bg-zinc-100 rounded-xl" />
//                     </div>

//                     {/* Main Content Skeleton */}
//                     <div className="flex-1 w-full flex flex-col gap-6">
//                         <div className="h-8 w-48 bg-zinc-200 rounded-lg mb-2" />
//                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                             <div className="h-20 bg-zinc-100 rounded-2xl" />
//                             <div className="h-20 bg-zinc-100 rounded-2xl" />
//                         </div>
//                         <div className="h-40 bg-zinc-100 rounded-2xl mt-4" />
//                     </div>
//                 </div>
//             </div>
//         );
//     }

//     if (!user) return null;

//     return (
//         <div className="max-w-7xl mx-auto min-h-screen bg-white text-zinc-900 px-6 py-6">

//             <ProfileBanner />
//             <div className="flex flex-col md:flex-row items-start gap-10 mt-8">

//                 <ProfileSidebar activeTab={activeTab} searchParams={searchParams} setSearchParams={setSearchParams} user={user} />

//                 <main className="flex-1 min-w-0">
//                     <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
//                         {activeTab === 'profile' && <ProfileTab user={user} />}
//                         {activeTab === 'address' && <AddressTab user={user} />}
//                         {activeTab === 'orders' && <OrderTab fmt={fmt} fmtDate={fmtDate} />}
//                         {activeTab === 'password' && <PasswordTab />}
//                     </div>
//                 </main>
//             </div>

//             <style>{`
//                 @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@900&display=swap');
//                 .scrollbar-hide::-webkit-scrollbar { display: none; }
//                 .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
//             `}</style>
//         </div>
//     );
// };

// export default Profile;










// import React, { useEffect, useContext } from 'react';
// import { useNavigate, useSearchParams } from 'react-router-dom';
// import { ShopContext } from '../context/ShopContext';
// import Swal from 'sweetalert2';
// import ProfileSidebar from '../features/profile/ProfileSidebar';
// import ProfileBanner from '../features/profile/ProfileBanner';
// import ProfileTab from '../features/profile/ProfileTab';
// import OrderTab from '../features/profile/OrderTab';
// import PasswordTab from '../features/profile/PasswordTab';
// import AddressTab from '../features/profile/AddressTab'; // Nayi file
// import { Box, KeyRound, UserCircle2, MapPin } from 'lucide-react';

// /* ── Status helpers ── */
// const STATUS_STYLES = {
//     Pending: 'bg-blue-50 text-blue-600 border-blue-100',
//     Processing: 'bg-cyan-50 text-cyan-600 border-cyan-100',
//     Shipped: 'bg-amber-50 text-amber-600 border-amber-100',
//     Delivered: 'bg-emerald-50 text-emerald-600 border-emerald-100',
//     Cancelled: 'bg-rose-50 text-rose-500 border-rose-100',
//     Returned: 'bg-purple-50 text-purple-600 border-purple-100',
// };

// const STATUS_ICONS = {
//     Pending: 'fa-receipt',
//     Processing: 'fa-gear',
//     Shipped: 'fa-truck-fast',
//     Delivered: 'fa-box-open',
//     Cancelled: 'fa-ban',
//     Returned: 'fa-arrow-rotate-left',
// };

// export const StatusBadge = ({ status }) => (
//     <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${STATUS_STYLES[status] ?? STATUS_STYLES.Pending}`}>
//         <i className={`fa-solid ${STATUS_ICONS[status] ?? 'fa-receipt'}`} />
//         {status}
//     </span>
// );

// export const PremiumInput = ({ label, ...props }) => (
//     <div className="flex flex-col gap-1.5">
//         <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 ml-1">{label}</label>
//         <input
//             className="w-full px-5 py-3.5 rounded-lg border border-zinc-200 text-sm font-semibold text-zinc-800 outline-none
//             focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 transition-all placeholder-zinc-300 bg-white disabled:bg-zinc-50 disabled:cursor-not-allowed disabled:text-zinc-400 disabled:opacity-70 disabled:border-zinc-200"
//             {...props}
//         />
//     </div>
// );

// const fmt = (n) => Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
// const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

// /* ── Loading shell — mirrors the real layout (banner + sidebar + content)
//    so there's no jarring swap/layout-shift once the real data lands,
//    instead of a full-screen blocker that hides the whole page shape. ── */
// const ProfileSkeleton = () => (
//     <div className="max-w-7xl mx-auto min-h-screen bg-white px-6 py-6" role="status" aria-label="Loading your account">
//         <div className="h-30 rounded-2xl bg-zinc-100 animate-pulse" />
//         <div className="flex flex-col md:flex-row items-start gap-10 mt-8">
//             <div className="w-full md:w-72 shrink-0 rounded-xl shadow border border-gray-100 p-6 animate-pulse">
//                 <div className="flex items-center gap-4 mb-6">
//                     <div className="w-14 h-14 rounded-2xl bg-zinc-200 shrink-0" />
//                     <div className="flex-1 space-y-2">
//                         <div className="h-2.5 w-16 bg-zinc-200 rounded" />
//                         <div className="h-4 w-28 bg-zinc-200 rounded" />
//                     </div>
//                 </div>
//                 {Array.from({ length: 4 }).map((_, i) => (
//                     <div key={i} className="h-11 bg-zinc-100 rounded-xl mb-2" />
//                 ))}
//             </div>
//             <div className="flex-1 min-w-0 space-y-4 animate-pulse">
//                 <div className="h-8 w-48 bg-zinc-100 rounded" />
//                 <div className="h-32 bg-zinc-100 rounded-2xl" />
//                 <div className="h-32 bg-zinc-100 rounded-2xl" />
//             </div>
//         </div>
//     </div>
// );

// /* ── Session error — shown when a token exists but the profile fetch
//    failed or the server rejected the session. Distinct from "logged
//    out": we don't want to silently force a redirect on what might be a
//    transient network failure, so the person gets a clear choice. ── */
// const ProfileError = ({ message, onRetry, onSignInAgain }) => (
//     <div className="max-w-md mx-auto min-h-screen flex flex-col items-center justify-center text-center gap-5 px-6" role="alert">
//         <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-400 text-2xl">
//             <i className="fa-solid fa-circle-exclamation" />
//         </div>
//         <div>
//             <h2 className="text-xl font-black text-zinc-900 mb-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
//                 Couldn't load your account
//             </h2>
//             <p className="text-zinc-500 text-sm">{message}</p>
//         </div>
//         <div className="flex items-center gap-3">
//             <button
//                 onClick={onRetry}
//                 className="px-5 py-2.5 text-xs font-bold uppercase tracking-wide border border-zinc-300 rounded-full hover:border-zinc-500 transition-colors"
//             >
//                 Try again
//             </button>
//             <button
//                 onClick={onSignInAgain}
//                 className="px-5 py-2.5 text-xs font-bold uppercase tracking-wide bg-zinc-950 text-white rounded-full hover:bg-zinc-800 transition-colors"
//             >
//                 Sign in again
//             </button>
//         </div>
//     </div>
// );

// const Profile = () => {
//     const navigate = useNavigate();
//     const [searchParams, setSearchParams] = useSearchParams();
//     const activeTab = searchParams.get('tab') || 'profile';
//     const { user, isUserLoading, userError, getUserProfile } = useContext(ShopContext); 

//     /* Only auto-redirect to /login when there's genuinely no token —
//        i.e. the person is actually logged out. If a token exists but the
//        profile fetch failed (expired session, network error), that's
//        handled by the ProfileError branch below instead of a silent
//        redirect, since we don't want to force a logout on what might be
//        a recoverable, temporary failure. */
//     useEffect(() => {
//         if (!isUserLoading && !user && !userError && !localStorage.getItem('auth-token')) {
//             navigate('/login');
//         }
//     }, [isUserLoading, user, userError, navigate]);

//     if (isUserLoading) return <ProfileSkeleton />;

//     if (!user && userError) {
//         return (
//             <ProfileError
//                 message={userError}
//                 onRetry={getUserProfile}
//                 onSignInAgain={() => {
//                     localStorage.removeItem('auth-token');
//                     navigate('/login');
//                 }}
//             />
//         );
//     }

//     if (!user) return null;

//     return (
//         <div className="max-w-7xl mx-auto min-h-screen bg-white text-zinc-900 px-6 py-6">

//             <ProfileBanner />
//             <div className="flex flex-col md:flex-row items-start gap-10 mt-8">

//                 <ProfileSidebar activeTab={activeTab} setSearchParams={setSearchParams} user={user} />

//                 <main className="flex-1 min-w-0">
//                     <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
//                         {activeTab === 'profile' && <ProfileTab user={user} />}
//                         {activeTab === 'address' && <AddressTab user={user} />}
//                         {activeTab === 'orders' && <OrderTab fmt={fmt} fmtDate={fmtDate} />}
//                         {activeTab === 'password' && <PasswordTab />}
//                     </div>
//                 </main>
//             </div>

//             <style>{`
//                 @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@900&display=swap');
//                 .scrollbar-hide::-webkit-scrollbar { display: none; }
//                 .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
//             `}</style>
//         </div>
//     );
// };

// export default Profile;