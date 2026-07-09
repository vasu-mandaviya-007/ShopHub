import React from 'react'


const ProfileBanner = () => {
    return (
        <div className="relative overflow-hidden rounded-xl h-28 w-full bg-linear-to-r from-[#28489d] to-[#11a8e8] flex flex-col items-center justify-center text-white">
            {/* Decorative circles */}
            <div className="absolute -left-12 -bottom-12 w-40 h-40 rounded-full border-12 border-cyan-400/20" />
            <div className="absolute -left-4 -top-16 w-24 h-24 rounded-full border-8 border-cyan-300/15" />

            <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full border-12 border-cyan-400/20" />
            <div className="absolute right-10 -bottom-13.75 w-28 h-28 rounded-full border-10 border-indigo-500/25" />

            {/* Content */}
            <h1 className="text-[18px] md:text-[20px] font-semibold">
                My Account
            </h1>

            <div className="mt-2 flex items-center gap-2 text-sm text-white/90">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 10.5L12 3l9 7.5M5.25 9.75V21h13.5V9.75"
                    />
                </svg>

                <span>»</span>
                <span>My Account</span>
            </div>
        </div>
    )
}

export default ProfileBanner