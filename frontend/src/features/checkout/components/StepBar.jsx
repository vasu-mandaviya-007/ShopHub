import React from "react";
import { FaCheck, FaClipboardCheck, FaCreditCard, FaShoppingCart } from "react-icons/fa";


export const STEPS = [
    { label: 'Address', icon: FaShoppingCart },
    { label: 'Payment', icon: FaCreditCard },
    { label: 'Review', icon: FaClipboardCheck },
]

export const StepBar = ({ current }) => (

    <div className="flex items-center justify-center mb-10">

        {STEPS.map((step, i) => {

            const done = i < current;

            const active = i === current;
            
            return (

                <React.Fragment key={step.label}>

                    <div className="flex flex-col items-center gap-2 relative z-10">

                        <div className="relative">
                            {/* Animated Ring */}
                            <div
                                className={`absolute -inset-1.5 rounded-full border-2 border-blue-500 transition-all duration-500 ease-out
                                    ${active
                                        ? "opacity-100 scale-100 animate-pulse"
                                        : "opacity-0 scale-75"
                                    }
                                `}
                            />

                            {/* Circle */}
                            <div
                                className={`relative w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 shadow-sm
                                    ${done
                                        ? "bg-linear-to-r from-emerald-400 to-teal-500 text-white shadow-emerald-500/30"
                                        : active
                                            ? "bg-linear-to-r from-blue-600 to-cyan-500 text-white shadow-blue-500/40"
                                            : "bg-white text-zinc-400 border-2 border-zinc-200"
                                    }`}
                            >
                                {done ? (
                                    <FaCheck className="text-xs" />
                                ) : (
                                    <step.icon className="text-base" />
                                )}
                            </div>
                        </div>
                        <span className={`absolute -bottom-6 w-max text-[11px] font-bold tracking-wider uppercase transition-colors duration-300
                            ${active ? 'text-blue-600' : done ? 'text-emerald-500' : 'text-zinc-400'}`}>
                            {step.label}
                        </span>
                    </div>
                    {i < STEPS.length - 1 && (
                        <div className="h-0.5 w-16 sm:w-24 mx-2 relative overflow-hidden bg-zinc-200 rounded-full">
                            <div className={`absolute top-0 left-0 h-full bg-linear-to-r from-emerald-400 to-teal-500 transition-all duration-700 ease-out`}
                                style={{ width: i < current ? '100%' : '0%' }}
                            />
                        </div>
                    )}
                </React.Fragment>
            );
        })}

    </div>

);