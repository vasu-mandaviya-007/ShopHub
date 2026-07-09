
import React, { useState } from 'react';
import { updateUserPassword } from '../../apis/userApi';
import { PremiumInput } from '../../pages/Profile';
import { RefreshCw, Lock, Eye, EyeOff, CheckCircle2, XCircle } from 'lucide-react';
import { showToast } from '../../components/showToast';

const getStrength = (pwd) => {
    if (!pwd) return 0;
    let score = 0;
    if (pwd.length >= 6) score++;
    if (pwd.length >= 10) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    return score;
};

const strengthConfig = [ 
    { label: '', color: 'bg-zinc-200' },
    { label: 'Weak', color: 'bg-red-400' },
    { label: 'Fair', color: 'bg-amber-400' },
    { label: 'Good', color: 'bg-yellow-400' },
    { label: 'Strong', color: 'bg-emerald-400' },
    { label: 'Very strong', color: 'bg-emerald-500' },
];

const rules = [
    { label: 'At least 6 characters', test: (p) => p.length >= 6 },
    { label: 'Contains an uppercase letter', test: (p) => /[A-Z]/.test(p) },
    { label: 'Contains a number', test: (p) => /[0-9]/.test(p) },
];

const StrengthBar = ({ password }) => {
    const score = getStrength(password);
    const { label, color } = strengthConfig[score];
    return (
        <div className="mt-2.5">
            <div className="flex gap-1 mb-1.5">
                {[1, 2, 3, 4, 5].map(i => (
                    <div key={i}
                        className={`h-1 flex-1 rounded-full transition-all duration-300
                            ${i <= score ? color : 'bg-zinc-100'}`} />
                ))}
            </div>
            {password && (
                <p className={`text-[11px] font-medium transition-all
                    ${score <= 1 ? 'text-red-500'
                        : score <= 2 ? 'text-amber-500'
                            : score <= 3 ? 'text-yellow-600'
                                : 'text-emerald-600'}`}>
                    {label}
                </p>
            )}
        </div>
    );
};

const RuleItem = ({ label, passed }) => (
    <div className="flex items-center gap-2">
        {passed
            ? <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
            : <XCircle size={13} className="text-zinc-300 shrink-0" />}
        <span className={`text-xs transition-colors ${passed ? 'text-emerald-600' : 'text-zinc-400'}`}>
            {label}
        </span>
    </div>
);

const PasswordField = ({ label, value, onChange, placeholder, showToggle = true }) => {
    const [show, setShow] = useState(false);
    return (
        <div>
            <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-1.5">
                {label}
            </label>
            <div className="relative">
                <input
                    type={show ? 'text' : 'password'}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="w-full px-4 py-3 pr-11 rounded-xl border border-zinc-200 text-sm text-zinc-800 placeholder-zinc-300 bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-400 transition-all"
                />
                {showToggle && (
                    <button
                        type="button"
                        onClick={() => setShow(s => !s)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition-colors">
                        {show ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                )}
            </div>
        </div>
    );
};

const PasswordTab = () => {
    const [curPwd, setCurPwd] = useState('');
    const [newPwd, setNewPwd] = useState('');
    const [confPwd, setConfPwd] = useState('');
    const [pwdSaving, setPwdSaving] = useState(false);
    const [errors, setErrors] = useState({});

    const validate = () => {
        const e = {};
        if (!curPwd) e.curPwd = 'Current password is required.';
        if (!newPwd) e.newPwd = 'New password is required.';
        else if (newPwd.length < 6) e.newPwd = 'Must be at least 6 characters.';
        if (!confPwd) e.confPwd = 'Please confirm your new password.';
        else if (newPwd !== confPwd) e.confPwd = 'Passwords do not match.';
        if (curPwd && newPwd && curPwd === newPwd) e.newPwd = 'New password must differ from current.';
        return e;
    };

    const handleChangePwd = async () => {
        const e = validate();
        if (Object.keys(e).length) { setErrors(e); return; }
        setErrors({});
        setPwdSaving(true);
        try {
            const data = await updateUserPassword({ currentPassword: curPwd, newPassword: newPwd });
            if (data.success) {
                showToast('Password changed successfully!', "success");
                setCurPwd(''); setNewPwd(''); setConfPwd('');
            } else {
                setErrors({ curPwd: data.error || 'Failed to change password.' });
            }
        } catch (err) {
            showToast(err.response?.data?.error || 'Network error. Please try again.', "error");
        } finally {
            setPwdSaving(false);
        }
    };

    const mismatch = confPwd && newPwd !== confPwd;

    return (
        <div className="flex flex-col rounded-2xl border border-zinc-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] py-8 px-8 h-full gap-7 bg-white animate-in fade-in duration-300">

            {/* Header */}
            <div className="border-b border-zinc-100 pb-6">
                <h1 className="text-2xl font-black text-zinc-900 tracking-tight">Security & Password</h1>
                <p className="text-sm text-zinc-400 mt-1">Keep your account safe with a strong password.</p>
            </div>

            {/* Fields */}
            <div className="flex flex-col gap-5">

                {/* Current password */}
                <div>
                    <PasswordField
                        label="Current password"
                        value={curPwd}
                        onChange={e => { setCurPwd(e.target.value); setErrors(p => ({ ...p, curPwd: '' })); }}
                        placeholder="Enter your current password"
                    />
                    {errors.curPwd && (
                        <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                            <XCircle size={12} /> {errors.curPwd}
                        </p>
                    )}
                </div>

                <div className="h-px bg-zinc-100" />

                {/* New password + strength */}
                <div>
                    <PasswordField
                        label="New password"
                        value={newPwd}
                        onChange={e => { setNewPwd(e.target.value); setErrors(p => ({ ...p, newPwd: '' })); }}
                        placeholder="Min. 6 characters"
                    />
                    {newPwd && <StrengthBar password={newPwd} />}
                    {errors.newPwd && (
                        <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                            <XCircle size={12} /> {errors.newPwd}
                        </p>
                    )}

                    {/* Rules checklist */}
                    {newPwd && (
                        <div className="mt-3 flex flex-col gap-1.5 p-3 rounded-xl bg-zinc-50 border border-zinc-100">
                            {rules.map(r => (
                                <RuleItem key={r.label} label={r.label} passed={r.test(newPwd)} />
                            ))}
                        </div>
                    )}
                </div>

                {/* Confirm password */}
                <div>
                    <PasswordField
                        label="Confirm new password"
                        value={confPwd}
                        onChange={e => { setConfPwd(e.target.value); setErrors(p => ({ ...p, confPwd: '' })); }}
                        placeholder="Repeat new password"
                    />
                    {/* Live mismatch hint */}
                    {mismatch && !errors.confPwd && (
                        <p className="text-xs text-red-400 mt-1.5 flex items-center gap-1">
                            <XCircle size={12} /> Passwords don't match yet
                        </p>
                    )}
                    {!mismatch && confPwd && newPwd && (
                        <p className="text-xs text-emerald-500 mt-1.5 flex items-center gap-1">
                            <CheckCircle2 size={12} /> Passwords match
                        </p>
                    )}
                    {errors.confPwd && (
                        <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                            <XCircle size={12} /> {errors.confPwd}
                        </p>
                    )}
                </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end border-t border-zinc-100 pt-6">
                <button
                    onClick={handleChangePwd}
                    disabled={pwdSaving}
                    className="flex items-center justify-center gap-2 px-7 py-3 bg-zinc-950 text-white text-sm font-bold rounded-xl hover:bg-zinc-800 transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed shadow-sm">
                    {pwdSaving
                        ? <><RefreshCw size={15} className="animate-spin" /> Updating…</>
                        : <><Lock size={15} /> Update password</>}
                </button>
            </div>
        </div>
    );
};

export default PasswordTab;