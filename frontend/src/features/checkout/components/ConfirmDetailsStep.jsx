import React from "react";
import { FaCreditCard, FaLock, FaMapMarkerAlt, FaMoneyBillWave, FaPen } from "react-icons/fa";


export const ConfirmDetailsStep = ({ address, method, setStep }) => (

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Address summary */}
        <div className="p-5 border border-zinc-100 rounded-xl bg-zinc-50 relative group">
            <button onClick={() => setStep(0)} className="absolute top-4 right-4 text-zinc-400 hover:text-blue-500 p-2 rounded-full hover:bg-blue-50 transition-colors">
                <FaPen className="text-xs" />
            </button>
            <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-1.5"><FaMapMarkerAlt /> Deliver To</p>
            <p className="text-sm font-bold text-zinc-800">{address?.firstName} {address?.lastName}</p>
            <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed">
                {address?.address1}{address?.address2 ? ', ' + address.address2 : ''} <br />
                {address?.city}, {address?.state} – {address?.pin}
            </p>
            <p className="text-xs font-semibold text-zinc-600 mt-2">{address?.phone}</p>
        </div>

        {/* Payment summary */}
        <div className="p-5 border border-zinc-100 rounded-xl bg-zinc-50 relative group">
            <button onClick={() => setStep(1)} className="absolute top-4 right-4 text-zinc-400 hover:text-blue-500 p-2 rounded-full hover:bg-blue-50 transition-colors">
                <FaPen className="text-xs" />
            </button>
            <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-1.5"><FaLock /> Payment</p>
            <div className="flex items-center gap-3 mt-2">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${method === 'stripe' ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'}`}>
                    {method === 'stripe' ? <FaCreditCard /> : <FaMoneyBillWave />}
                </div>
                <div>
                    <p className="text-sm font-bold text-zinc-800">
                        {method === 'stripe' ? 'Credit / Debit Card' : 'Cash on Delivery'}
                    </p>
                    <p className="text-xs text-zinc-500 mt-0.5">
                        {method === 'stripe' ? 'Secured by Stripe' : 'Pay at doorstep'}
                    </p>
                </div>
            </div>
        </div>
    </div>
);