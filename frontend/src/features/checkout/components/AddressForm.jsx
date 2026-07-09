import React, { useEffect, useRef } from "react";
import { FaBriefcase, FaExclamationCircle, FaHome, FaMapMarkerAlt } from "react-icons/fa";


const Field = ({ label, error, children }) => (
    <div className="flex flex-col gap-1.5">
        <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">{label}</label>
        {children}
        {error && (
            <p className="text-xs text-rose-500 font-medium flex items-center gap-1 mt-1">
                <FaExclamationCircle />{error}
            </p>
        )}
    </div>
);

const Input = ({ className = '', error, ...props }) => (
    <input
        className={`px-4 py-3.5 rounded-lg text-sm font-medium text-zinc-800 outline-none 
            border-2 ${error ? 'border-rose-500' : 'border-zinc-100 focus:border-blue-400 focus:bg-blue-50/30'} 
            transition-all placeholder-zinc-400 ${className}`}
        {...props}
        autoComplete="on"
    />
);



export const AddressForm = ({ data, onChange, errors }) => {

    return (

        <div className="flex flex-col gap-5">

            {/* Label / nickname for the address */}
            <Field label="Address Label">

                <div className="flex gap-3">

                    {['Home', 'Work', 'Other'].map(tag => {

                        const isSelected = data.label === tag;

                        return (

                            <button
                                key={tag}
                                type="button"
                                onClick={() => onChange('label', tag)}
                                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold border-2 transition-all duration-200
                                ${isSelected
                                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                                        : 'border-zinc-100 text-zinc-500 hover:border-zinc-300 hover:bg-zinc-50'}`}
                            >

                                {tag === 'Home' && <FaHome />}
                                {tag === 'Work' && <FaBriefcase />}
                                {tag === 'Other' && <FaMapMarkerAlt />}
                                {tag}

                            </button>

                        );

                    })}

                </div>

            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <Field label="First Name" error={errors.firstName}>
                    <Input name="firstName" error={errors.firstName} placeholder="Vasu" value={data.firstName} onChange={e => onChange('firstName', e.target.value)} />
                </Field>

                <Field label="Last Name" error={errors.lastName}>
                    <Input name="lastName" error={errors.lastName} placeholder="Mandaviya" value={data.lastName} onChange={e => onChange('lastName', e.target.value)} />
                </Field>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <Field label="Email Address" error={errors.email}>
                    <Input name="email" error={errors.email} type="email" placeholder="vasu@example.com" value={data.email} onChange={e => onChange('email', e.target.value)} />
                </Field>

                <Field label="Phone Number" error={errors.phone}>
                    <Input name="phone" error={errors.phone} type="tel" placeholder="+91 98765 43210" value={data.phone} onChange={e => onChange('phone', e.target.value)} />
                </Field>

            </div>

            <Field label="Address Line 1" error={errors.address1}>
                <Input name="address1" error={errors.address1} placeholder="House / Flat No., Street" value={data.address1} onChange={e => onChange('address1', e.target.value)} />
            </Field>

            <Field label="Address Line 2 (Optional)">
                <Input name="address2" placeholder="Area, Landmark" value={data.address2} onChange={e => onChange('address2', e.target.value)} />
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                <Field label="City" error={errors.city}>
                    <Input name="city" error={errors.city} placeholder="Junagadh" value={data.city} onChange={e => onChange('city', e.target.value)} />
                </Field>

                <Field label="State" error={errors.state}>
                    <Input name="state" error={errors.state} placeholder="Gujarat" value={data.state} onChange={e => onChange('state', e.target.value)} />
                </Field>

                <Field label="PIN Code" error={errors.pin}>
                    <Input name="pin" error={errors.pin} placeholder="362001" value={data.pin} onChange={e => onChange('pin', e.target.value)} maxLength={6} />
                </Field>

            </div>

            <label className="flex items-center gap-3 cursor-pointer select-none mt-2 p-3 rounded-lg border border-zinc-100 bg-white hover:bg-zinc-50 transition-colors w-max">

                <input
                    type="checkbox"
                    name="isDefault"
                    checked={data.isDefault}
                    onChange={e => onChange('isDefault', e.target.checked)}
                    className="w-4.5 h-4.5 accent-blue-600 rounded cursor-pointer"
                />

                <span className="text-sm font-bold text-zinc-700">Set as default address</span>

            </label>

        </div>

    )

};