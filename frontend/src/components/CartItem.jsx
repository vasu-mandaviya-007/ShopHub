

// import React from 'react';
// import { Link } from 'react-router-dom';

// const CartItem = ({ product, cartItem, removeFromCart, onQtyChange, isUpdating }) => {
//      const lineTotal = product?.new_price * cartItem?.quantity;

//      return (
//           <div className="flex items-center gap-4 py-5 border-b border-zinc-100 group">

//                {/* Image */}
//                <Link to={`/product/${product?.id}`} className="shrink-0">
//                     <div className="w-20 h-24 rounded-xl overflow-hidden bg-[#f5f3f0]">
//                          <img
//                               src={product?.image}
//                               alt={product?.name}
//                               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//                          />
//                     </div>
//                </Link>

//                {/* Name + meta */}
//                <div className="flex-1 min-w-0">
//                     <Link to={`/product/${product?.id}`}>
//                          <p className="text-sm font-semibold text-zinc-800 leading-snug truncate hover:text-rose-500 transition-colors">
//                               {product?.name}
//                          </p>
//                     </Link>
//                     <p className="text-xs text-zinc-400 mt-0.5 capitalize">{product?.category}</p>
//                     {/* Unit price */}
//                     <p className="text-xs text-zinc-500 mt-1">
//                          ₹{product?.new_price?.toLocaleString('en-IN')} × {cartItem?.quantity}
//                     </p>
//                </div>

//                {/* Qty stepper */}
//                <div className="flex items-center border border-zinc-200 rounded-full overflow-hidden shrink-0">
//                     <button
//                          onClick={() => onQtyChange(product?._id, cartItem?.quantity - 1)}
//                          className="px-3 py-2 text-zinc-400 hover:text-zinc-800 hover:bg-zinc-50 transition-colors text-xs"
//                     >
//                          <i className="fa-solid fa-minus" />
//                     </button>
//                     <span className="px-3 py-2 text-sm font-bold text-zinc-800 min-w-8 text-center">
//                          {cartItem?.quantity}
//                     </span>
//                     <button
//                          onClick={() => onQtyChange(product?._id, cartItem?.quantity + 1)}
//                          className="px-3 py-2 text-zinc-400 hover:text-zinc-800 hover:bg-zinc-50 transition-colors text-xs"
//                     >
//                          {isUpdating ? <i className="fa-solid fa-spinner fa-spin" /> : '+'}
//                          {/* <i className="fa-solid fa-plus" /> */}
//                     </button>
//                </div>

//                {/* Line total */}
//                <p className="w-24 text-right text-sm font-bold text-zinc-900 shrink-0">
//                     ₹{lineTotal?.toLocaleString('en-IN')}
//                </p>

//                {/* Remove */}
//                <button
//                     onClick={() => removeFromCart(product?._id)}
//                     className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-zinc-300 hover:text-rose-500 hover:bg-rose-50 transition-all duration-200"
//                     aria-label="Remove item"
//                >
//                     <i className="fa-solid fa-xmark text-sm" />
//                </button>
//           </div>
//      );
// };

// export default CartItem;




// import React from 'react';
// import { Link } from 'react-router-dom';
// import { FaMinus, FaPlus, FaTimes, FaSpinner } from 'react-icons/fa';

// const CartItem = ({ product, cartItem, removeFromCart, onQtyChange, isUpdating }) => {
//      const lineTotal = product?.new_price * cartItem?.quantity;

//      return (
//           // Agar item update ho raha hai, toh puri row ko slightly fade kar do
//           <div className={`flex items-center gap-4 py-5 border-b border-zinc-100 group transition-opacity duration-200 ${isUpdating ? 'opacity-60 pointer-events-none' : ''}`}>

//                {/* Image */}
//                <Link to={`/product/${product?.id}`} className="shrink-0">
//                     <div className="w-20 h-24 rounded-xl overflow-hidden bg-[#f5f3f0]">
//                          <img
//                               src={product?.image}
//                               alt={product?.name}
//                               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//                          />
//                     </div>
//                </Link>

//                {/* Name + meta */}
//                <div className="flex-1 min-w-0">
//                     <Link to={`/product/${product?.id}`}>
//                          <p className="text-sm font-semibold text-zinc-800 leading-snug truncate hover:text-rose-500 transition-colors">
//                               {product?.name}
//                          </p>
//                     </Link>
//                     <p className="text-xs text-zinc-400 mt-0.5 capitalize">{product?.category}</p>
//                     {/* Unit price */}
//                     <p className="text-xs text-zinc-500 mt-1">
//                          ₹{product?.new_price?.toLocaleString('en-IN')} × {cartItem?.quantity}
//                     </p>
//                </div>

//                {/* Qty stepper */}
//                <div className="flex items-center border border-zinc-200 rounded-full overflow-hidden shrink-0">
//                     <button
//                          disabled={isUpdating}
//                          onClick={() => onQtyChange(product?._id, cartItem?.quantity - 1)}
//                          className="px-3 py-2 text-zinc-400 hover:text-zinc-800 hover:bg-zinc-50 transition-colors flex items-center justify-center disabled:opacity-50"
//                     >
//                          <FaMinus className="text-xs" />
//                     </button>

//                     <span className="px-3 py-2 text-sm font-bold text-zinc-800 min-w-8 flex justify-center items-center">
//                          {isUpdating ? <FaSpinner className="animate-spin text-zinc-400" /> : cartItem?.quantity}
//                     </span>

//                     <button
//                          disabled={isUpdating}
//                          onClick={() => onQtyChange(product?._id, cartItem?.quantity + 1)}
//                          className="px-3 py-2 text-zinc-400 hover:text-zinc-800 hover:bg-zinc-50 transition-colors flex items-center justify-center disabled:opacity-50"
//                     >
//                          <FaPlus className="text-xs" />
//                     </button>
//                </div>

//                {/* Line total */}
//                <p className="w-24 text-right text-sm font-bold text-zinc-900 shrink-0">
//                     ₹{lineTotal?.toLocaleString('en-IN')}
//                </p>

//                {/* Remove */}
//                <button
//                     disabled={isUpdating}
//                     onClick={() => removeFromCart(product?._id)}
//                     className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-zinc-300 hover:text-rose-500 hover:bg-rose-50 transition-all duration-200 disabled:opacity-50"
//                     aria-label="Remove item"
//                >
//                     <FaTimes className="text-sm" />
//                </button>
//           </div>
//      );
// };

// export default CartItem;





import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiMinus, FiPlus, FiX } from 'react-icons/fi';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import { FaMinus, FaPlus } from 'react-icons/fa';

const CartItem = ({ product, cartItem, removeFromCart, onQtyChange, isUpdating }) => {

     const quantity = cartItem?.quantity ?? 0;
     const lineTotal = (product?.new_price ?? 0) * quantity;

     // actionLoading (passed in as `isUpdating`) only tells us THIS product
     // has a request in flight — it doesn't say which of the three buttons
     // triggered it. Tracking that locally lets only the clicked button show
     // a spinner while the other two stay visible-but-disabled, instead of
     // the whole row going into an ambiguous "something is loading" state.
     const [pendingAction, setPendingAction] = useState(null); // 'dec' | 'inc' | 'remove' | null

     useEffect(() => {
          if (!isUpdating) setPendingAction(null);
     }, [isUpdating]);

     // const handleDecrement = () => {
     //      if (isUpdating) return;
     //      setPendingAction('dec');
     //      onQtyChange(product?._id, quantity - 1);
     // };

     // const handleIncrement = () => {
     //      if (isUpdating) return;
     //      setPendingAction('inc');
     //      onQtyChange(product?._id, quantity + 1);
     // };
     const handleDecrement = () => {
          if (isUpdating) return;
          setPendingAction('dec');
          onQtyChange(product?._id, "decrement");
     };

     const handleIncrement = () => {
          if (isUpdating) return;
          setPendingAction('inc');
          onQtyChange(product?._id, "increment");
     };

     const handleRemove = () => {
          if (isUpdating) return;
          setPendingAction('remove');
          removeFromCart(product?._id);
     };

     return (
          <div className={`flex items-center gap-4 py-5 border-b border-zinc-100 group transition-opacity ${isUpdating ? 'opacity-70' : ''}`}>

               {/* Image */}
               <Link to={`/product/${product?._id}`} className="shrink-0">
                    <div className="w-20 h-24 rounded-xl overflow-hidden bg-[#f5f3f0]">
                         <img
                              src={product?.image}
                              alt={product?.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              onError={e => { e.target.onerror = null; e.target.src = '/placeholder-product.png'; }}
                         />
                    </div>
               </Link>

               {/* Name + meta */}
               <div className="flex-1 min-w-0">
                    <Link to={`/product/${product?._id}`}>
                         <p className="text-sm font-semibold text-zinc-800 leading-snug truncate hover:text-rose-500 transition-colors">
                              {product?.name}
                         </p>
                    </Link>
                    <p className="text-xs text-zinc-400 mt-0.5 capitalize">{product?.category}</p>
                    {/* Unit price */}
                    <p className="text-xs text-zinc-500 mt-1">
                         ₹{(product?.new_price ?? 0).toLocaleString('en-IN')} × {quantity}
                    </p>
               </div>

               {/* Qty stepper — Flipkart style: bordered box, dividers between
                   segments, blue action icons, bold quantity in the middle */}
               {/* <div
                    className="inline-flex items-center h-8 border border-zinc-300 rounded-md overflow-hidden shrink-0 bg-white"
                    aria-label="Quantity selector"
               >
                    <button
                         onClick={handleDecrement}
                         disabled={isUpdating}
                         aria-label="Decrease quantity"
                         className="w-8 h-8 flex items-center justify-center text-blue-600 border-r border-zinc-300 hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white transition-colors"
                    >
                         {pendingAction === 'dec' && isUpdating
                              ? <AiOutlineLoading3Quarters className="animate-spin text-xs" />
                              : <FiMinus className="text-xs" strokeWidth={3} />}
                    </button>

                    <span className="w-8 h-8 flex items-center justify-center text-sm font-bold text-zinc-900 select-none tabular-nums">
                         {quantity}
                    </span>

                    <button
                         onClick={handleIncrement}
                         disabled={isUpdating}
                         aria-label="Increase quantity"
                         className="w-8 h-8 flex items-center justify-center text-blue-600 border-l border-zinc-300 hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white transition-colors"
                    >
                         {pendingAction === 'inc' && isUpdating
                              ? <AiOutlineLoading3Quarters className="animate-spin text-xs" />
                              : <FiPlus className="text-xs" strokeWidth={3} />}
                    </button>
               </div> */}

               <div className='flex items-center'>

                    <button onClick={handleDecrement} disabled={isUpdating} className='border border-gray-300 disabled:bg-gray-50 cursor-pointer rounded-full p-2 text-black/70'>
                         <FaMinus className='md:text-[10px] text-[7px]' />
                    </button>

                    <p className='lg:w-12 w-8  border border-gray-300 lg:text-sm text-xs rounded-xs py-1 outline-none text-center mx-2'>{quantity}</p>

                    <button onClick={handleIncrement} disabled={isUpdating} className='border border-gray-300 disabled:bg-gray-50 cursor-pointer rounded-full p-2 text-black/70'>
                         <FaPlus className='md:text-[10px] text-[7px]' />
                    </button>

               </div>

               {/* Line total */}
               <p className="w-24 text-right text-sm font-bold text-zinc-900 shrink-0">
                    ₹{lineTotal.toLocaleString('en-IN')}
               </p>

               {/* Remove */}
               <button
                    onClick={handleRemove}
                    disabled={isUpdating}
                    className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-zinc-300 hover:text-rose-500 hover:bg-rose-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-all duration-200"
                    aria-label="Remove item"
               >
                    {pendingAction === 'remove' && isUpdating
                         ? <AiOutlineLoading3Quarters className="animate-spin text-sm" />
                         : <FiX className="text-sm" strokeWidth={2.5} />}
               </button>
          </div>
     );
};

export default CartItem;