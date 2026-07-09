import React from "react";
import { FaCreditCard, FaMoneyBillWave } from "react-icons/fa";


// ── Payment method picker ────────────────────────────────────────
// const PAYMENT_METHODS = [
//     { id: 'stripe', label: 'Credit / Debit Card', sub: 'Fast & Secure via Stripe', icon: FaCreditCard, color: 'text-indigo-500', bg: 'bg-indigo-100' },
//     { id: 'cod', label: 'Cash on Delivery', sub: 'Pay when you receive', icon: FaMoneyBillWave, color: 'text-emerald-500', bg: 'bg-emerald-100' },
// ];
const PAYMENT_METHODS = [
    { id: 'stripe', label: 'Credit / Debit Card', sub: 'Fast & Secure via Stripe', icon: FaCreditCard, color: 'text-white', bg: 'bg-linear-to-br from-indigo-500 to-indigo-300' },
    { id: 'cod', label: 'Cash on Delivery', sub: 'Pay when you receive', icon: FaMoneyBillWave, color: 'text-white', bg: 'bg-linear-to-br from-emerald-500 to-emerald-300' },
];
export const PaymentMethodPicker = ({ method, onChange }) => (

    <div className="flex flex-col gap-4">

        {PAYMENT_METHODS.map(m => {

            const isSelected = method === m.id;

            return (
                <label key={m.id}
                    className={`flex items-center gap-4 p-5 rounded-xl cursor-pointer transition-all duration-300 border-2
                    ${isSelected
                            ? 'border-blue-400 bg-blue-50/50 shadow-sm shadow-blue-100'
                            : 'border-zinc-100 hover:border-zinc-300 bg-white hover:bg-zinc-50'}`}>

                    <input type="radio" name="paymentMethod" value={m.id}
                        checked={isSelected}
                        onChange={() => onChange(m.id)}
                        className="sr-only" />

                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${isSelected ? m.bg : 'bg-zinc-100'}`}>
                        <m.icon className={`text-xl ${isSelected ? m.color : 'text-zinc-400'}`} />
                    </div>

                    <div className="flex-1">
                        <p className={`text-base font-bold transition-colors ${isSelected ? 'text-blue-900' : 'text-zinc-800'}`}>{m.label}</p>
                        <p className="text-xs text-zinc-500 mt-1 font-medium">{m.sub}</p>
                    </div>

                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-300
                        ${isSelected ? 'border-blue-500 bg-blue-500' : 'border-zinc-300'}`}>
                        {isSelected && <div className="w-2 h-2 rounded-full bg-white scale-in-center" />}
                    </div>
                </label>
            );

        })}

    </div>

);