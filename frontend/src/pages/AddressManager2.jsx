import React, { useState, useEffect, useCallback, useRef } from 'react';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import { addAddress, deleteAddress, getAddress, updateAddress } from '../apis/addressApi.js';

/* ─────────────────────────────────────────────────
   Field + Input — shared tiny components
───────────────────────────────────────────────── */
const Field = ({ label, error, children }) => (
    <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">{label}</label>
        {children}
        {error && (
            <p className="text-xs text-rose-500">
                <i className="fa-solid fa-circle-exclamation mr-1" />{error}
            </p>
        )}
    </div>
);

const Input = ({ className = '', ...props }) => (
    <input
        className={`px-4 py-3 rounded-xl border border-zinc-200 text-sm text-zinc-800 outline-none
      focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all placeholder-zinc-300 ${className}`}
        {...props}
        autoComplete="on"
    />
);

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
   Address form (used for both Add + Edit)
───────────────────────────────────────────────── */
const AddressForm = ({ data, onChange, errors }) => (
    <div className="flex flex-col gap-5">
        {/* Label / nickname for the address */}
        <Field label="Address Label">
            <div className="flex gap-2">
                {['Home', 'Work', 'Other'].map(tag => (
                    <button
                        key={tag}
                        type="button"
                        onClick={() => onChange('label', tag)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border-2 transition-all
                            ${data.label === tag
                                ? 'border-blue-500 bg-linear-to-br from-blue-500 to-cyan-400 text-white'
                                : 'border-zinc-200 text-zinc-500 hover:border-zinc-300'}`}
                    >
                        {tag}
                    </button>
                ))}
            </div>
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="First Name" error={errors.firstName}>
                <Input placeholder="Ravi" value={data.firstName} onChange={e => onChange('firstName', e.target.value)} />
            </Field>
            <Field label="Last Name" error={errors.lastName}>
                <Input placeholder="Sharma" value={data.lastName} onChange={e => onChange('lastName', e.target.value)} />
            </Field>
        </div>
        <Field label="Email Address" error={errors.email}>
            <Input type="email" placeholder="ravi@email.com" value={data.email} onChange={e => onChange('email', e.target.value)} />
        </Field>
        <Field label="Phone Number" error={errors.phone}>
            <Input type="tel" placeholder="+91 98765 43210" value={data.phone} onChange={e => onChange('phone', e.target.value)} />
        </Field>
        <Field label="Address Line 1" error={errors.address1}>
            <Input placeholder="House / Flat No., Street" value={data.address1} onChange={e => onChange('address1', e.target.value)} />
        </Field>
        <Field label="Address Line 2 (Optional)">
            <Input placeholder="Area, Landmark" value={data.address2} onChange={e => onChange('address2', e.target.value)} />
        </Field>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <Field label="City" error={errors.city}>
                <Input placeholder="Mumbai" value={data.city} onChange={e => onChange('city', e.target.value)} />
            </Field>
            <Field label="State" error={errors.state}>
                <Input placeholder="Maharashtra" value={data.state} onChange={e => onChange('state', e.target.value)} />
            </Field>
            <Field label="PIN Code" error={errors.pin}>
                <Input placeholder="400001" value={data.pin} onChange={e => onChange('pin', e.target.value)} maxLength={6} />
            </Field>
        </div>

        <label className="flex items-center gap-2.5 cursor-pointer select-none mt-1">
            <input
                type="checkbox"
                checked={data.isDefault}
                onChange={e => onChange('isDefault', e.target.checked)}
                className="w-4 h-4 accent-blue-500"
            />
            <span className="text-sm text-zinc-600">Set as default address</span>
        </label>
    </div>
);

/* ─────────────────────────────────────────────────
   Single address card (selectable, edit/delete)
───────────────────────────────────────────────── */
const AddressCard = ({ address, selected, isDeleting, onSelect, onEdit, onDelete }) => {
    const LABEL_ICONS = { Home: 'fa-house', Work: 'fa-briefcase', Other: 'fa-location-dot' };
    return (
        <div
            onClick={() => !isDeleting && onSelect(address._id)}
            className={`relative p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200
                ${isDeleting ? 'opacity-50 pointer-events-none' : ''}
                ${selected
                    ? 'border-blue-400 bg-blue-50/50 shadow-sm shadow-blue-500/10'
                    : 'border-zinc-200 hover:border-zinc-300 bg-white'}`}
        >
            {/* Radio indicator */}
            <div className={`absolute top-5 right-5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all
                ${selected ? 'border-blue-500 bg-blue-500' : 'border-zinc-300'}`}>
                {selected && <div className="w-2 h-2 rounded-full bg-white" />}
            </div>

            <div className="flex items-center gap-2 mb-2">
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-600 text-[11px] font-bold uppercase tracking-wide">
                    <i className={`fa-solid ${LABEL_ICONS[address.label] || 'fa-location-dot'} text-[10px]`} />
                    {address.label}
                </span>
                {address.isDefault && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-wide">
                        Default
                    </span>
                )}
            </div>

            <p className="text-sm font-bold text-zinc-900 pr-8">{address.firstName} {address.lastName}</p>
            <p className="text-sm text-zinc-500 mt-1 leading-relaxed pr-8">
                {address.address1}{address.address2 ? ', ' + address.address2 : ''}, {address.city}, {address.state} – {address.pin}
            </p>
            <p className="text-sm text-zinc-500">{address.phone}</p>

            <div className="flex gap-3 mt-3 pt-3 border-t border-zinc-100">
                <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onEdit(address); }}
                    disabled={isDeleting}
                    className="text-xs font-semibold text-zinc-500 hover:text-blue-600 transition-colors flex items-center gap-1 disabled:opacity-50"
                >
                    <i className="fa-solid fa-pen text-[10px]" /> Edit
                </button>
                <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onDelete(address._id); }}
                    disabled={isDeleting}
                    className="text-xs font-semibold text-rose-400 hover:text-rose-600 transition-colors flex items-center gap-1 disabled:opacity-50"
                >
                    {isDeleting
                        ? <><i className="fa-solid fa-circle-notch fa-spin text-[10px]" /> Deleting…</>
                        : <><i className="fa-solid fa-trash text-[10px]" /> Delete</>}
                </button>
            </div>
        </div>
    );
};

/* ─────────────────────────────────────────────────
   MAIN — AddressManager2
   Props:
     selectedId, onSelect(id)   → controlled selection (lifted to Checkout)
     onAddressesReady(list)     → fires once on load so parent can prefill 'shipping'
───────────────────────────────────────────────── */
const AddressManager2 = ({ selectedId, onSelect, onAddressesReady }) => {
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');   // fetch failure — distinct from the form's save-error below
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState(EMPTY_ADDRESS);
    const [formErrors, setFormErrors] = useState({});
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [apiError, setApiError] = useState('');

    const isMountedRef = useRef(true);
    useEffect(() => {
        isMountedRef.current = true;
        return () => { isMountedRef.current = false; };
    }, []);

    // `fetchAddresses` is deliberately stable (empty dep array) so it
    // doesn't re-run on every selection change — but that means a plain
    // `selectedId` closure variable would go stale after the first render.
    // A ref always reads the CURRENT value without forcing the callback
    // to be recreated, so "auto-select default on load" only fires when
    // there's genuinely no selection yet, not whatever selectedId was
    // frozen at on mount.
    const selectedIdRef = useRef(selectedId);
    useEffect(() => { selectedIdRef.current = selectedId; }, [selectedId]);

    /* ── Fetch saved addresses ── */
    const fetchAddresses = useCallback(async () => {
        setLoading(true);
        setLoadError('');
        try {
            const data = await getAddress();
            const list = data.addresses || [];

            if (!isMountedRef.current) return;
            setAddresses(list);

            if (!selectedIdRef.current && list.length > 0) {
                const def = list.find(a => a.isDefault) || list[0];
                onSelect?.(def._id);
            }
            onAddressesReady?.(list);
        } catch (err) {
            console.error('fetchAddresses error:', err);
            if (isMountedRef.current) setLoadError("Couldn't load your saved addresses.");
        } finally {
            if (isMountedRef.current) setLoading(false);
        }
    }, [onSelect, onAddressesReady]);

    useEffect(() => { fetchAddresses(); }, [fetchAddresses]);

    /* ── Open add/edit form ── */
    const openAddForm = () => {
        setFormData(EMPTY_ADDRESS);
        setFormErrors({});
        setEditingId(null);
        setShowForm(true);
    };

    const openEditForm = (address) => {
        setFormData({ ...address });
        setFormErrors({});
        setEditingId(address._id);
        setShowForm(true);
    };

    const updateForm = (k, v) => { setFormData(p => ({ ...p, [k]: v })); setFormErrors(e => ({ ...e, [k]: '' })); };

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
                if (isMountedRef.current) {
                    setApiError(data.error || 'Could not save address.');
                    setSaving(false);
                }
                return;
            }

            await fetchAddresses();
            if (data.address?._id) onSelect?.(data.address._id);

            if (isMountedRef.current) {
                setShowForm(false);
                toast.success(isEdit ? 'Address updated' : 'Address added', { position: 'bottom-center', autoClose: 2000 });
            }
        } catch (err) {
            console.error('save address error:', err);
            if (isMountedRef.current) setApiError('Network error. Please try again.');
        } finally {
            if (isMountedRef.current) setSaving(false);
        }
    };

    /* ── Delete ── */
    const handleDelete = async (id) => {
        const { isConfirmed } = await Swal.fire({
            title: 'Delete this address?',
            text: "This can't be undone.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it',
            confirmButtonColor: '#f43f5e',
            cancelButtonText: 'Cancel',
            customClass: {
                popup: 'rounded-3xl p-6',
                title: 'font-serif text-xl font-black text-zinc-950',
                cancelButton: 'rounded-xl',
                confirmButton: 'rounded-xl px-6',
            },
        });
        if (!isConfirmed) return;

        setDeletingId(id);
        try {
            const data = await deleteAddress(id);

            if (!isMountedRef.current) return;

            if (data.success) {
                const remaining = addresses.filter(a => a._id !== id);
                setAddresses(remaining);
                if (selectedId === id) {
                    const def = remaining.find(a => a.isDefault) || remaining[0];
                    onSelect?.(def?._id ?? null);
                }
                toast.info('Address removed', { position: 'bottom-center', autoClose: 1500 });
            } else {
                toast.error(data.error || "Couldn't delete this address.");
            }
        } catch (err) {
            console.error('delete address error:', err);
            if (isMountedRef.current) toast.error('Network error. Please try again.');
        } finally {
            if (isMountedRef.current) setDeletingId(null);
        }
    };

    /* ── Loading state ── */
    if (loading) {
        return (
            <div className="flex flex-col gap-3" role="status" aria-label="Loading addresses">
                {[1, 2].map(i => (
                    <div key={i} className="h-28 rounded-2xl bg-zinc-100 animate-pulse" />
                ))}
            </div>
        );
    }

    /* ── Load failed — don't claim "no addresses" when we just don't know ── */
    if (loadError) {
        return (
            <div className="text-center py-10 px-4 rounded-2xl border border-rose-100 bg-rose-50/50" role="alert">
                <i className="fa-solid fa-circle-exclamation text-rose-400 text-2xl mb-2" />
                <p className="text-sm text-rose-600 mb-4">{loadError}</p>
                <button
                    onClick={fetchAddresses}
                    className="px-5 py-2.5 text-xs font-bold uppercase tracking-wide bg-linear-to-r from-blue-500 to-cyan-400 text-white rounded-full hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                >
                    Try again
                </button>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-5">

            {!showForm && (
                <>
                    {/* Saved address list */}
                    {addresses.length > 0 ? (
                        <div className="flex flex-col gap-3">
                            {addresses.map(addr => (
                                <AddressCard
                                    key={addr._id}
                                    address={addr}
                                    selected={selectedId === addr._id}
                                    isDeleting={deletingId === addr._id}
                                    onSelect={onSelect}
                                    onEdit={openEditForm}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8 px-4 rounded-2xl border-2 border-dashed border-zinc-200">
                            <i className="fa-solid fa-location-dot text-zinc-300 text-2xl mb-2" />
                            <p className="text-sm text-zinc-400">No saved addresses yet.</p>
                        </div>
                    )}

                    {/* Add new address button */}
                    <button
                        type="button"
                        onClick={openAddForm}
                        className="flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 border-dashed border-zinc-300 text-sm font-semibold text-zinc-500 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/40 transition-all"
                    >
                        <i className="fa-solid fa-plus text-xs" /> Add New Address
                    </button>
                </>
            )}

            {/* Inline add/edit form */}
            {showForm && (
                <div className="rounded-2xl border border-zinc-200 p-5 sm:p-6 bg-zinc-50/50">
                    <div className="flex items-center justify-between mb-5">
                        <h3 className="text-base font-black text-zinc-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                            {editingId ? 'Edit Address' : 'New Address'}
                        </h3>
                        <button
                            type="button"
                            onClick={() => setShowForm(false)}
                            className="w-8 h-8 rounded-full hover:bg-zinc-200 flex items-center justify-center transition-colors"
                        >
                            <i className="fa-solid fa-xmark text-zinc-500 text-sm" />
                        </button>
                    </div>

                    <AddressForm data={formData} onChange={updateForm} errors={formErrors} />

                    {apiError && (
                        <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-100 flex items-center gap-2">
                            <i className="fa-solid fa-triangle-exclamation text-rose-500 text-xs" />
                            <p className="text-xs text-rose-600 font-medium">{apiError}</p>
                        </div>
                    )}

                    <div className="flex gap-3 mt-6">
                        <button
                            type="button"
                            onClick={() => setShowForm(false)}
                            className="flex-1 py-3 rounded-xl border border-zinc-200 text-sm font-semibold text-zinc-600 hover:bg-white transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={handleSave}
                            disabled={saving}
                            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-linear-to-r from-blue-500 to-cyan-400 text-white text-sm font-bold hover:shadow-lg hover:shadow-blue-500/30 transition-all disabled:opacity-70 disabled:shadow-none"
                        >
                            {saving
                                ? <><i className="fa-solid fa-circle-notch fa-spin" /> Saving…</>
                                : <><i className="fa-solid fa-check text-xs" /> Save Address</>}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AddressManager2;
export { validateAddress, EMPTY_ADDRESS };