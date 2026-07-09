import React, { useEffect, useState } from 'react'
import { showToast } from '../../../components/showToast';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton } from '@mui/material';
import { CheckCircle2, ImageIcon, Loader2, Plus, X } from 'lucide-react';
import PrimaryButton from '../../../components/ui/PrimaryButton';
import { dialogSx, labelCls, inputCls } from './productUtils';
import { addProduct } from '../../../apis/productApi'; 


const FIELDS = [
    { label: 'Product Name', name: 'name', type: 'text', ph: 'e.g. Blue Denim Jacket', full: true },
    { label: 'Category', name: 'category', type: 'text', ph: 'e.g. women, men, kid', full: true },
    { label: 'New Price (₹)', name: 'price', type: 'number', ph: '0', full: false },
    { label: 'Old Price (₹)', name: 'old_price', type: 'number', ph: '0', full: false },
    { label: 'Stock', name: 'stock', type: 'number', ph: '0', full: false },
];

const AddProductModal = ({ open, onClose, onAdded }) => {

    const EMPTY = { name: '', category: '', price: '', old_price: '', stock: '', image: '', available: true };
    const [form, setForm] = useState(EMPTY);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [preview, setPreview] = useState(null);

    useEffect(() => { if (!open) { setForm(EMPTY); setError(''); setPreview(null); } }, [open]);

    const handleChange = (e) => {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }));
        if (error) setError('');
    };

    const handleImageFile = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        setPreview(url);
        setForm(f => ({ ...f, image: url, _imageFile: file }));
    };

    const validate = () => {
        if (!form.name.trim()) return 'Product name is required.';
        if (!form.category.trim()) return 'Category is required.';
        if (Number(form.price) <= 0) return 'New price must be greater than 0.';
        return '';
    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        const err = validate();
        if (err) {
            setError(err);
            return;
        }

        setSaving(true);
        setError('');

        try {
            const formData = new FormData();
            formData.append("name", form.name.trim());
            formData.append("category", form.category.trim().toLowerCase());
            formData.append("new_price", Number(form.price));
            formData.append("old_price", Number(form.old_price) || 0);
            formData.append("available", form.available);
            formData.append("stock", Number(form.stock));

            if (form._imageFile) {
                formData.append("image", form._imageFile);
            } else if (form.image) {
                formData.append("pasted_url", form.image.trim());
            }

            const data = await addProduct(formData);

            if (data.success !== false && !data.error) {
                onAdded?.(data.product || data); // update parent list
                showToast('Product added successfully!', 'success');
                onClose();
            } else {
                setError(data.error || 'Failed to add product.');
                showToast(data.error || 'Failed to add product.', 'error');
            }
        } catch (err) {
            console.error("Add Product Error:", err);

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


    return (

        <Dialog open={open} fullWidth maxWidth="sm" onClose={onClose} sx={dialogSx}>


            <DialogTitle className="flex items-center justify-between py-5!">

                <div className="flex items-center gap-3">

                    <div className="w-9 h-9 rounded-lg bg-accent-gradient flex items-center justify-center">
                        <Plus size={15} className="text-white" />
                    </div>

                    <div>
                        <h2 className="font-bold text-base text-base-900 dark:text-base-50">Add Product</h2>
                        <p className="text-[11px] font-mono text-base-400">Fill in the details below</p>
                    </div>

                </div>

                <IconButton onClick={onClose} ><X size={20} /></IconButton>

            </DialogTitle>


            <DialogContent sx={{ px: 2.5, py: 2.5 }} className='relative' dividers >

                <div className="mb-4">

                    <label className={labelCls}>Product Image</label>

                    <label className="flex flex-col items-center justify-center gap-2 h-32 rounded-xl border-2 border-dashed border-base-200 dark:border-base-700 bg-base-50 dark:bg-base-800/50 cursor-pointer hover:border-sky-400 hover:bg-accent-50/50 dark:hover:bg-sky-900/10 transition-all group overflow-hidden">

                        {preview ? (
                            <img src={preview} alt="preview" className="h-full w-full object-contain p-2" />
                        ) : (
                            <>
                                <ImageIcon size={26} className="text-base-300 group-hover:text-accent-400 transition-colors" />
                                <span className="text-[12px] font-semibold text-base-400 group-hover:text-accent-500 transition-colors">
                                    Click to upload image
                                </span>
                                <span className="text-[11px] text-base-300">PNG, JPG up to 5MB</span>
                            </>
                        )}
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageFile} />
                    </label>

                    {/* <div className="flex items-center gap-2 mt-2">
                        <div className="flex-1 h-px bg-base-100 dark:bg-base-700" />
                        <span className="text-[11px] font-bold text-base-300">OR</span>
                        <div className="flex-1 h-px bg-base-100 dark:bg-base-700" />
                    </div>

                    <input
                        name="image_url" type="url"
                        placeholder="Paste image URL…"
                        className={`${inputCls} mt-2`}
                        onChange={e => { setForm(f => ({ ...f, image: e.target.value })); !form._imageFile && setPreview(e.target.value || null); }}
                    /> */}

                </div>

                {FIELDS.filter(f => f.full).map(({ label, name, type, ph }) => (
                    <div key={name} className="mb-3.5">
                        <label className={labelCls}>{label}</label>
                        <input className={inputCls} name={name} type={type} value={form[name]} onChange={handleChange} placeholder={ph} />
                    </div>
                ))}

                <div className="grid grid-cols-3 gap-3">
                    {FIELDS.filter(f => !f.full).map(({ label, name, type, ph }) => (
                        <div key={name}>
                            <label className={labelCls}>{label}</label>
                            <input className={inputCls} name={name} type={type} value={form[name]} onChange={handleChange} placeholder={ph} min={0} />
                        </div>
                    ))}
                </div>

                <div className="flex items-center justify-between mt-3 px-4 py-3 rounded-lg border border-base-100 dark:border-white/6 bg-base-50 dark:bg-base-800/50">
                    
                    <div>
                        <p className="text-[12px] font-bold text-base-700 dark:text-base-200">Available for Sale</p>
                        <p className="text-[11px] text-base-400 dark:text-base-500 mt-0.5">
                            {form.available ? 'Product is visible and purchasable' : 'Product is hidden from store'}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setForm(f => ({ ...f, available: !f.available }))}
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none 
                                        ${form.available
                                ? 'bg-linear-to-r from-accent-400 to-accent-500 shadow-md shadow-sky-500/30'
                                : 'bg-base-200 dark:bg-base-700'
                            }`}
                    >
                        <span className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-md transform transition-transform duration-200 
                                        ${form.available ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>

                </div>

            </DialogContent>

            <DialogActions sx={{ px: 2.5, pb: 2.5, pt: 1.5, gap: 1.5 }}>

                <Button variant="dark" onClick={onClose} sx={{ py: 1.1 }} disabled={saving}>
                    Cancel
                </Button>

                <PrimaryButton
                    onClick={handleSubmit}
                    disabled={saving}
                    loading={saving}
                    form="add-product-form"
                    loadingPosition="start"
                    startIcon={<CheckCircle2 size={14} />}
                    loadingIndicator={<Loader2 size={14} className="animate-spin" />}
                    sx={{ py: 1.1 }}
                >
                    {saving ? 'Saving Changes...' : 'Save Changes'}

                </PrimaryButton>

            </DialogActions>

        </Dialog>

    );

};

export default AddProductModal