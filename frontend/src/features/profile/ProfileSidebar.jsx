




// import React from 'react';
// import { UserCircle2, Box, KeyRound, MapPin, LogOut } from 'lucide-react';
// import Swal from 'sweetalert2';
// import { useNavigate } from 'react-router-dom';

// import waterImg from "../../assets/water.png"

// const ProfileSidebar = ({ activeTab, setSearchParams, user }) => {
//     const navigate = useNavigate();

//     const TABS = [
//         { id: 'profile', label: 'My Profile', icon: UserCircle2 },
//         { id: 'address', label: 'Delivery Address', icon: MapPin },
//         { id: 'orders', label: 'Billing & Orders', icon: Box },
//         { id: 'password', label: 'Password & Security', icon: KeyRound },
//     ];

//     const handleLogout = () => {
//         Swal.fire({
//             title: 'Logging Out?',
//             text: 'You will need to sign in again to access your account.',
//             icon: 'question',
//             showCancelButton: true,
//             confirmButtonText: 'Yes, Sign Out',
//             confirmButtonColor: '#0a0a0a',
//             cancelButtonText: 'Cancel',
//             customClass: { popup: 'rounded-3xl p-6', title: 'font-serif text-2xl font-black text-zinc-950', cancelButton: 'rounded-xl', confirmButton: 'rounded-xl px-6' }
//         }).then(({ isConfirmed }) => {
//             if (isConfirmed) {
//                 localStorage.removeItem('auth-token');
//                 navigate('/');
//                 window.location.reload();
//             }
//         });
//     };

//     const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';

//     return (
//         <div className="w-full md:w-72 shrink-0 md:sticky top-20 bg-linear-to-br from-[#E9ECF4] to-[#ddf0f8] rounded-2xl p-6 flex flex-col font-sans shadow-sm">

//             {/* Profile Section */}
//             <div className="flex items-center gap-4 pb-6">
//                 <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-sm ring-4 ring-white/50 bg-white flex items-center justify-center text-xl font-black text-zinc-800">
//                     {/* User profile image ya initials */}
//                     {initials}
//                 </div>
//                 <div className="min-w-0">
//                     <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Welcome back</span>
//                     <h2 className="text-slate-800 text-lg font-bold truncate">{user?.name}</h2>
//                 </div>
//             </div>

//             {/* Divider */}
//             <div className="w-full h-px bg-slate-300/50 mb-4"></div>

//             {/* Navigation Links */}
//             <nav className="flex flex-col gap-1 flex-1">
//                 {TABS.map(tab => (
//                     <button key={tab.id} onClick={() => { setSearchParams({ tab: tab.id }), window.scrollTo({ top: 0, behavior: "smooth" }) }}
//                         className={`flex items-center gap-3 px-5 py-3.5 rounded-full text-[13px] font-bold transition-all
//                             ${activeTab === tab.id
//                                 ? 'bg-zinc-950 text-white shadow-md'
//                                 : 'text-slate-600 hover:text-zinc-950 hover:bg-white/60'}`}>
//                         <tab.icon size={18} className={activeTab === tab.id ? 'text-white' : 'text-slate-400'} />
//                         {tab.label}
//                     </button>
//                 ))}

//                 <div className="w-full h-px bg-slate-300/50 my-2"></div>

//                 <button onClick={handleLogout} className="flex items-center gap-3 px-5 py-3.5 rounded-full text-[13px] font-bold text-rose-600 hover:bg-rose-100 transition-all">
//                     <LogOut size={18} /> Sign Out
//                 </button>
//             </nav>
//         </div>
//     );
// };

// export default ProfileSidebar;








import React from 'react';
import { UserCircle2, Box, KeyRound, MapPin, LogOut } from 'lucide-react';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

// import waterImg from "../../assets/water.png"
// import banner_bg from "../../assets/banner_bg.jpeg"
import banner_bg from "../../assets/small-banner-bg.png"

const ProfileSidebar = ({ activeTab, setSearchParams, user }) => {
    const navigate = useNavigate();

    const TABS = [
        { id: 'profile', label: 'My Profile', icon: UserCircle2 },
        { id: 'address', label: 'Delivery Address', icon: MapPin },
        { id: 'orders', label: 'Billing & Orders', icon: Box },
        // { id: 'password', label: 'Password & Security', icon: KeyRound },
    ];

    const handleLogout = () => {
        Swal.fire({
            title: 'Logging Out?',
            text: 'You will need to sign in again to access your account.',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes, Sign Out',
            confirmButtonColor: '#0a0a0a',
            cancelButtonText: 'Cancel',
            customClass: { popup: 'rounded-3xl p-6', title: 'font-serif text-2xl font-black text-zinc-950', cancelButton: 'rounded-xl', confirmButton: 'rounded-xl px-6' }
        }).then(({ isConfirmed }) => {
            if (isConfirmed) {
                localStorage.removeItem('auth-token');
                navigate('/');
                window.location.reload();
            }
        });
    };

    const handleTabClick = (tabId) => {
        setSearchParams({ tab: tabId });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';

    return (
        <div className="w-full md:w-72 shrink-0 md:sticky top-20 bg-white rounded-xl border border-zinc-100 shadow-[0_2px_20px_rgba(0,0,0,0.04)] overflow-hidden font-sans">

            <div
                className="relative px-6 pt-7 pb-6 bg-[#081828] flex items-center bg-cover bg-center overflow-hidden w-full"
                style={{ backgroundImage: `url(${banner_bg})`, backgroundPosition: "center" }}
            >
                {/* Inner container ko w-full dena zaroori hai taaki wo padding ke bahar na nikle */}
                <div className="absolute inset-0 bg-black/30 rounded-3xl"></div>

                <div className="relative z-10 flex items-center gap-4 w-full">

                    {/* Avatar - shrink-0 ensure karta hai ki text bada hone par avatar pichke nahi */}
                    <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-lg font-black text-white shrink-0 shadow-lg shadow-blue-500/20">
                        {initials}
                    </div>

                    {/* Text Container - flex-1 aur min-w-0 truncation ke liye sabse important hain */}
                    <div className="flex-1 min-w-0">
                        <span className="text-rose-500 text-[10px] font-bold uppercase tracking-[0.2em] block truncate">
                            Member
                        </span>
                        <h2 className="text-white text-2xl font-bold truncate">
                            {/* Agar user.name undefined hua toh undefinedHello world print ho jayega, isliye template literal better hai */}
                            {user?.name ? `${user.name} Hello world Hello world Hello world` : 'Welcome'}
                        </h2>
                    </div>

                </div>
            </div>

            {/* ── Ticket-stub perforation ── */}
            <div className="relative flex items-center px-2">
                <span className="w-4 h-4 rounded-full bg-[#fafafa] border border-zinc-100 -ml-2 shrink-0" />
                <span className="flex-1 border-t border-dashed border-zinc-200 mx-1" />
                <span className="w-4 h-4 rounded-full bg-[#fafafa] border border-zinc-100 -mr-2 shrink-0" />
            </div>

            {/* ── Navigation ── */}
            <nav className="flex flex-col gap-1 p-4">
                {TABS.map(tab => {
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => handleTabClick(tab.id)}
                            className={`group relative flex items-center gap-3 pl-4 pr-4 py-3 rounded-lg text-[13px] font-bold transition-all duration-200
                                ${isActive
                                    ? 'bg-zinc-950 text-white shadow-md shadow-zinc-950/10'
                                    : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900'}`}
                        >
                            {isActive && (
                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-rose-500 rounded-r-full" />
                            )}
                            <tab.icon
                                size={17}
                                className={`shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${isActive ? 'text-white' : 'text-zinc-400'}`}
                            />
                            {tab.label}
                        </button>
                    );
                })}

                <div className="w-full h-px bg-zinc-100 my-2" />

                <button
                    onClick={handleLogout}
                    className="group flex items-center gap-3 pl-4 pr-4 py-3 rounded-xl text-[13px] font-bold text-rose-500 hover:bg-rose-50 transition-all duration-200"
                >
                    <LogOut size={17} className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                    Sign Out
                </button>
            </nav>
        </div>
    );
};

export default ProfileSidebar;