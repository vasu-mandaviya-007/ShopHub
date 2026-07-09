//=======================================================
// Design 1
//=======================================================

// import React from "react";
// import { FaBriefcase, FaHome, FaMapMarkerAlt, FaPen, FaTrash } from "react-icons/fa";

// export const AddressCard = ({ address, selected, onSelect, onEdit, onDelete }) => {
//     const LABEL_ICONS = { Home: FaHome, Work: FaBriefcase, Other: FaMapMarkerAlt };
//     const Icon = LABEL_ICONS[address.label] || FaMapMarkerAlt;

//     return (
//         <div
//             onClick={() => onSelect(address._id)}
//             className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-all duration-200
//                 ${selected
//                     ? 'border-blue-500 bg-blue-50/30'
//                     : 'border-zinc-200 bg-white hover:border-zinc-300'}`}
//         >
//             {/* 1. Left Side: Radio Indicator */}
//             <div className={`mt-0.5 shrink-0 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors
//                 ${selected ? 'border-blue-600' : 'border-zinc-300'}`}>
//                 {selected && <div className="w-2 h-2 rounded-full bg-blue-600" />}
//             </div>

//             {/* 2. Right Side: Content Area */}
//             <div className="flex-1 w-full">

//                 {/* Header: Name + Labels in ONE line */}
//                 <div className="flex flex-wrap items-center gap-2 mb-1">
//                     <span className="text-sm font-bold text-zinc-900">
//                         {address.firstName} {address.lastName}
//                     </span>

//                     <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-600 text-[10px] font-semibold tracking-wide">
//                         <Icon className="text-[9px]" /> {address.label}
//                     </span>

//                     {address.isDefault && (
//                         <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-600 text-[10px] font-bold tracking-wide">
//                             Default
//                         </span>
//                     )}
//                 </div>

//                 {/* Address & Phone */}
//                 <p className="text-xs text-zinc-600 leading-snug mb-1">
//                     {address.address1}{address.address2 ? ', ' + address.address2 : ''}, {address.city}, {address.state} – {address.pin}
//                 </p>
//                 <p className="text-xs font-semibold text-zinc-700 mb-2">
//                     <span className="text-zinc-400 font-normal">Phone:</span> +91 {address.phone}
//                 </p>

//                 {/* Actions: Compact Text Buttons */}
//                 <div className="flex items-center gap-4">
//                     <button
//                         type="button"
//                         onClick={(e) => { e.stopPropagation(); onEdit(address); }}
//                         className="text-[11px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"
//                     >
//                         <FaPen className="text-[10px]" /> Edit
//                     </button>
//                     <button
//                         type="button"
//                         onClick={(e) => { e.stopPropagation(); onDelete(address._id); }}
//                         className="text-[11px] font-bold text-rose-500 hover:text-rose-600 flex items-center gap-1 transition-colors"
//                     >
//                         <FaTrash className="text-[10px]" /> Delete
//                     </button>
//                 </div>

//             </div>
//         </div>
//     );
// };



//=======================================================
// Design 2
//=======================================================


// import React, { useEffect, useRef, useState } from "react";
// import { FaBriefcase, FaEllipsisV, FaHome, FaMapMarkerAlt, FaPen, FaPhoneAlt, FaTrash } from "react-icons/fa";


// export const AddressCard = ({ address, selected, onSelect, onEdit, onDelete }) => {

//     const [menuOpen, setMenuOpen] = useState(false);
//     // Menu ref bahar click karne par close karne ke liye
//     const menuRef = useRef(null);

//     const LABEL_ICONS = { Home: FaHome, Work: FaBriefcase, Other: FaMapMarkerAlt };

//     const Icon = LABEL_ICONS[address.label] || FaMapMarkerAlt;

//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (menuRef.current && !menuRef.current.contains(event.target)) {
//                 setMenuOpen(false);
//             }
//         };
//         document.addEventListener("mousedown", handleClickOutside);
//         return () => document.removeEventListener("mousedown", handleClickOutside);
//     }, []);

//     return (

//         <div
//             onClick={() => onSelect(address._id)}
//             className={`relative flex items-start gap-3 px-4 pb-4 pt-3 rounded-xl border-2 cursor-pointer transition-all duration-300
//                 ${selected
//                     ? 'border-blue-500 bg-blue-50/40 shadow-sm shadow-blue-100'
//                     : 'border-zinc-100 hover:border-zinc-300 bg-white hover:bg-zinc-50/80'}`}
//         >

//             {/* Custom Radio indicator */}
//             <div className={`w-4 h-4 rounded-full mt-1 border-2 flex items-center justify-center transition-all duration-300
//                 ${selected ? 'border-blue-500 bg-blue-500' : 'border-zinc-300'}`}>
//                 {selected && <div className="w-1.5 h-1.5 rounded-full bg-white scale-in-center" />}
//             </div>

//             <div className="flex-1 w-full">

//                 <div className="flex items-center gap-2 mb-1 flex-wrap">
//                     <p className="text-base order-2 sm:order-1 font-bold text-zinc-900 ">{address.firstName} {address.lastName}</p>
//                     <div className="flex items-center gap-2 order-1 sm:order-2">
//                         <span className="flex items-center text-xs gap-1.5 px-3 py-1.5 rounded-md bg-white border border-zinc-200 text-zinc-600 text-[10px] font-black uppercase tracking-wider shadow-sm">
//                             <Icon className="text-[11px]" />
//                             {address.label}
//                         </span>
//                         {address.isDefault && (
//                             <span className="px-3 py-1.5 text-xs rounded-md bg-emerald-50 text-emerald-600 border border-emerald-100 text-[10px] font-black uppercase tracking-wider">
//                                 Default
//                             </span>
//                         )}
//                     </div>
//                 </div>

//                 <p className="text-sm text-zinc-500 mt-1.5 leading-relaxed pr-8 ">
//                     {address.address1}{address.address2 ? ', ' + address.address2 : ''},&nbsp;
//                     {address.city}, {address.state} – {address.pin}
//                 </p>
//                 <p className="text-sm font-semibold text-zinc-600 mt-2 flex items-center gap-1.5">
//                     <FaPhoneAlt className="text-xs text-zinc-400" /> {address.phone}
//                 </p>

//                 <div className="flex sm:hidden gap-4 mt-4 pt-4 border-t border-zinc-100/80">
//                     <button
//                         type="button"
//                         onClick={(e) => { e.stopPropagation(); onEdit(address); }}
//                         className="text-xs font-bold text-gray-600 hover:text-blue-600 transition-colors flex items-center bg-gray-100 border border-gray-200 gap-1.5 px-3 py-1.5 -ml-2 rounded-md hover:bg-blue-50"
//                     >
//                         <FaPen /> Edit
//                     </button>
//                     <button
//                         type="button"
//                         onClick={(e) => { e.stopPropagation(); onDelete(address._id); }}
//                         className="text-xs font-bold text-gray-600 hover:text-rose-500 transition-colors flex items-center bg-gray-100 border border-gray-200 gap-1.5 px-3 py-1.5 rounded-md hover:bg-rose-50"
//                     >
//                         <FaTrash /> Delete
//                     </button>
//                 </div>

//             </div>

//             {/* --- 3-DOT MENU SECTION --- */}
//             <div className="absolute top-2 right-2" ref={menuRef}>

//                 {/* 3-Dot Button */}
//                 <button
//                     type="button"
//                     onClick={(e) => {
//                         e.stopPropagation(); // Parent card select hone se rokne ke liye
//                         setMenuOpen(!menuOpen);
//                     }}
//                     className="p-2 text-zinc-400 hover:text-zinc-700 rounded-full hover:bg-zinc-100 transition-colors"
//                 >
//                     <FaEllipsisV className="text-sm" />
//                 </button>

//                 {/* Dropdown Box */}
//                 {menuOpen && (
//                     <div className="absolute right-0 top-full mt-1 w-28 bg-white border border-zinc-200 shadow-lg rounded-md p-1 z-20 overflow-hidden">
//                         <button
//                             type="button"
//                             onClick={(e) => {
//                                 e.stopPropagation();
//                                 setMenuOpen(false); // Menu close karo
//                                 onEdit(address); // Edit form kholo
//                             }}
//                             className="w-full text-left px-3 py-2 rounded-sm text-xs font-semibold text-zinc-600 hover:text-blue-600 hover:bg-blue-50 flex items-center gap-2 transition-colors"
//                         >
//                             <FaPen className="text-[10px]" /> Edit
//                         </button>
//                         <button
//                             type="button"
//                             onClick={(e) => {
//                                 e.stopPropagation();
//                                 setMenuOpen(false); // Menu close karo
//                                 onDelete(address._id); // Delete API call
//                             }}
//                             className="w-full text-left px-3 py-2 text-xs font-semibold text-zinc-600 hover:text-rose-600 hover:bg-rose-50 flex items-center gap-2 transition-colors"
//                         >
//                             <FaTrash className="text-[10px]" /> Delete
//                         </button>
//                     </div>
//                 )}
//             </div>

//         </div>
//     );
// };


//=======================================================
// Design 3
//=======================================================


// import React from "react";
// import { FaBriefcase, FaHome, FaMapMarkerAlt, FaPen, FaTrash } from "react-icons/fa";


// export const AddressCard = ({ address, selected, onSelect, onEdit, onDelete }) => {

//     const LABEL_ICONS = { Home: FaHome, Work: FaBriefcase, Other: FaMapMarkerAlt };

//     const Icon = LABEL_ICONS[address.label] || FaMapMarkerAlt;

//     return (

//         <div
//             onClick={() => onSelect(address._id)}
//             className={`relative p-5 rounded-xl border-2 cursor-pointer transition-all duration-300
//                 ${selected
//                     ? 'border-blue-500 bg-blue-50/40 shadow-sm shadow-blue-100'
//                     : 'border-zinc-100 hover:border-zinc-300 bg-white hover:bg-zinc-50/80'}`}
//         >
//             {/* Custom Radio indicator */}
//             <div className={`absolute top-5 right-5 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
//                 ${selected ? 'border-blue-500 bg-blue-500' : 'border-zinc-300'}`}>
//                 {selected && <div className="w-2 h-2 rounded-full bg-white scale-in-center" />}
//             </div>

//             <div className="flex items-center gap-2 mb-3">
//                 <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-zinc-200 text-zinc-600 text-[10px] font-black uppercase tracking-wider shadow-sm">
//                     <Icon className="text-[11px]" />
//                     {address.label}
//                 </span>
//                 {address.isDefault && (
//                     <span className="px-3 py-1.5 rounded-md bg-emerald-50 text-emerald-600 border border-emerald-100 text-[10px] font-black uppercase tracking-wider">
//                         Default
//                     </span>
//                 )}
//             </div>

//             <p className="text-base font-bold text-zinc-900 pr-8">{address.firstName} {address.lastName}</p>
//             <p className="text-sm text-zinc-500 mt-1.5 leading-relaxed pr-8 ">
//                 {address.address1}{address.address2 ? ', ' + address.address2 : ''},&nbsp;
//                 {address.city}, {address.state} – {address.pin}
//             </p>
//             <p className="text-sm font-semibold text-zinc-600 mt-2 flex items-center gap-1.5">
//                 <i className="fa-solid fa-phone text-xs text-zinc-400"></i> {address.phone}
//             </p>

//             <div className="flex gap-4 mt-4 pt-4 border-t border-zinc-100/80">
//                 <button
//                     type="button"
//                     onClick={(e) => { e.stopPropagation(); onEdit(address); }}
//                     className="text-xs font-bold text-gray-600 hover:text-blue-600 transition-colors flex items-center bg-gray-100 border border-gray-200 gap-1.5 px-3 py-1.5 -ml-2 rounded-md hover:bg-blue-50"
//                 >
//                     <FaPen /> Edit
//                 </button>
//                 <button
//                     type="button"
//                     onClick={(e) => { e.stopPropagation(); onDelete(address._id); }}
//                     className="text-xs font-bold text-gray-600 hover:text-rose-500 transition-colors flex items-center bg-gray-100 border border-gray-200 gap-1.5 px-3 py-1.5 rounded-md hover:bg-rose-50"
//                 >
//                     <FaTrash /> Delete
//                 </button>
//             </div>
//         </div>
//     );
// };


//=======================================================
// Design 4
//=======================================================


import React from "react";
import { FaBriefcase, FaHome, FaMapMarkerAlt, FaPen, FaTrash } from "react-icons/fa";


export const AddressCard = ({ address, selected, onSelect, onEdit, onDelete }) => {

    const LABEL_ICONS = { Home: FaHome, Work: FaBriefcase, Other: FaMapMarkerAlt };

    const Icon = LABEL_ICONS[address.label] || FaMapMarkerAlt;

    return (

        <div
            onClick={() => onSelect(address._id)}
            className={`relative p-5 rounded-xl border-2 cursor-pointer transition-all duration-300
                ${selected
                    ? 'border-blue-500 bg-blue-50/40 shadow-sm shadow-blue-100'
                    : 'border-zinc-100 hover:border-zinc-300 bg-white hover:bg-zinc-50/80'}`}
        >
            {/* Custom Radio indicator */}
            <div className={`absolute top-5 right-5 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
                ${selected ? 'border-blue-500 bg-blue-500' : 'border-zinc-300'}`}>
                {selected && <div className="w-2 h-2 rounded-full bg-white scale-in-center" />}
            </div>

            <div className="flex items-center gap-2 mb-3">
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-zinc-200 text-zinc-600 text-[10px] font-black uppercase tracking-wider shadow-sm">
                    <Icon className="text-[11px]" />
                    {address.label}
                </span>
                {address.isDefault && (
                    <span className="px-3 py-1.5 rounded-md bg-emerald-50 text-emerald-600 border border-emerald-100 text-[10px] font-black uppercase tracking-wider">
                        Default
                    </span>
                )}
            </div>

            <div className="flex items-center gap-2">
                <p className="text-base font-bold text-zinc-900 ">
                    {address.firstName} {address.lastName}
                </p>
                -
                <p className="text-sm font-semibold text-zinc-600 flex items-center gap-1.5">
                    <i className="fa-solid fa-phone text-xs text-zinc-400"></i> {address.phone}
                </p>

            </div>
            <p className="text-sm text-zinc-500 mt-1.5 leading-relaxed pr-8 ">
                {address.address1}{address.address2 ? ', ' + address.address2 : ''},&nbsp;
                {address.city}, {address.state} – {address.pin}
            </p>


            <div className="flex gap-4 ml-1 mt-3 pt-3 border-t border-zinc-100/80">
                <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onEdit(address); }}
                    className="text-xs font-bold text-gray-600 hover:text-blue-600 transition-colors flex items-center bg-gray-100 border border-gray-200 gap-1.5 px-3 py-1.5 -ml-2 rounded-md hover:bg-blue-50"
                >
                    <FaPen /> Edit
                </button>
                <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onDelete(address._id); }}
                    className="text-xs font-bold text-gray-600 hover:text-rose-500 transition-colors flex items-center bg-gray-100 border border-gray-200 gap-1.5 px-3 py-1.5 rounded-md hover:bg-rose-50"
                >
                    <FaTrash /> Delete
                </button>
            </div>
        </div>
    );
};


