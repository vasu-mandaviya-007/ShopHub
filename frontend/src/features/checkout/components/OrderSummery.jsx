// import React, { useState } from 'react'
// import { FaShoppingCart } from 'react-icons/fa'
// import { FiInfo } from 'react-icons/fi'



// const OrderSummery = ({ mrpTotal, mrpDiscount, cartEntries, subtotal, discountAmt, promoCode, discount, shippingFee, taxAmount, taxRate, total }) => {

//     const [showMore, setShowMore] = useState(false);

//     return (

//         <div className="w-full mt-10 sm:mt-14 lg:w-100 xl:w-110 shrink-0 order-1 lg:order-2">

//             <div className="sticky top-20 bg-white rounded-2xl shadow-xl shadow-zinc-200/30 border border-zinc-100 p-6 sm:p-8">

//                 <h3 className="text-lg font-black text-zinc-900 mb-6 flex items-center gap-2">
//                     <FaShoppingCart className="text-blue-500" /> Order Summary
//                 </h3>

//                 {/* Items List (Mini) */}
//                 <div className={`relative group flex flex-col gap-4 ${showMore ? "max-h-75 overflow-y-auto" : "max-h-40 overflow-hidden"}  pr-2 scrollbar-thin scrollbar-thumb-zinc-200`} >

//                     {cartEntries.map(({ product, quantity, size }, index) => (

//                         <div key={product._id || index} className="flex items-center gap-4">
//                             <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-zinc-50 border border-zinc-100">
//                                 <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply" />
//                             </div>
//                             <div className="flex-1 min-w-0">
//                                 <p className="text-sm font-bold text-zinc-800 truncate">{product.name}</p>
//                                 <div className="flex items-center gap-2 mt-0.5">
//                                     {size && <span className="text-[10px] font-bold text-zinc-500 border border-zinc-200 px-1.5 rounded-sm">{size}</span>}
//                                     <span className="text-xs font-medium text-zinc-500">Qty: {quantity}</span>
//                                 </div>
//                             </div>
//                             <div className="text-right">
//                                 <p className="text-sm font-black text-zinc-900">
//                                     ₹{(product.new_price * quantity).toLocaleString('en-IN')}
//                                 </p>
//                             </div>
//                         </div>

//                     ))}

//                     {/* <button className='invisible translate-y-10 pointer-events-none group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:visible transition-all duration-300 absolute bottom-0 left-0 rounded-lg font-bold w-full py-3 bg-linear-to-t from-gray-200 to-transparent'> */}
//                     {
//                         !showMore && (
//                             <button onClick={() => setShowMore(true)} className='absolute text-sm bottom-0 left-0 text-black/60 rounded-lg font-bold w-full py-3 bg-linear-to-t from-gray-200 to-transparent'>
//                                 View More ({cartEntries.length - 2})
//                             </button>
//                         )
//                     }

//                 </div>

//                 <div className="h-px w-full bg-zinc-100 my-6"></div>

//                 {/* Price Breakdown */}
//                 <div className="flex flex-col gap-3 text-sm">
//                     {/* <div className="flex justify-between text-zinc-500">
//                         <span>Total MRP</span>
//                         <span className="font-medium text-zinc-800">₹{mrpTotal.toLocaleString('en-IN')}</span>
//                     </div> */}

//                     <div className="flex justify-between items-center text-zinc-500 relative group cursor-help">

//                         {/* Left Side: Label + Icon + Tax Text */}
//                         <div className="flex items-center gap-1.5">
//                             <span>Total MRP</span>
//                             <FiInfo className="text-zinc-400 text-[13px] hover:text-blue-500 transition-colors" />
//                             <span className="text-[10px] font-semibold text-zinc-400 hidden sm:inline-block mt-0.5">
//                                 (incl. of all taxes)
//                             </span>
//                         </div>

//                         {/* Right Side: Price */}
//                         <span className="font-semibold text-zinc-800">
//                             ₹{mrpTotal.toLocaleString('en-IN')}
//                         </span>

//                         {/* Hover Dropdown / Tooltip */}
//                         <div className="absolute left-0 top-full w-56 sm:w-64 bg-white border border-gray-200 shadow-xl overflow-hidden rounded-md z-20 invisible opacity-0 translate-y-2 transition-all duration-300 group-hover:visible group-hover:delay-500 group-hover:opacity-100 group-hover:translate-y-0">

//                             <h3 className="font-semibold px-4 pt-3 pb-2 text-xs uppercase tracking-widest text-gray-800 border-b border-zinc-100 rounded-t-xl">
//                                 Tax Breakdown
//                             </h3>

//                             <div className="px-4 py-3 flex flex-col gap-2.5">
//                                 {/* Base Price (MRP - Tax) */}
//                                 <div className="flex justify-between text-xs text-zinc-500 font-medium">
//                                     <span>Base Price</span>
//                                     {/* Note: 'taxAmount' apne hisaab se variable pass karna */}
//                                     <span>₹{(mrpTotal - taxAmount).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
//                                 </div>

//                                 {/* Estimated Tax */}
//                                 <div className="flex justify-between text-xs text-zinc-500 font-medium">
//                                     {/* Note: 'taxRate' apni storeSettings se nikal lena e.g. 18% */}
//                                     <span>GST ({taxRate}%)</span>
//                                     <span>₹{taxAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
//                                 </div>

//                                 {/* Total Line */}
//                                 <div className="flex justify-between text-xs font-bold text-zinc-800 pt-2.5 border-t border-dashed border-zinc-200 mt-0.5">
//                                     <span>Total MRP</span>
//                                     <span>₹{mrpTotal.toLocaleString('en-IN')}</span>
//                                 </div>
//                             </div>

//                             {/* Footer Note */}
//                             <div className="px-4 py-2 bg-emerald-50 border-t border-emerald-100">
//                                 <p className="text-[10px] font-bold text-emerald-600 text-center uppercase tracking-wider">
//                                     Tax is already included
//                                 </p>
//                             </div>
//                         </div>

//                     </div>

//                     {mrpDiscount > 0 && (
//                         <div className="flex justify-between text-emerald-500 font-medium">
//                             <span>Discount on MRP</span>
//                             <span>−₹{mrpDiscount.toLocaleString('en-IN')}</span>
//                         </div>
//                     )}
//                     {discountAmt > 0 && (
//                         <div className="flex justify-between text-emerald-500 font-medium">
//                             <span>Promo ({promoCode?.toUpperCase()})</span>
//                             <span>−₹{discountAmt.toLocaleString('en-IN')}</span>
//                         </div>
//                     )}
//                     <div className="flex justify-between text-zinc-500">
//                         <span>Shipping</span>
//                         <span className={`font-medium ${shippingFee === 0 ? 'text-emerald-500' : 'text-zinc-800'}`}>
//                             {shippingFee === 0 ? 'Free' : `₹${shippingFee}`}
//                         </span>
//                     </div>
//                     {taxAmount > 0 && (
//                         <div className="flex justify-between text-zinc-400 text-xs">
//                             <span>Includes Tax ({taxRate}%)</span>
//                             <span>₹{taxAmount.toLocaleString('en-IN')}</span>
//                         </div>
//                     )}

//                     <div className="flex justify-between items-end mt-4 pt-4 border-t border-dashed border-zinc-200">
//                         <span className="text-base font-bold text-zinc-800">Total to pay</span>
//                         <span className="text-2xl font-black text-blue-600 tracking-tight">₹{total.toLocaleString('en-IN')}</span>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default OrderSummery;



// import React, { useState } from 'react';
// import { FaShoppingCart } from 'react-icons/fa';
// import { FiInfo, FiChevronDown } from 'react-icons/fi';

// const OrderSummery = ({
//     mrpTotal, mrpDiscount, cartEntries, subtotal,
//     discountAmt, promoCode, discount, shippingFee,
//     taxAmount, taxRate, total
// }) => {
//     // State to track if list is expanded
//     const [isExpanded, setIsExpanded] = useState(false);

//     // Logic: Agar expanded nahi hai toh sirf shuru ke 2 items dikhao
//     const visibleItems = isExpanded ? cartEntries : cartEntries.slice(0, 2);
//     const hiddenCount = cartEntries.length - 2;

//     return (
//         <div className="w-full mt-10 sm:mt-14 lg:w-100 xl:w-110 shrink-0 order-1 lg:order-2">
//             <div className="sticky top-20 bg-white rounded-2xl shadow-xl shadow-zinc-200/40 border border-zinc-100 p-6 sm:p-8">

//                 <h3 className="text-lg font-black text-zinc-900 mb-5 flex items-center gap-2">
//                     <FaShoppingCart className="text-blue-600" /> Order Summary
//                     <span className="ml-auto bg-zinc-100 text-zinc-600 text-xs font-bold px-2 py-1 rounded-md">
//                         {cartEntries.length} Items
//                     </span>
//                 </h3>

//                 {/* Items List - Clean Approach */}
//                 <div className={`flex flex-col gap-4 transition-all duration-300 ${isExpanded ? 'max-h-[320px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-zinc-200' : ''}`}>
//                     {visibleItems.map(({ product, quantity, size }, index) => (
//                         <div key={product._id || index} className="flex items-center gap-4">
//                             <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 bg-zinc-50 border border-zinc-100">
//                                 <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply p-0.5" />
//                             </div>
//                             <div className="flex-1 min-w-0">
//                                 <p className="text-sm font-bold text-zinc-800 truncate">{product.name}</p>
//                                 <div className="flex items-center gap-2 mt-1">
//                                     {size && <span className="text-[10px] font-bold text-zinc-500 border border-zinc-200 px-1.5 py-0.5 rounded-sm">{size}</span>}
//                                     <span className="text-xs font-semibold text-zinc-500">Qty: {quantity}</span>
//                                 </div>
//                             </div>
//                             <div className="text-right shrink-0">
//                                 <p className="text-sm font-black text-zinc-900">
//                                     ₹{(product.new_price * quantity).toLocaleString('en-IN')}
//                                 </p>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* The "Show More / Hide" Toggle Button */}
//                 {hiddenCount > 0 && (
//                     <button
//                         onClick={() => setIsExpanded(!isExpanded)}
//                         className="mt-4 w-full py-2 flex items-center justify-center gap-1.5 text-xs font-bold text-blue-600 bg-blue-50/50 hover:bg-blue-50 rounded-lg transition-colors"
//                     >
//                         {isExpanded ? 'View Less' : `+ ${hiddenCount} more item${hiddenCount > 1 ? 's' : ''}`}
//                         <FiChevronDown className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
//                     </button>
//                 )}

//                 <div className="h-px w-full bg-zinc-100 my-6"></div>

//                 {/* Price Breakdown */}
//                 <div className="flex flex-col gap-3.5 text-sm">

//                     {/* Total MRP with Tax Dropdown */}
//                     <div className="flex justify-between items-center text-zinc-500 relative group cursor-help">
//                         <div className="flex items-center gap-1.5">
//                             <span>Total MRP</span>
//                             <FiInfo className="text-zinc-400 text-[13px] hover:text-blue-500 transition-colors" />
//                             <span className="text-[10px] font-semibold text-zinc-400 hidden sm:inline-block mt-0.5">
//                                 (incl. of all taxes)
//                             </span>
//                         </div>
//                         <span className="font-semibold text-zinc-800">
//                             ₹{mrpTotal.toLocaleString('en-IN')}
//                         </span>

//                         {/* Hover Dropdown / Tooltip */}
//                         <div className="absolute left-0 top-full mt-2 w-56 sm:w-64 bg-white border border-zinc-200 shadow-xl rounded-xl z-20 invisible opacity-0 translate-y-2 transition-all duration-300 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0">
//                             <h3 className="font-bold px-4 pt-3 pb-2 text-xs uppercase tracking-widest text-zinc-800 border-b border-zinc-100 bg-zinc-50/80 rounded-t-xl">
//                                 Tax Breakdown
//                             </h3>
//                             <div className="px-4 py-3 flex flex-col gap-2.5">
//                                 <div className="flex justify-between text-xs text-zinc-500 font-medium">
//                                     <span>Base Price</span>
//                                     <span>₹{Math.max(0, mrpTotal - taxAmount).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
//                                 </div>
//                                 <div className="flex justify-between text-xs text-zinc-500 font-medium">
//                                     <span>GST ({taxRate}%)</span>
//                                     <span>₹{taxAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
//                                 </div>
//                                 <div className="flex justify-between text-xs font-bold text-zinc-800 pt-2.5 border-t border-dashed border-zinc-200 mt-0.5">
//                                     <span>Total MRP</span>
//                                     <span>₹{mrpTotal.toLocaleString('en-IN')}</span>
//                                 </div>
//                             </div>
//                             <div className="px-4 py-2 bg-emerald-50 rounded-b-xl border-t border-emerald-100">
//                                 <p className="text-[10px] font-bold text-emerald-600 text-center uppercase tracking-wider">
//                                     Tax is already included
//                                 </p>
//                             </div>
//                         </div>
//                     </div>

//                     {mrpDiscount > 0 && (
//                         <div className="flex justify-between text-emerald-600 font-medium">
//                             <span>Discount on MRP</span>
//                             <span>−₹{mrpDiscount.toLocaleString('en-IN')}</span>
//                         </div>
//                     )}

//                     {discountAmt > 0 && (
//                         <div className="flex justify-between text-emerald-600 font-medium">
//                             <span>Promo ({promoCode?.toUpperCase()})</span>
//                             <span>−₹{discountAmt.toLocaleString('en-IN')}</span>
//                         </div>
//                     )}

//                     <div className="flex justify-between text-zinc-500">
//                         <span>Shipping Fee</span>
//                         <span className={`font-bold ${shippingFee === 0 ? 'text-emerald-600' : 'text-zinc-800'}`}>
//                             {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
//                         </span>
//                     </div>

//                     {/* Final Total Line */}
//                     <div className="flex justify-between items-end mt-3 pt-4 border-t-2 border-dashed border-zinc-200">
//                         <div className="flex flex-col">
//                             <span className="text-base font-bold text-zinc-800">Total to pay</span>
//                         </div>
//                         <span className="text-2xl font-black text-blue-600 tracking-tight">
//                             ₹{total.toLocaleString('en-IN')}
//                         </span>
//                     </div>

//                     {/* Total Savings Badge (Optional but great for UX) */}
//                     {(mrpDiscount > 0 || discountAmt > 0) && (
//                         <div className="mt-2 text-right">
//                             <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
//                                 You save ₹{(mrpDiscount + (discountAmt || 0)).toLocaleString('en-IN')}
//                             </span>
//                         </div>
//                     )}

//                 </div>
//             </div>
//         </div>
//     );
// };

// export default OrderSummery;




import React, { useState } from 'react'
import { FaShoppingCart } from 'react-icons/fa'
import { FiInfo, FiChevronDown, FiChevronUp } from 'react-icons/fi'

const COLLAPSED_COUNT = 2;

const OrderSummery = ({ mrpTotal, mrpDiscount, cartEntries, subtotal, discountAmt, promoCode, discount, shippingFee, codFee, taxAmount, taxRate, total }) => {

    const [showMore, setShowMore] = useState(false);

    // Slice, don't CSS-clip. The old version rendered every item and used a
    // fixed max-height to visually cut it off after ~2 rows, then guessed
    // the hidden count as `length - 2` — which breaks the moment row height
    // changes (long product name wraps, image loads at a different ratio),
    // and shows a nonsensical "View More (-1)" or "(0)" when there are 2 or
    // fewer items. Slicing means the visible list and the hidden count are
    // always exactly in sync, by construction.
    const hiddenCount = Math.max(cartEntries.length - COLLAPSED_COUNT, 0);
    const visibleEntries = showMore ? cartEntries : cartEntries.slice(0, COLLAPSED_COUNT);

    return (

        <div className="w-full mt-10 sm:mt-14 lg:w-100 xl:w-110 shrink-0 order-1 lg:order-2">

            <div className="sticky top-20 bg-white rounded-2xl shadow-xl shadow-zinc-200/30 border border-zinc-100 p-6 sm:p-8">

                <h3 className="text-lg font-black text-zinc-900 mb-6 flex items-center gap-2">
                    <FaShoppingCart className="text-blue-500" /> Order Summary
                </h3>

                {/* Items List (Mini) */}
                <div className={`flex flex-col gap-4 pr-2 ${showMore && cartEntries.length > 4 ? 'max-h-75 overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-200' : ''}`}>

                    {visibleEntries.map(({ product, quantity, size }, index) => (

                        <div key={product?._id || index} className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-zinc-50 border border-zinc-100">
                                <img src={product?.image} alt={product?.name} className="w-full h-full object-cover mix-blend-multiply" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-zinc-800 truncate">{product?.name}</p>
                                <div className="flex items-center gap-2 mt-0.5">
                                    {size && <span className="text-[10px] font-bold text-zinc-500 border border-zinc-200 px-1.5 rounded-sm">{size}</span>}
                                    <span className="text-xs font-medium text-zinc-500">Qty: {quantity}</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-black text-zinc-900">
                                    ₹{((product?.new_price ?? 0) * (quantity ?? 0)).toLocaleString('en-IN')}
                                </p>
                            </div>
                        </div>

                    ))}

                </div>

                {/* Show more / less toggle — only rendered when there's
                    actually something to hide, count is always accurate
                    since it comes from the same slice used to render above. */}
                {hiddenCount > 0 && (
                    <button
                        onClick={() => setShowMore(v => !v)}
                        className="w-full mt-2 py-2 flex items-center justify-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                        {showMore ? (
                            <>Show less <FiChevronUp className="text-sm" /></>
                        ) : (
                            <>Show {hiddenCount} more item{hiddenCount !== 1 ? 's' : ''} <FiChevronDown className="text-sm" /></>
                        )}
                    </button>
                )}

                <div className="h-px w-full bg-zinc-100 my-6"></div>

                {/* Price Breakdown */}
                <div className="flex flex-col gap-4 font-medium text-sm">

                    <div className="flex justify-between items-center text-base-500 relative group cursor-help">

                        {/* Left Side: Label + Icon + Tax Text */}
                        <div className="flex items-center gap-1.5 text-base-700">
                            <span>Total MRP</span>
                            <FiInfo className="text-zinc-400 text-[13px] hover:text-blue-500 transition-colors" />
                            <span className="text-[10px] font-semibold text-zinc-400 hidden sm:inline-block mt-0.5">
                                (incl. of all taxes)
                            </span>
                        </div>

                        {/* Right Side: Price */}
                        <span className="font-semibold text-zinc-800">
                            ₹{mrpTotal.toLocaleString('en-IN')}
                        </span>

                        {/* Hover Dropdown / Tooltip */}
                        <div className="absolute left-0 top-full w-56 sm:w-64 bg-white border border-gray-200 shadow-xl overflow-hidden rounded-md z-20 invisible opacity-0 translate-y-2 transition-all duration-300 group-hover:visible group-hover:delay-500 group-hover:opacity-100 group-hover:translate-y-0">

                            <h3 className="font-semibold px-4 pt-3 pb-2 text-xs uppercase tracking-widest text-gray-800 border-b border-zinc-100 rounded-t-xl">
                                Tax Breakdown
                            </h3>

                            <div className="px-4 py-3 flex flex-col gap-2.5">
                                <div className="flex justify-between text-xs text-base-500 font-medium">
                                    <span>Base Price</span>
                                    <span>₹{(mrpTotal - taxAmount).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                                </div>

                                <div className="flex justify-between text-xs text-base-500 font-medium">
                                    <span>GST ({taxRate}%)</span>
                                    <span>₹{taxAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                                </div>

                                <div className="flex justify-between text-xs font-bold text-zinc-800 pt-2.5 border-t border-dashed border-zinc-200 mt-0.5">
                                    <span>Total MRP</span>
                                    <span>₹{mrpTotal.toLocaleString('en-IN')}</span>
                                </div>
                            </div>

                            <div className="px-4 py-2 bg-emerald-50 border-t border-emerald-100">
                                <p className="text-[10px] font-bold text-emerald-600 text-center uppercase tracking-wider">
                                    Tax is already included
                                </p>
                            </div>
                        </div>

                    </div>

                    {mrpDiscount > 0 && (
                        <div className="flex justify-between text-emerald-500 ">
                            <span>Discount on MRP</span>
                            <span>−₹{mrpDiscount.toLocaleString('en-IN')}</span>
                        </div>
                    )}
                    {discountAmt > 0 && (
                        <div className="flex justify-between text-emerald-500 ">
                            <span>Promo ({promoCode?.toUpperCase()})</span>
                            <span>−₹{discountAmt.toLocaleString('en-IN')}</span>
                        </div>
                    )}
                    <div className="flex justify-between text-base-700">
                        <span>Shipping</span>
                        <span className={` ${shippingFee === 0 ? 'text-emerald-500' : 'text-base-800'}`}>
                            {shippingFee === 0 ? 'Free' : `₹${shippingFee}`}
                        </span>
                    </div>
                    {codFee > 0 && (
                        <div className="flex justify-between text-base-700">
                            <span>COD Handling Fee</span>
                            <span className="text-base-800">₹{codFee}</span>
                        </div>
                    )}
                    {taxAmount > 0 && (
                        <div className="flex justify-between text-base-400 text-xs">
                            <span>Includes Tax ({taxRate}%)</span>
                            <span>₹{taxAmount.toLocaleString('en-IN')}</span>
                        </div>
                    )}

                    <div className="flex justify-between items-end mt-3 pt-4 border-t border-dashed border-base-200">
                        <span className="text-base font-bold text-base-800">Total to pay</span>
                        <span className="text-2xl font-black text-blue-600 tracking-tight">₹{total.toLocaleString('en-IN')}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OrderSummery;