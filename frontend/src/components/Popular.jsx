
import React, { useEffect, useState, useCallback, useRef } from 'react';
import Item from './Item';
import { getPopularInWomen } from '../apis/productApi';
import ProductSkeletonCard from './skeleton/ProductSkeletonCard';


const Popular = () => {
     const [popular, setPopular] = useState([]);
     const [loading, setLoading] = useState(true);
     const [isError, setIsError] = useState(false);

     // Guards against setState calls after the component has unmounted
     // (e.g. user navigates away while the request is still in flight).
     const isMountedRef = useRef(true);
     useEffect(() => {
          isMountedRef.current = true;
          return () => { isMountedRef.current = false; };
     }, []);

     /* ── Fetch, extracted so Retry can call it directly ── */
     const fetchProducts = useCallback(async () => {
          
          setLoading(true);
          setIsError(false);

          try {
               const data = await getPopularInWomen();
               if (isMountedRef.current) setPopular(data);
          } catch (err) {
               console.error(err);
               if (isMountedRef.current) setIsError(true);
          } finally {
               if (isMountedRef.current) setLoading(false);
          }
     }, []);

     useEffect(() => {
          fetchProducts();
     }, [fetchProducts]);

     return (
          <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-16 sm:py-24">

               {/* ── Section header ── */}
               <div className="flex flex-col items-center text-center mb-12">
                    {/* Eyebrow */}
                    <div className="flex items-center gap-3 mb-4">
                         <span className="h-px w-10 bg-rose-400" />
                         <span className="text-xs font-semibold tracking-[0.25em] uppercase text-rose-500">
                              Trending Now
                         </span>
                         <span className="h-px w-10 bg-rose-400" />
                    </div>

                    {/* Main title */}
                    <h2
                         className="text-4xl sm:text-5xl font-black text-zinc-900 leading-tight tracking-tight"
                         style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                         Popular in Women
                    </h2>

                    {/* Subtitle */}
                    <p className="mt-3 text-zinc-400 text-sm sm:text-base max-w-md leading-relaxed">
                         Hand-picked favourites loved by thousands of shoppers this season.
                    </p>
               </div>

               {/* ── Error state ── */}
               {isError && (
                    <div className="flex flex-col items-center justify-center py-24 text-center gap-4" role="alert">
                         <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-400 text-2xl">
                              <i className="fa-solid fa-circle-exclamation" />
                         </div>
                         <p className="text-zinc-500 text-sm">
                              Couldn't load products. Please try again later.
                         </p>
                         <button
                              onClick={fetchProducts}
                              className="px-5 py-2 text-xs font-semibold tracking-widest uppercase border border-zinc-300 rounded-full hover:border-rose-400 hover:text-rose-500 transition-colors duration-200"
                         >
                              Retry
                         </button>
                    </div>
               )}

               {/* ── Grid: Skeletons while loading, Items when done ── */}
               {!isError && (
                    <div
                         className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
                         role="status"
                         aria-live="polite"
                         aria-label={loading ? "Loading popular products" : undefined}
                    >
                         {loading
                              ? Array.from({ length: 4 }).map((_, i) => <ProductSkeletonCard key={i} />)
                              : popular.map((item, i) => (
                                   <div
                                        key={item.id ?? i}
                                        className="opacity-0 animate-[fadeUp_0.5s_ease-out_forwards]"
                                        style={{ animationDelay: `${i * 60}ms` }}
                                   >
                                        <Item
                                             id={item?._id} 
                                             name={item?.name}
                                             image={item?.image}
                                             new_price={item?.new_price}
                                             old_price={item?.old_price}
                                        />
                                   </div>
                              ))}
                    </div>
               )}

               {/* ── Empty state (fetch succeeded, but nothing came back) ── */}
               {!loading && !isError && popular.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-24 text-center gap-2">
                         <p className="text-zinc-400 text-sm">
                              No popular picks to show right now — check back soon.
                         </p>
                    </div>
               )}

               {/* ── View all CTA ── */}
               {!loading && !isError && popular.length > 0 && (
                    <div className="flex justify-center mt-14">
                         <button className="group flex items-center gap-3 px-8 py-3.5 border border-zinc-800 rounded-full text-sm font-semibold tracking-wide text-zinc-800 hover:bg-zinc-900 hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-zinc-800/20 active:scale-95">
                              View All Women's
                              <i className="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform duration-200" />
                         </button>
                    </div>
               )}

          </section>
     );
};

export default Popular;