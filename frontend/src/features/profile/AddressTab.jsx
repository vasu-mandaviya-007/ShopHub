

import React, { useState, useEffect, useRef } from 'react';
import { Edit3, Save, RefreshCw, X, MapPin, Plus, Trash2, Home, Briefcase, Map, AlertTriangle } from 'lucide-react';
import { PremiumInput } from '../../pages/Profile';
import { getAddress, addAddress, updateAddress, deleteAddress } from '../../apis/addressApi';
import { showToast } from '../../components/showToast';

const AddressTab = ({ user }) => {

    const topRef = useRef(null);

    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);

    const [viewMode, setViewMode] = useState('list'); // 'list', 'add', 'edit'
    const [editId, setEditId] = useState(null);

    // Form fields (Matching your Mongoose Schema)
    const [label, setLabel] = useState('Home');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address1, setAddress1] = useState('');
    const [address2, setAddress2] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [pin, setPin] = useState('');
    const [isDefault, setIsDefault] = useState(false);

    const [saving, setSaving] = useState(false);

    // Delete confirmation modal state — holds the address about to be
    // deleted (or null if the modal is closed)
    const [addressToDelete, setAddressToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    // 1. Fetch Addresses
    useEffect(() => {
        fetchUserAddresses();
    }, []);

    const fetchUserAddresses = async () => {
        setLoading(true);
        try {
            const data = await getAddress();
            if (data.success) {
                // Default address ko sabse upar dikhane ke liye sort kar sakte hain
                const sortedAddrs = (data.addresses || []).sort((a, b) => b.isDefault - a.isDefault);
                setAddresses(sortedAddrs);
            } else {
                showToast(data.error || 'Failed to load addresses.', "error");
            }
        } catch (err) {
            showToast(err.response?.data?.error || 'Network error while fetching addresses.', "error");
        } finally {
            setLoading(false);
        }
    };

    // 2. Open Add Form (Pre-fill with user info for better UX)
    const handleAddNew = () => {
        setLabel('Home');
        // User ke naam ko first name aur last name me split karna
        const nameParts = user?.name?.split(' ') || [];
        setFirstName(nameParts[0] || '');
        setLastName(nameParts.slice(1).join(' ') || '');
        setEmail(user?.email || '');
        setPhone(user?.phone || '');

        setAddress1(''); setAddress2(''); setCity(''); setState(''); setPin('');
        setIsDefault(false);
        setEditId(null);
        setViewMode('add');
    };

    // Open Edit Form
    const handleEdit = (addr) => {
        setLabel(addr.label || 'Home');
        setFirstName(addr.firstName || '');
        setLastName(addr.lastName || '');
        setEmail(addr.email || '');
        setPhone(addr.phone || '');
        setAddress1(addr.address1 || '');
        setAddress2(addr.address2 || '');
        setCity(addr.city || '');
        setState(addr.state || '');
        setPin(addr.pin || '');
        setIsDefault(addr.isDefault || false);
        setEditId(addr._id);
        setViewMode('edit');
        topRef.current?.scrollIntoView({
            behavior: 'smooth', // Smooth animation instead of a sudden jump
            block: 'start',     // Vertical alignment: 'start', 'center', 'end', or 'nearest'
        });
    };

    const handleCancel = () => {
        setViewMode('list');
        setEditId(null);
        topRef.current?.scrollIntoView({
            behavior: 'smooth', // Smooth animation instead of a sudden jump
            block: 'start',     // Vertical alignment: 'start', 'center', 'end', or 'nearest'
        });
    };

    // 3. Save Form
    const handleSave = async () => {
        // Validation check for required fields based on schema
        if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim() || !address1.trim() || !city.trim() || !state.trim() || !pin.trim()) {
            showToast('Please fill all required fields.', "error");
            return;
        }

        setSaving(true);
        try {
            const payload = { label, firstName, lastName, email, phone, address1, address2, city, state, pin, isDefault };
            let data;

            if (viewMode === 'edit' && editId) {
                data = await updateAddress(editId, payload);
            } else {
                data = await addAddress(payload);
            }

            if (data.success) {
                showToast(`Address ${viewMode === 'edit' ? 'updated' : 'added'} successfully!`, "success");
                await fetchUserAddresses();
                setViewMode('list');
            } else {
                showToast(data.error || 'Failed to save address.', "error");
            }
        } catch (err) {
            showToast(err.response?.data?.error || 'Network error. Please try again.', "error");
        } finally {
            setSaving(false);
        }
    };

    // 4. Delete Address — ab window.confirm() ki jagah custom modal khulta hai
    const handleDelete = (addr) => {
        setAddressToDelete(addr);
    };

    const cancelDelete = () => {
        if (deleting) return; // request chal rahi hai to bich me modal band mat karo
        setAddressToDelete(null);
    };

    const confirmDelete = async () => {
        if (!addressToDelete) return;
        const id = addressToDelete._id;

        setDeleting(true);
        try {
            const data = await deleteAddress(id);
            if (data.success) {
                showToast('Address deleted!', "success");
                setAddresses(prev => prev.filter(a => a._id !== id));
                setAddressToDelete(null);
            } else {
                showToast(data.error || 'Failed to delete address.', "error");
            }
        } catch (err) {
            showToast(err.response?.data?.error || 'Network error while deleting.', "error");
        } finally {
            setDeleting(false);
        }
    };

    // Helper function for Label Icons
    const getLabelIcon = (lbl) => {
        if (lbl === 'Work') return <Briefcase size={16} />;
        if (lbl === 'Other') return <Map size={16} />;
        return <Home size={16} />;
    };

    // ─── RENDERING ─────────────────────────────────────────────────────────────

    if (loading) {
        return (
            <div className="flex flex-col rounded-2xl border border-zinc-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] py-8 px-8 h-full gap-8 bg-white animate-pulse">
                <div className="h-8 bg-zinc-200 rounded w-1/3 mb-2" />
                <div className="h-32 bg-zinc-100 rounded-2xl w-full" />
                <div className="h-32 bg-zinc-100 rounded-2xl w-full" />
            </div>
        );
    }

    return (
        <div className="flex flex-col rounded-xl border border-zinc-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] py-8 px-8 h-full gap-8 bg-white animate-in fade-in duration-300">

            {/* Header Section */}
            <div ref={topRef} className="scroll-mt-30 border-b border-zinc-100 pb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black text-zinc-900 tracking-tight">Saved Addresses</h1>
                    <p className="text-sm text-zinc-500 mt-1 font-medium">Manage where you want your orders to be delivered.</p>
                </div>
                {viewMode === 'list' && (
                    <button onClick={handleAddNew}
                        className="flex items-center gap-2 pl-3 pr-5 py-2.5 rounded-lg text-sm font-bold text-white bg-zinc-950 hover:bg-zinc-800 transition-all active:scale-95 shadow-md shadow-zinc-900/15">
                        <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center">
                            <Plus size={13} strokeWidth={3} />
                        </span>
                        Add New
                    </button>
                )}
            </div>

            {/* LIST VIEW */}
            {viewMode === 'list' && (

                <div className="flex flex-col gap-4">

                    {addresses.length === 0 ? (

                        <div className="p-10 rounded-xl bg-zinc-50 border border-zinc-200 border-dashed text-center flex flex-col items-center justify-center gap-4">
                            <MapPin size={40} className="text-zinc-300" />
                            <div>
                                <p className="text-base font-bold text-zinc-900">No addresses found</p>
                                <p className="text-sm font-medium text-zinc-500 mt-1">You haven't saved any delivery address yet.</p>
                            </div>
                            <button onClick={handleAddNew} className="mt-2 px-6 py-2.5 bg-zinc-950 text-white text-sm font-bold rounded-xl active:scale-95 shadow-sm">
                                Add New Address
                            </button>
                        </div>

                    ) : (

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {addresses.map((addr) => (

                                <div key={addr._id} className="p-6 rounded-xl border border-zinc-100 shadow-sm bg-white hover:shadow-md transition-all flex flex-col justify-between gap-4 group relative">

                                    {addr.isDefault && (
                                        <span className="absolute top-4 right-4 bg-zinc-900 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md">
                                            Default
                                        </span>
                                    )}

                                    <div className="flex items-start gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${addr.label === 'Work' ? 'bg-amber-50 text-amber-600' : addr.label === 'Other' ? 'bg-emerald-50 text-emerald-600' : 'bg-sky-50 text-sky-600'}`}>
                                            {getLabelIcon(addr.label)}
                                        </div>
                                        <div className="min-w-0 pr-8">
                                            <p className="text-sm font-bold text-zinc-900 leading-snug flex items-center gap-2">
                                                {addr.firstName} {addr.lastName}
                                                <span className="text-[10px] text-zinc-400 bg-zinc-100 px-1.5 py-0.5 rounded uppercase tracking-wider">{addr.label}</span>
                                            </p>
                                            <p className="text-xs text-zinc-500 mt-2 font-medium leading-relaxed">
                                                {addr.address1} {addr.address2 ? `, ${addr.address2}` : ''} <br />
                                                {addr.city}, {addr.state} – {addr.pin}
                                            </p>
                                            <p className="text-xs text-zinc-600 font-bold mt-2"><i className="fa-solid fa-phone mr-1" /> {addr.phone}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 pt-4 border-t border-zinc-50 mt-2">
                                        <button onClick={() => handleEdit(addr)} className="flex-1 py-2.5 text-xs font-bold text-zinc-600 bg-zinc-50 hover:bg-zinc-100 rounded-lg transition-colors flex items-center justify-center gap-2 border border-zinc-100">
                                            <Edit3 size={14} /> Edit
                                        </button>
                                        <button onClick={() => handleDelete(addr)} className="flex-1 py-2.5 text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors flex items-center justify-center gap-2 border border-rose-100">
                                            <Trash2 size={14} /> Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* FORM VIEW (Add / Edit) */}
            {viewMode !== 'list' && (

                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 flex flex-col gap-6">

                    {/* Label Selector */}
                    <div>
                        <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 ml-1 mb-2 block">Address Type</label>
                        <div className="flex items-center gap-3">
                            {['Home', 'Work', 'Other'].map(l => (
                                <button key={l} type="button" onClick={() => setLabel(l)}
                                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-all border
                                    ${label === l ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-50'}`}>
                                    {getLabelIcon(l)} {l}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Contact Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5 rounded-xl bg-zinc-50 border border-zinc-100">
                        <PremiumInput label="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="Jane" />
                        <PremiumInput label="Last Name" value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Doe" />
                        <PremiumInput label="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" type="tel" />
                        <PremiumInput label="Email Address" value={email} onChange={e => setEmail(e.target.value)} placeholder="jane@example.com" type="email" />
                    </div>

                    {/* Address Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <PremiumInput label="Flat, House no., Building, Company" value={address1} onChange={e => setAddress1(e.target.value)} placeholder="E.g. Flat 201, Sunshine Apartments" />
                        </div>
                        <div className="md:col-span-2">
                            <PremiumInput label="Area, Street, Sector, Village (Optional)" value={address2} onChange={e => setAddress2(e.target.value)} placeholder="E.g. MG Road, Near Station" />
                        </div>
                        <PremiumInput label="City / Town" value={city} onChange={e => setCity(e.target.value)} placeholder="E.g. Mumbai" />
                        <PremiumInput label="State" value={state} onChange={e => setState(e.target.value)} placeholder="E.g. Maharashtra" />
                        <div className="md:col-span-2">
                            <PremiumInput label="Pincode" value={pin} onChange={e => setPin(e.target.value)} placeholder="E.g. 400001" type="number" />
                        </div>
                    </div>

                    {/* Make Default Checkbox */}
                    <label className="flex items-center gap-3 cursor-pointer mt-2 group w-fit">
                        <div className="relative flex items-center justify-center">
                            <input type="checkbox" checked={isDefault} onChange={e => setIsDefault(e.target.checked)} className="peer appearance-none w-5 h-5 border-2 border-zinc-300 rounded-md checked:bg-zinc-900 checked:border-zinc-900 transition-all cursor-pointer" />
                            <i className="fa-solid fa-check absolute text-white text-[10px] opacity-0 peer-checked:opacity-100 pointer-events-none" />
                        </div>
                        <span className="text-sm font-bold text-zinc-700 group-hover:text-zinc-900 transition-colors">Make this my default address</span>
                    </label>

                    {/* Form Actions */}
                    <div className="flex items-center justify-end gap-3 mt-4 border-t border-zinc-100 pt-6">
                        {/* <button onClick={handleCancel} disabled={saving}
                            className="flex items-center gap-2 px-6 py-3.5 bg-white text-zinc-700 border border-zinc-200 text-sm font-bold rounded-xl hover:bg-zinc-50 transition-all active:scale-95 disabled:opacity-70 shadow-sm">
                            <X size={18} /> Cancel
                        </button> */}
                        <button onClick={handleCancel} disabled={saving}
                            className="flex items-center gap-2 px-6 py-3.5 bg-zinc-100 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200 text-sm font-bold rounded-xl transition-all active:scale-95 disabled:opacity-50">
                            <X size={18} /> Cancel
                        </button>
                        <button onClick={handleSave} disabled={saving}
                            className="flex items-center gap-2 px-8 py-3.5 bg-zinc-950 text-white text-sm font-bold rounded-xl hover:bg-zinc-800 transition-all active:scale-95 disabled:opacity-70 shadow-md">
                            {saving ? <><RefreshCw size={18} className="animate-spin" /> Saving…</> : <><Save size={18} /> Save Address</>}
                        </button>
                    </div>
                </div>
            )}

            {/* DELETE CONFIRMATION MODAL */}
            {addressToDelete && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-sm animate-in fade-in duration-200"
                    onClick={cancelDelete}
                >
                    <div
                        className="bg-white rounded-3xl shadow-2xl shadow-zinc-900/20 w-full max-w-sm p-7 flex flex-col items-center text-center gap-5 animate-in fade-in zoom-in-95 duration-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
                            <AlertTriangle size={26} />
                        </div>

                        <div>
                            <h3 className="text-lg font-black text-zinc-900">Delete this address?</h3>
                            <p className="text-sm text-zinc-500 mt-1.5 leading-relaxed">
                                <span className="font-bold text-zinc-700">
                                    {addressToDelete.label} — {addressToDelete.address1}
                                </span>
                                <br />
                                This action can't be undone.
                            </p>
                        </div>

                        <div className="flex items-center gap-3 w-full mt-1">
                            <button
                                onClick={cancelDelete}
                                disabled={deleting}
                                className="flex-1 py-3 text-sm font-bold text-zinc-700 bg-zinc-50 hover:bg-zinc-100 rounded-xl transition-colors border border-zinc-100 disabled:opacity-60"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                disabled={deleting}
                                className="flex-1 py-3 text-sm font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                            >
                                {deleting
                                    ? <><RefreshCw size={16} className="animate-spin" /> Deleting…</>
                                    : <><Trash2 size={16} /> Delete</>}
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default AddressTab;