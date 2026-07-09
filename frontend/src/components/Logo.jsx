import React from 'react';

const Logo = ({ text = "ShopHub", className = "w-8 h-8" }) => {
    return (
        <div className="flex items-center gap-2 select-none cursor-pointer hover:opacity-90 transition-opacity">
            {/* 🔥 Gradient Shopping Bag SVG */}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                className={className}
            >
                <defs>
                    {/* Define your exact theme gradient for the SVG lines */}
                    <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3B82F6" />   {/* blue-500 */}
                        <stop offset="100%" stopColor="#22D3EE" /> {/* cyan-400 */}
                    </linearGradient>
                </defs>

                {/* Bag Handle */}
                <path
                    d="M16 11V7a4 4 0 00-8 0v4"
                    stroke="url(#logo-gradient)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                {/* Bag Body */}
                <path
                    d="M5 9h14l1 12H4L5 9z"
                    stroke="url(#logo-gradient)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="rgba(34, 211, 238, 0.08)" /* Very subtle cyan tint inside the bag */
                />

                {/* Abstract 'Hub' Node (A small tech-dot in the center) */}
                <circle cx="12" cy="14" r="2.5" fill="url(#logo-gradient)" stroke="none" />
            </svg>

            {/* 🔥 Gradient Text matching the bag */}
            <span
                className="text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
                {text}
            </span>
        </div>
    );
};

export default Logo;