

import React, { useContext, useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

import { FaShoppingBag, FaUserCircle } from "react-icons/fa";
import { MdLocationPin } from "react-icons/md";
import { TbLogout } from "react-icons/tb";
import { ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

import logo from '../assets/logo2.png';

const NAV_LINKS = [
     { label: 'Shop', path: '/', key: 'shop' },
     { label: 'Men', path: '/mens', key: 'mens' },
     { label: 'Women', path: '/womens', key: 'womens' },
     { label: 'Kids', path: '/kids', key: 'kids' },
];


const DROPDOWN_ITEMS = [
     { Icon: FaUserCircle, label: 'My Profile', to: '/account?tab=profile' },
     { Icon: FaShoppingBag, label: 'My Orders', to: '/account?tab=orders' },
     { Icon: MdLocationPin, label: 'Saved Addresses', to: '/account?tab=address' },
];

const Navbar = () => {
     const location = useLocation();
     const navigate = useNavigate();

     const { user, isUserLoading } = useAuth();
     const { getTotalCartItems } = useCart();

     const [mobileOpen, setMobileOpen] = useState(false);
     const [scrolled, setScrolled] = useState(false);
     const [dropOpen, setDropOpen] = useState(false);
     const dropRef = useRef(null);
     const isLoggedIn = user !== null;

     /* Safe cart count — a malformed cart shape should degrade to 0,
        never throw and take the header down with it. */
     let cartCount = 0;
     try {
          cartCount = getTotalCartItems() || 0;
     } catch (err) {
          console.error('Navbar: getTotalCartItems failed:', err);
          cartCount = 0;
     }

     /* avatar initials from context user */
     const initials = user?.name
          ? user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
          : '?';

     /* Close mobile menu on route change */
     useEffect(() => { setMobileOpen(false); setDropOpen(false); }, [location.pathname]);

     /* Scroll shrink */
     useEffect(() => {
          const fn = () => setScrolled(window.scrollY > 20);
          window.addEventListener('scroll', fn);
          return () => window.removeEventListener('scroll', fn); 
     }, []);

     /* Close dropdown on outside click */
     useEffect(() => {
          const fn = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false); };
          document.addEventListener('mousedown', fn);
          return () => document.removeEventListener('mousedown', fn);
     }, []);

     const logout = () => {
          setDropOpen(false);
          Swal.fire({
               title: 'Logging out?',
               text: 'You will need to sign in again.',
               icon: 'warning',
               showCancelButton: true,
               confirmButtonText: 'Logout',
               confirmButtonColor: '#ef4444',
               background: '#0f0f0f',
               color: '#fff',
          }).then(({ isConfirmed }) => {
               if (isConfirmed) { localStorage.removeItem('auth-token'); window.location.replace('/'); }
          });
     };

     return (
          <>
               <header className={`sticky top-0 z-50 transition-all duration-300
                    ${scrolled
                         ? 'bg-[#0a0a0a]/95 backdrop-blur-md shadow-[0_2px_30px_rgba(0,0,0,0.5)] py-2'
                         : 'bg-[#0a0a0a] py-4'
                    }
               `}>

                    <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

                         <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2 shrink-0">
                              <img src={logo} alt="Logo" className="h-7 sm:h-8 md:h-10 object-contain "
                                   onError={e => { e.target.style.display = 'none'; }} />
                         </Link>

                         {/* ── Desktop nav links ── */}
                         <ul className="hidden md:flex items-center gap-1">
                              {NAV_LINKS.map(({ label, path, key }) => {
                                   const isActive = location.pathname === path;
                                   return (
                                        <li key={key}>
                                             <Link to={path}
                                                  className={`relative px-4 py-2 text-sm font-medium tracking-wide rounded-lg transition-all duration-200 group
                                                       ${isActive ? 'text-white' : 'text-zinc-400 hover:text-white'}`
                                                  }
                                             >
                                                  {isActive && <span className="absolute inset-0 bg-white/10 rounded-lg" />}
                                                  <span className="absolute inset-0 bg-white/0 group-hover:bg-white/5 rounded-lg transition-colors" />
                                                  <span className="relative">{label}</span>
                                                  {isActive && <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-rose-400 rounded-full" />}
                                             </Link>
                                        </li>
                                   );
                              })}
                         </ul>

                         {/* ── Right side ── */}
                         <div className="flex items-center gap-2.5">

                              {/* Cart */}
                              {isUserLoading ? (
                                   <div className="rounded-full w-8 h-8 bg-white/20 sm:w-10 sm:h-10 mui-skeleton" aria-hidden="true" />
                              ) : (
                                   <Link to="/cart"
                                        className="relative flex items-center justify-center w-10 h-10 rounded-full border border-zinc-700 text-zinc-300 hover:border-rose-500 hover:text-white transition-all duration-200 group">
                                        <FaShoppingBag className='text-lg group-hover:scale-110 transition-transform duration-200' />
                                        {cartCount > 0 && (
                                             <span className="absolute -top-1.5 -right-1.5 min-w-4.5 h-4.5 px-1 text-[10px] font-bold text-white bg-rose-500 rounded-full flex items-center justify-center shadow-md shadow-rose-500/40">
                                                  {cartCount > 99 ? '99+' : cartCount}
                                             </span>
                                        )}
                                   </Link>
                              )}

                              {/* Auth — desktop */}
                              {isUserLoading ? (
                                   <div className="rounded-full w-20 h-8 bg-white/20 sm:w-24 sm:h-10 mui-skeleton" aria-hidden="true" />
                              ) : isLoggedIn ? (
                                   <div ref={dropRef} className='flex items-center gap-3 relative'>

                                        <div style={{ display: dropOpen ? "flex" : "none" }} onClick={() => setDropOpen(false)} className='fixed w-full h-full z-2 left-0 top-0'></div>

                                        <button onClick={() => setDropOpen(!dropOpen)} className='relative group overflow-hidden z-5 focus:outline-none focus:ring-4 focus:ring-[#cbe0ff]/30 transition rounded-full'>
                                             <div className="w-9.5 h-9.5 rounded-xl bg-linear-to-br from-cyan-500 to-blue-400 flex items-center justify-center text-white text-sm font-black shrink-0">
                                                  {initials}
                                             </div>
                                             <span className='absolute border -skew-x-30 -translate-x-10 group-hover:translate-x-10 duration-600 w-4 h-12 z-10 bg-gray-200/40 -top-2 left-2'></span>
                                        </button>

                                        <div className={` ${dropOpen ? "opacity-100 translate-y-0 z-10 pointer-events-auto" : "opacity-0 translate-y-5 -z-10 pointer-events-none"} duration-300 absolute bg-white text-black w-94 overflow-hidden rounded-xl right-0 top-[120%] border border-gray-300 shadow-2xl `}>

                                             <div className='flex items-center gap-4 py-3.5 px-4 border-b border-b-gray-200 bg-linear-to-br from-gray-50 to-gray-100'>
                                                  <div className="w-10 h-10 rounded-xl bg-linear-to-br from-cyan-500 to-blue-400 flex items-center justify-center text-white text-sm font-black shrink-0">
                                                       {initials}
                                                  </div>
                                                  <div>
                                                       <p className='text-base font-bold'>{user.name ?? "-"}</p>
                                                       <p className='text-xs'>{user?.email ?? ""}</p>
                                                  </div>
                                             </div>

                                             <div className='flex flex-col items-center text-[13px] text-neutral-600'>
                                                  {DROPDOWN_ITEMS.map(({ Icon, label, to }) => (
                                                       <button
                                                            key={to}
                                                            onClick={() => { navigate(to); setDropOpen(false); }}
                                                            className="flex items-center hover:bg-gray-100 w-full gap-6 px-7 py-4 border-b border-gray-200"
                                                       >
                                                            <Icon className="text-gray-700 text-lg" />
                                                            {label}
                                                       </button>
                                                  ))}

                                                  <button
                                                       onClick={logout}
                                                       className="flex items-center hover:bg-gray-100 w-full gap-6 px-7 py-4 border-b border-gray-200"
                                                  >
                                                       <TbLogout className='text-gray-700 text-base' />
                                                       Logout
                                                  </button>
                                             </div>
                                        </div>
                                   </div>
                              ) : (
                                   <Link to="/login" className="hidden sm:block">
                                        <button className="flex items-center gap-2 px-5 py-2 text-sm font-medium text-white bg-linear-to-r from-sky-500 to-blue-400 rounded-full hover:shadow-lg hover:shadow-rose-500/30 hover:scale-105 transition-all duration-200 active:scale-95">
                                             <i className="fa-solid fa-user text-xs" />
                                             Login
                                        </button>
                                   </Link>
                              )}

                              {/* Mobile hamburger */}
                              <button onClick={() => setMobileOpen(p => !p)} aria-label="Toggle menu"
                                   className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-full border border-zinc-700 gap-1.25 hover:border-zinc-500 transition-colors">
                                   <span className={`block w-4 h-[1.5px] bg-zinc-300 transition-all duration-300 origin-center ${mobileOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
                                   <span className={`block w-4 h-[1.5px] bg-zinc-300 transition-all duration-300 ${mobileOpen ? 'opacity-0 scale-x-0' : ''}`} />
                                   <span className={`block w-4 h-[1.5px] bg-zinc-300 transition-all duration-300 origin-center ${mobileOpen ? '-rotate-45 translate-y-[-6.5px]' : ''}`} />
                              </button>
                         </div>
                    </nav>

                    {/* ── Mobile drawer ── */}
                    <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileOpen ? 'max-h-130 opacity-100' : 'max-h-0 opacity-0'}`}>
                         <div className="px-4 pb-5 pt-2 border-t border-zinc-800">

                              {/* Logged-in user mini card */}
                              {isLoggedIn && user && (
                                   <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/8 mb-3">
                                        <div className="w-9 h-9 rounded-full bg-linear-to-br from-rose-500 to-orange-400 flex items-center justify-center text-white text-xs font-black shrink-0">
                                             {initials}
                                        </div>
                                        <div className="min-w-0">
                                             <p className="text-white text-sm font-semibold truncate">{user.name}</p>
                                             <p className="text-zinc-500 text-[11px] truncate">{user.email}</p>
                                        </div>
                                   </div>
                              )}

                              {/* Nav links */}
                              <ul className="space-y-1 mb-3">
                                   {NAV_LINKS.map(({ label, path, key }) => {
                                        const isActive = location.pathname === path;
                                        return (
                                             <li key={key}>
                                                  <Link to={path}
                                                       className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all
                        ${isActive ? 'bg-white/10 text-white' : 'text-zinc-400 hover:bg-white/5 hover:text-white'}`}>
                                                       <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${isActive ? 'bg-rose-400' : 'bg-transparent'}`} />
                                                       {label}
                                                  </Link>
                                             </li>
                                        );
                                   })}
                              </ul>

                              {/* Account actions */}
                              <div className="pt-3 border-t border-zinc-800 flex flex-col gap-1">
                                   {isLoggedIn ? (
                                        <>
                                             {DROPDOWN_ITEMS.slice(0, 2).map(({ Icon, label, to }) => (
                                                  <Link key={to} to={to}
                                                       className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-zinc-400 hover:bg-white/5 hover:text-white transition-all">
                                                       <Icon className="text-zinc-500 text-sm w-4 text-center shrink-0" />
                                                       {label}
                                                  </Link>
                                             ))}
                                             <button onClick={logout}
                                                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-rose-400 border border-rose-500/30 rounded-xl hover:bg-rose-500/10 transition-all mt-1">
                                                  <i className="fa-solid fa-right-from-bracket text-xs w-4 text-center" />
                                                  Logout
                                             </button>
                                        </>
                                   ) : (
                                        <Link to="/login">
                                             <button className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-linear-to-r from-rose-500 to-orange-400 rounded-xl hover:opacity-90 transition-all">
                                                  <i className="fa-solid fa-user text-xs" />
                                                  Login to your account
                                             </button>
                                        </Link>
                                   )}
                              </div>
                         </div>
                    </div>
               </header>

               <style>{`
        @keyframes dropFade {
          from { opacity: 0; transform: translateY(-6px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0)    scale(1);    }
        }
      `}</style>
          </>
     );
};

export default Navbar;
