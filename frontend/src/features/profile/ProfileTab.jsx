// import React, { useContext, useEffect, useState } from 'react'
// import { PremiumInput } from '../../pages/Profile';
// import { Edit3, RefreshCw, Save, X } from 'lucide-react';
// import { toast } from 'react-toastify';
// import { updateUserAccount } from '../../apis/userApi';
// import { ShopContext } from '../../context/ShopContext';
// import { useNavigate } from 'react-router-dom';
// import Swal from 'sweetalert2';




// const ProfileTab = ({ show}) => {

//     const navigate = useNavigate();
//     const { user, setUser, isloading } = useContext(ShopContext);

//     const [name, setName] = useState(user?.name || '');
//     const [phone, setPhone] = useState(user?.phone || '');
//     const [saving, setSaving] = useState(false);
//     const [editing, setEditing] = useState(false)


//     useEffect(() => {
//         if (!isloading && !user && !localStorage.getItem('auth-token')) {
//             navigate('/login');
//         }
//     }, [isloading, user, navigate]);

//     const handleLogout = () => {
//         Swal.fire({
//             title: 'Logging out?',
//             text: 'You will need to sign in again.',
//             icon: 'warning',
//             showCancelButton: true,
//             confirmButtonText: 'Logout',
//             confirmButtonColor: '#ef4444',
//             cancelButtonText: 'Cancel',
//         }).then(({ isConfirmed }) => {
//             if (isConfirmed) {
//                 localStorage.removeItem('auth-token');
//                 navigate('/');
//                 window.location.reload();
//             }
//         });
//     };

//     if (isloading) return (
//         <div className="max-w-4xl mx-auto px-4 sm:px-8 py-16 animate-pulse">
//             <div className="h-10 w-48 bg-zinc-200 rounded-xl mb-8" />
//             <div className="h-64 bg-zinc-100 rounded-3xl" />
//         </div>
//     );

//     if (!user) return null;


//     const handleSave = async () => {
//         if (!name.trim()) { toast.error('Name cannot be empty.'); return; }
//         setSaving(true);
//         try {
//             const data = await updateUserAccount({ name, phone });
//             if (data.success) {
//                 setUser(data.user);
//                 toast.success('Profile details updated!');
//             } else { toast.error(data.error || 'Update failed.'); }
//         } catch (err) { toast.error(err.response?.data?.error || 'Network error.'); }
//         finally { setSaving(false); }
//     };

//     const handleCancel = () => {
//         setName(user?.name);
//         setPhone(user?.phone);
//         setEditing(false);
//     }


//     return (
//         <div className={`flex min-h-155 fade-up flex-col rounded-lg border border-gray-100 shadow-[0_0_3px_rgba(0,0,0,0.05)] py-6 px-8 h-full gap-8`}>

//             <div className="border-b border-zinc-200 pb-6 mb-2 flex flex-col md:flex-row items-center justify-between gap-6">
//                 <div className="text-center md:text-left">
//                     <h1 className="text-[24px] font-bold text-zinc-900 " >
//                         Profile Details
//                     </h1>
//                     <p className="text-sm text-zinc-500 mt-1 font-medium">Welcome back to ShopEase!</p>
//                 </div>

//                 <div className="flex items-center gap-2 mb-1">

//                     {!editing && (
//                         <button
//                             onClick={() => { setEditing(true); }}
//                             className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-bold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-sky-300 dark:hover:border-sky-600 transition-all"
//                         >
//                             <Edit3 size={14} /> Edit Profile
//                         </button>
//                     )}
//                 </div>

//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <PremiumInput disabled={!editing} label="Full Name" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" />
//                 <PremiumInput disabled={!editing} label="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" type="tel" />
//                 <div className="md:col-span-2">
//                     <PremiumInput label="Email address" value={user?.email || ''} disabled type="email" />
//                 </div>
//             </div>

//             {
//                 editing && (
//                     <div className="flex justify-end fade-left gap-4 mt-2">

//                         <button onClick={handleCancel} disabled={saving}
//                             className="flex items-center justify-center gap-2 px-10 py-4 bg-white text-zinc-950 border border-zinc-200 text-sm font-bold rounded-xl hover:bg-zinc-50 transition-all active:scale-95 disabled:opacity-70 shadow-sm">
//                             Cancel
//                         </button>

//                         <button onClick={handleSave} disabled={saving}
//                             className="flex items-center justify-center gap-2 px-10 py-4 bg-zinc-950 text-white text-sm font-bold rounded-xl hover:bg-zinc-800 transition-all active:scale-95 disabled:opacity-70">
//                             {saving ? <><RefreshCw size={16} className="animate-spin" /> Saving…</> : <><Save size={18} /> Save Profile</>}
//                         </button>

//                     </div>
//                 )
//             }

//         </div>
//     );
// };


// export default ProfileTab




import React, { useState } from 'react';
import { updateUserAccount } from '../../apis/userApi';
import { Edit3, Save, RefreshCw, X, Edit } from 'lucide-react';
import { PremiumInput } from '../../pages/Profile';
import { showToast } from '../../components/showToast';
import { useAuth } from '../../context/AuthContext';

const ProfileTab = ({ user }) => {
    const { setUser } = useAuth();

    const [name, setName] = useState(user?.name || '');
    const [phone, setPhone] = useState(user?.phone || '');
    const [saving, setSaving] = useState(false);
    const [editing, setEditing] = useState(false);


    const handleSave = async () => {
        if (!name.trim()) {
            showToast("Name cannot be empty.", "error");
            return;
        }

        setSaving(true);

        try {
            const data = await updateUserAccount({ name, phone });

            if (data.success) {
                setUser(data.user);
                showToast("Profile details updated!", "success");
                setEditing(false);
            } else {
                showToast(data.error || "Failed to update profile.", "error");
            }
        } catch (err) {
            showToast(err.response?.data?.error || "Network error. Please try again.", "error");
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        setName(user?.name || '');
        setPhone(user?.phone || '');
        setEditing(false);
    };

    return (

        <div className="flex flex-col rounded-2xl border border-zinc-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] py-8 px-8 h-full gap-8 bg-white">

            <div className="border-b border-zinc-100 pb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black text-zinc-900 tracking-tight">Personal Details</h1>
                    <p className="text-sm text-zinc-500 mt-1 font-medium">Manage your personal information and contact details.</p>
                </div>
                {!editing && (
                    // <button onClick={() => setEditing(true)}
                    //     className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold border border-zinc-200 text-zinc-700 bg-white hover:bg-zinc-50 transition-all active:scale-95 shadow-sm">
                    //     <Edit3 size={16} /> Edit Profile
                    // </button>
                    <button onClick={() => setEditing(true)}
                        className="flex items-center gap-2 pl-3 pr-5 py-2.5 rounded-lg text-sm font-bold text-white bg-zinc-950 hover:bg-zinc-800 transition-all active:scale-95 shadow-md shadow-zinc-900/15">
                        <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center">
                            <Edit size={13} strokeWidth={3} />
                        </span>
                        Edit Profile
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <PremiumInput disabled={!editing} label="Full Name" value={name} onChange={e => setName(e.target.value)} placeholder="Enter your full name" />
                <PremiumInput disabled={!editing} label="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" type="tel" />
                <div className="md:col-span-2">
                    <PremiumInput label="Email address (Read Only)" value={user?.email || ''} disabled type="email" />
                </div>
            </div>

            {editing && (
                <div className="flex items-center justify-end gap-3 mt-4 animate-in fade-in duration-300 border-t border-zinc-100 pt-6">
                    <button onClick={handleCancel} disabled={saving}
                        className="flex items-center gap-2 px-6 py-3.5 bg-zinc-100 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200 text-sm font-bold rounded-xl transition-all active:scale-95 disabled:opacity-50">
                        <X size={18} /> Cancel
                    </button>
                    <button onClick={handleSave} disabled={saving}
                        className="flex items-center gap-2 px-8 py-3.5 bg-zinc-950 text-white text-sm font-bold rounded-xl hover:bg-zinc-800 transition-all active:scale-95 disabled:opacity-70 shadow-md">
                        {saving ? <><RefreshCw size={18} className="animate-spin" /> Saving…</> : <><Save size={18} /> Save Changes</>}
                    </button>
                </div>
            )}
        </div>
    );
};

export default ProfileTab;