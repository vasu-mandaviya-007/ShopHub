
import React, { useState, useEffect, useRef } from 'react';
import {
    User, Mail, Phone, MapPin, Shield,
    Camera, Check, Loader2, AlertCircle,
    Edit3, Save, X, BadgeCheck,
    LogOut,
    Sparkles,
    KeyRound,
} from 'lucide-react';
import { IoSaveSharp, IoWarning } from 'react-icons/io5';

import { useAuthContext } from '../../context/AuthContext';
import { Button } from '@mui/material';
import PrimaryButton from '../../components/ui/PrimaryButton';

import { getProfile, updateProfile } from '../../apis/adminApi';
import { showToast } from '../../components/showToast';




const inputCls = `
    w-full px-3.5 py-3.5 rounded-lg
    border border-base-200 dark:border-base-700
    bg-white dark:bg-base-800
    text-[14px] text-base-900 dark:text-base-50
    outline-none
    focus:border-accent-400 focus:ring-2 focus:ring-accent-400/10
    disabled:bg-base-50 dark:disabled:bg-base-800/60
    disabled:text-base-400 dark:disabled:text-base-500
    disabled:cursor-not-allowed
    transition-all placeholder-base-300 dark:placeholder-base-600
`;

const labelCls = 'text-[11px] font-bold uppercase tracking-widest text-base-600 dark:text-base-300 mb-2 block';

/* ── field row component ── */
const Field = ({ icon: Icon, label, name, type = 'text', value, onChange, disabled, placeholder }) => (
    <div>
        <label className={labelCls}>{label}</label>
        <div className="relative">
            <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-400 pointer-events-none" />
            <input
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                disabled={disabled}
                placeholder={placeholder}
                className={`${inputCls} pl-9`}
            />
        </div>
    </div>
);
 

/* ── avatar initials ── */
const getInitials = (name = '') =>
    name.trim().split(' ').slice(0, 2).map(w => w[0]?.toUpperCase()).join('');


const ProfileSection = () => {

    const { triggerLogout, admin, setAdmin } = useAuthContext();

    const [profile, setProfile] = useState(null);

    const [form, setForm] = useState({
        name: admin?.name || '',
        email: admin?.email || '', 
        phone: admin?.phone || '',
        location: admin?.location || '',
    });
    const [avatar, setAvatar] = useState(admin?.avatar || null);

    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [avatarFile, setAvatarFile] = useState(null);
    const fileRef = useRef();


    const handleLogout = () => {
        triggerLogout();
    };

    const handleChange = (e) => {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }));
        if (error) setError('');
        if (success) setSuccess('');
    };

    /* ── Avatar file pick ── */
    const handleAvatarChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setAvatarFile(file);
        setAvatar(URL.createObjectURL(file));
    };

    /* ── Validate ── */
    const validate = () => {
        if (!form.name.trim()) return 'Name is required.';
        if (!form.email.trim()) return 'Email is required.';
        if (!/\S+@\S+\.\S+/.test(form.email)) return 'Enter a valid email.';
        return '';
    };


    const handleSave = async () => {
        const err = validate();
        if (err) {
            setError(err);
            return;
        }

        setSaving(true);
        setError('');

        try {

            const formData = new FormData();
            formData.append('name', form.name);
            formData.append('email', admin.email);
            formData.append('phone', form.phone);
            formData.append('location', form.location);

            if (avatarFile) {
                formData.append('avatar', avatarFile);
            }

            const data = await updateProfile(formData);

            if (data.success !== false && !data.error) {

                const updatedAdmin = data.admin || data;

                setAdmin(updatedAdmin);

                setAvatar(updatedAdmin?.avatar);

                showToast('Profile updated successfully!', 'success');

                setEditing(false);

                setAvatarFile(null);

            } else {
                setError(data.error || 'Update failed.');
                showToast(data.error || 'Update failed.', 'error');
            }
        } catch (err) {
            console.error('Update Profile Error:', err);

            if (err.response && err.response.data && err.response.data.error) {
                const backendError = err.response.data.error;
                setError(backendError);

                showToast(backendError, 'error');
            } else {
                setError('Network error. Please try again.');
                showToast('Network error. Please try again.', 'error');
            }
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        setForm({
            name: admin?.name || '',
            email: admin?.email || '',
            phone: admin?.phone || '',
            location: admin?.location || '',
        });
        setAvatar(admin?.avatar || null);
        setAvatarFile(null);
        setEditing(false);
        setError('');
    };

    /* ── Loading skeleton ── */
    if (loading) return (
        <div className="flex items-center justify-center py-32">
            <Loader2 className="w-10 h-10 text-accent-500 animate-spin" />
        </div>
    );

    const initials = getInitials(admin?.name || form.name);
    const role = profile?.role ? profile.role.charAt(0).toUpperCase() + profile.role.slice(1) : 'Admin';
    const statusOk = !profile?.status || profile.status === 'Active';

    /* ════════════════════ RENDER ════════════════════ */
    return (

        <div className="flex flex-col gap-5 px-3 pb-10">

            {/* ── Page heading ── */}
            <div className='flex justify-between items-center'>
                <div>
                    <h1 className="text-2xl font-extrabold text-base-900 dark:text-base-50 tracking-tight mb-1">
                        My Profile
                    </h1>
                    <p className="text-[13px] font-medium text-base-500 dark:text-base-400">
                        Manage your admin account information
                    </p>
                </div>
                <Button onClick={handleLogout} variant='contained' className='capitalize!' sx={{ py: 0.9, px: 3, borderRadius: "8px", background: "linear-gradient(135deg, var(--color-rose-400), var(--color-rose-700))" }} startIcon={<LogOut size={16} />} color='error'>
                    Logout
                </Button>

            </div>

            {/* ── Profile card ── */}
            <div className="bg-white dark:bg-base-950 border border-base-200 dark:border-base-800 rounded-2xl overflow-hidden">

                {/* Banner */}
                <div className="relative h-28 bg-linear-to-br from-base-900 to-base-700 overflow-hidden">

                    <div className="absolute inset-0 opacity-[0.06]"
                        style={{ backgroundImage: 'radial-linear(circle,#fff 1px,transparent 1px)', backgroundSize: '22px 22px' }} />
                    <div className="absolute -bottom-5 -right-5 w-36 h-36 rounded-full bg-sky-400/10 blur-2xl" />

                    {/* Decorative rings */}
                    <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full border border-white/10" />
                    <div className="absolute -top-4  -right-4  w-28 h-28 rounded-full border border-white/10" />

                    <div className="absolute top-2 left-4 flex items-center gap-2">
                        <Shield size={14} className="text-white/70" />
                        <span className="text-white/80 text-[12px] font-bold uppercase tracking-widest">Admin Account</span>
                    </div>

                </div>

                <div className="px-6 pb-10">

                    {/* Avatar row */}
                    <div className="flex items-end justify-between -mt-10 mb-5">
                        {/* Avatar */}
                        <div className="relative">
                            <div className="w-20 h-20 rounded-2xl border-4 border-white dark:border-base-900 overflow-hidden bg-linear-to-br from-base-700 via-base-800 to-base-600 flex items-center justify-center">
                                {avatar
                                    ? <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
                                    : <span className="text-white font-extrabold text-2xl">{initials}</span>
                                }
                            </div>
                            {/* Camera button */}
                            {editing && (
                                <button
                                    onClick={() => fileRef.current?.click()}
                                    className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-accent-gradient border-2 border-white dark:border-slate-900 flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                                >
                                    <Camera size={12} className="text-white" />
                                </button>
                            )}
                            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                        </div>

                        {/* Edit / Save buttons */}
                        <div className="flex items-center gap-2 translate-y-3 mb-1">

                            {editing ? (

                                <div className='fade-left flex gap-2'>

                                    <button
                                        onClick={handleCancel} disabled={saving}
                                        className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-bold border border-base-200 dark:border-base-700 text-base-600 dark:text-base-300 bg-white dark:bg-base-800 hover:bg-base-50 dark:hover:bg-base-900 transition-colors disabled:opacity-50"
                                    >
                                        <X size={14} /> Cancel
                                    </button>

                                    <PrimaryButton
                                        onClick={handleSave} disabled={saving}
                                        startIcon={<IoSaveSharp size={14} />}
                                        loading={saving} loadingPosition='start' loadingIndicator={<Loader2 size={14} className="animate-spin" />}
                                        sx={{ py: 0.9 }}
                                    >
                                        {saving ? "Saving…" : "Save Changes"}
                                    </PrimaryButton>

                                </div>

                            ) : (
                                <button
                                    onClick={() => { setEditing(true); setSuccess(''); }}
                                    className="flex fade-right items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-bold border border-base-200 dark:border-base-700 text-base-700 dark:text-base-200 bg-white dark:bg-base-800 hover:bg-base-50 dark:hover:bg-base-950 hover:border-base-300 dark:hover:border-base-600 transition-all"
                                >
                                    <Edit3 size={14} /> Edit Profile
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Name + role */}
                    <div className="mb-5">
                        <div className="flex items-center gap-2">
                            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-50">
                                {admin?.name || form.name}
                            </h2>
                            <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-accent-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-sky-100 dark:border-emerald-500/20">
                                <BadgeCheck size={11} /> Admin
                            </span>
                        </div>
                        <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
                            {admin?.email}
                        </p>
                    </div>

                    {/* Success / error banners */}
                    {success && (
                        <div className="flex items-center gap-2 text-[13px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 px-4 py-3 rounded-xl mb-5">
                            <Check size={15} className="shrink-0" /> {success}
                        </div>
                    )}
                    {error && (
                        <div className="flex items-center gap-2 text-[13px] font-semibold text-red-500 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 px-4 py-3 rounded-xl mb-5">
                            <IoWarning className="shrink-0 text-base" /> {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <Field
                            icon={User} label="Full Name" name="name"
                            value={form.name} onChange={handleChange}
                            disabled={!editing} placeholder="Your full name"
                        />
                        <Field
                            icon={Mail} label="Email Address" name="email" type="email"
                            value={form.email} onChange={handleChange}
                            disabled={!editing} placeholder="admin@shop.com"
                        />
                        <Field
                            icon={Phone} label="Phone Number" name="phone" type="tel"
                            value={form.phone} onChange={handleChange}
                            disabled={!editing} placeholder="+91 98765 43210"
                        />
                        <Field
                            icon={MapPin} label="Location" name="location"
                            value={form.location} onChange={handleChange}
                            disabled={!editing} placeholder="City, State"
                        />

                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Role', gradient: "from-sky-400 to-blue-500", icon: BadgeCheck, value: admin?.role?.charAt(0).toUpperCase() + admin?.role?.slice(1) || 'Admin', color: 'text-sky-600 dark:text-sky-400' },
                    { label: 'Status', gradient: `${statusOk ? 'from-emerald-400 to-teal-500' : 'from-rose-400 to-red-500'}`, icon: Sparkles, value: admin?.status || 'Active', color: admin?.status === 'Active' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500' },
                    { label: 'Member Since', gradient: "from-violet-400 to-purple-600", icon: User, value: admin?.createdAt ? new Date(admin.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : '—', color: 'text-slate-700 dark:text-slate-200' },
                    { label: 'Last Updated', gradient: "from-amber-400 to-orange-500", icon: KeyRound, value: admin?.updatedAt ? new Date(admin.updatedAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : '—', color: 'text-slate-700 dark:text-slate-200' },
                ].map(({ label, icon : Icon, gradient, value, color }) => (
                    <div key={label} className="bg-white dark:bg-box border border-base-200 dark:border-base-700 rounded-xl p-4">

                        <div className={`w-8 h-8 rounded-lg bg-linear-to-br ${gradient} flex items-center justify-center mb-3 shadow-md`}>
                            <Icon size={14} className="text-white" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-base-400 dark:text-base-500 mb-1.5">{label}</p>
                            <p className={`text-[14px] font-extrabold ${color}`}>{value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* ── Security note ── */}
            {/* <div className="flex items-start gap-3 bg-amber-50 dark:bg-amber-500/10 border border-amber-100 dark:border-amber-500/20 rounded-xl p-4">
                <AlertCircle size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <div>
                    <p className="text-[13px] font-bold text-amber-700 dark:text-amber-400 mb-0.5">Password changes</p>
                    <p className="text-[12px] text-amber-600/80 dark:text-amber-500/80">
                        To change your password, use the <span className="font-bold">Forgot Password</span> flow from the login page. This keeps your account secure.
                    </p>
                </div>
            </div> */}

        </div>

    );
};

export default ProfileSection;




