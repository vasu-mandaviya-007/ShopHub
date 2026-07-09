

// Gemini Design

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { addAddress, deleteAddress, getAddress, updateAddress } from '../../../apis/addressApi.js';
import {
    FaExclamationCircle, FaHome, FaBriefcase, FaMapMarkerAlt,
    FaPen, FaTrash, FaPlus, FaTimes, FaCheck, FaSpinner
} from 'react-icons/fa';
import { AddressForm } from './AddressForm.jsx';
import { AddressCard } from './AddressCard.jsx';

/* ─────────────────────────────────────────────────
   Field + Input — shared tiny components
───────────────────────────────────────────────── */



const EMPTY_ADDRESS = {
    label: 'Home',
    firstName: '', lastName: '', email: '', phone: '',
    address1: '', address2: '', city: '', state: '', pin: '',
    isDefault: false,
};

const validateAddress = (d) => {
    const e = {};
    if (!d.firstName.trim()) e.firstName = 'Required';
    if (!d.lastName.trim()) e.lastName = 'Required';
    if (!/\S+@\S+\.\S+/.test(d.email)) e.email = 'Enter a valid email';
    if (!/^\+?[\d\s-]{8,15}$/.test(d.phone)) e.phone = 'Enter a valid phone number';
    if (!d.address1.trim()) e.address1 = 'Required';
    if (!d.city.trim()) e.city = 'Required';
    if (!d.state.trim()) e.state = 'Required';
    if (!/^\d{6}$/.test(d.pin)) e.pin = 'Enter valid 6-digit PIN';
    return e;
};

/* ─────────────────────────────────────────────────
   MAIN — AddressManager
───────────────────────────────────────────────── */
const AddressManager = ({ selectedId, onSelect, onAddressesReady }) => {

    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState(EMPTY_ADDRESS);
    const [formErrors, setFormErrors] = useState({});
    const [saving, setSaving] = useState(false);
    const [apiError, setApiError] = useState('');

    const formRef = useRef(null);

    /* ── Fetch saved addresses ── */
    const fetchAddresses = useCallback(async () => {
        setLoading(true);
        try {
            const data = await getAddress();
            const list = data.addresses || [];
            setAddresses(list);

            // Auto-select default, or first address
            if (!selectedId && list.length > 0) {
                const def = list.find(a => a.isDefault) || list[0];
                onSelect?.(def._id);
            }
            onAddressesReady?.(list);
        } catch (err) {
            console.error('fetchAddresses error:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchAddresses(); }, [fetchAddresses]);

    /* ── Open add/edit form ── */
    const openAddForm = () => {
        setFormData(EMPTY_ADDRESS);
        setFormErrors({});
        setEditingId(null);
        setShowForm(true);

        // 3. Form render hone ke thik baad scroll karne ke liye setTimeout ka use karte hain
        // Kyunki React ko DOM update karne mein kuch milliseconds lagte hain
        setTimeout(() => {
            if (formRef.current) {
                formRef.current.scrollIntoView({
                    behavior: "smooth", // Smooth scroll animation
                    block: "start"      // Form screen ke top par aayega
                });
            }
        }, 100);

    };

    const openEditForm = (address) => {
        setFormData({ ...address });
        setFormErrors({});
        setEditingId(address._id);
        setShowForm(true);
    };

    const updateForm = (k, v) => {
        setFormData(p => ({ ...p, [k]: v }));
        setFormErrors(e => ({ ...e, [k]: '' }));
    };

    /* ── Save (add or update) ── */
    const handleSave = async () => {
        const errs = validateAddress(formData);
        if (Object.keys(errs).length) { setFormErrors(errs); return; }

        setSaving(true);
        setApiError('');
        try {
            const isEdit = Boolean(editingId);
            const data = isEdit ? await updateAddress(editingId, formData) : await addAddress(formData);

            if (!data.success) {
                setApiError(data.error || 'Could not save address.');
                setSaving(false);
                return;
            }

            await fetchAddresses();
            // Select the newly added/edited address
            if (data.address?._id) onSelect?.(data.address._id);
            setShowForm(false);
        } catch (err) {
            console.error('save address error:', err);
            setApiError('Network error. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    /* ── Delete ── */
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this address?')) return;
        try {
            const data = await deleteAddress(id);
            if (data.success) {
                const remaining = addresses.filter(a => a._id !== id);
                setAddresses(remaining);
                if (selectedId === id) {
                    const def = remaining.find(a => a.isDefault) || remaining[0];
                    onSelect?.(def?._id ?? null);
                }
            }
        } catch (err) {
            console.error('delete address error:', err);
        }
    };

    /* ── Loading state ── */
    if (loading) {
        return (
            <div className="grid grid-cols-1 gap-4">
                {[1, 2].map(i => (
                    <div key={i} className="h-48 rounded-2xl bg-zinc-100 animate-pulse border border-zinc-200" />
                ))}
            </div>
        );
    }

    return (
        <div className="">
            {!showForm && (
                <div className="flex flex-col gap-6 ">
                    {/* Saved address list */}
                    {addresses.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                            {addresses.map(addr => (
                                <AddressCard
                                    key={addr._id}
                                    address={addr}
                                    selected={selectedId === addr._id}
                                    onSelect={onSelect}
                                    onEdit={openEditForm}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 px-4 rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50/50">
                            <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mx-auto mb-4">
                                <FaMapMarkerAlt className="text-blue-500 text-xl" />
                            </div>
                            <p className="text-zinc-900 font-bold text-lg">No addresses found</p>
                            <p className="text-sm text-zinc-500 mt-1">Add a delivery address to proceed with your order.</p>
                        </div>
                    )}

                    {/* Add new address button */}
                    <button
                        type="button"
                        onClick={openAddForm}
                        className="flex items-center justify-center gap-2 py-4 rounded-lg border-2 border-dashed border-zinc-300 text-sm font-bold text-zinc-600 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 mt-2"
                    >
                        <FaPlus /> Add New Address
                    </button>

                </div>

            )}

            {/* Inline add/edit form */}
            {showForm && (

                <div ref={formRef} className="scroll-mt-20">

                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-100">
                        <h3 className="text-xl font-black text-zinc-900">
                            {editingId ? 'Edit Delivery Address' : 'Add New Address'}
                        </h3>
                        <button
                            type="button"
                            onClick={() => setShowForm(false)}
                            className="w-10 h-10 rounded-full hover:bg-zinc-100 flex items-center justify-center transition-colors text-zinc-500 hover:text-rose-500"
                        >
                            <FaTimes />
                        </button>
                    </div>

                    <AddressForm data={formData} onChange={updateForm} errors={formErrors} />

                    {apiError && (
                        <div className="mt-6 p-4 rounded-lg bg-rose-50 border border-rose-100 flex items-center gap-3">
                            <FaExclamationCircle className="text-rose-500" />
                            <p className="text-sm text-rose-700 font-bold">{apiError}</p>
                        </div>
                    )}

                    <div className="flex flex-col-reverse sm:flex-row gap-4 mt-8 pt-6 border-t border-zinc-100">
                        <button
                            type="button"
                            onClick={() => setShowForm(false)}
                            className="flex-1 py-3.5 rounded-[10px] border-2 border-zinc-200 text-sm font-bold text-zinc-600 hover:bg-zinc-50 hover:border-zinc-300 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={handleSave}
                            disabled={saving}
                            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-[10px] bg-linear-to-r from-blue-600 to-cyan-500 text-white text-sm font-bold hover:shadow-lg hover:shadow-blue-500/30 hover:scale-[1.02] transition-all disabled:opacity-70 disabled:scale-100 disabled:shadow-none"
                        >
                            {saving ? (
                                <><FaSpinner className="animate-spin" /> Saving...</>
                            ) : (
                                <><FaCheck /> {editingId ? 'Update Address' : 'Save Address'}</>
                            )}
                        </button>
                    </div>

                </div>
            )}

        </div>
    );
};

export default AddressManager;
export { validateAddress, EMPTY_ADDRESS };
