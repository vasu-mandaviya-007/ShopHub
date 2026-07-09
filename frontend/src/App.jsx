// import { useState } from 'react'
// import './App.css'
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

// import Navbar from './components/Navbar';
// import Shop from './pages/Shop';
// import ShopCategory from './pages/ShopCategory';
// import Product from './pages/Product';
// import Footer from './components/Footer'; 


// import Login from './components/Auth/Login';
// import SignUp from './components/Auth/SignUp';
// import ForgetPass from './components/Auth/ForgetPass';
// import OtpVerification from './components/Auth/OtpVerification';
// import UpdatePass from './components/Auth/UpdatePass';


// import Profile from './pages/Profile';
// import Cart from './pages/Cart';
// import Checkout from './pages/Checkout';
// import OrderSuccess from './pages/OrderSuccess';

// // Import Banners
// import men_banner from './assets/mens_banner.png'
// import women_banner from './assets/women_banner.png'
// import kids_banner from './assets/kids_banner.jpg'
// import AddressBook from './pages/AddressBook';
// import ScrollToTop from './hooks/ScrollToTop.jsx';
// import Profile2 from './pages/Profile2.jsx';



// function App() {  

//     return (
//         <>
//             <Router>

//                 <ScrollToTop />

//                 <Navbar />

//                 <Routes>

//                     <Route path='/' element={<Shop />} />
//                     <Route path='/mens' element={<ShopCategory banner={men_banner} category="mens" />} />
//                     <Route path='/womens' element={<ShopCategory banner={women_banner} category="womens" />} />
//                     <Route path='/kids' element={<ShopCategory banner={kids_banner} category="kids" />} />
//                     <Route path='/product' element={<Product />}>
//                         <Route path=':productId' element={<Product />} />
//                     </Route>
//                     <Route path='/cart' element={<Cart />} />
//                     <Route path='/login' element={<Login />} />
//                     <Route path='/signup' element={<SignUp />} />
//                     <Route path='/forgetPass' element={<ForgetPass />} />

//                     {/* <Route element={<Super />}> */}
//                     <Route path='/verify' element={<OtpVerification />} />
//                     <Route path='/updatepass' element={<UpdatePass />} />
//                     {/* </Route> */}

//                     <Route path='/checkout' element={<Checkout />} />
//                     <Route path='/order-success' element={<OrderSuccess />} />
//                     <Route path="/account" element={<Profile />} />
//                     <Route path="/account2" element={<Profile2 />} />
//                     <Route path="/address" element={<AddressBook />} />

//                 </Routes>
//                 <Footer />
//             </Router>
//         </>
//     )
// }

// export default App




import { useContext } from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

// ── CONTEXT IMPORT ──
// import { ShopContext } from './context/ShopContext';

import Navbar from './components/Navbar';
import Shop from './pages/Shop';
import ShopCategory from './pages/ShopCategory';
import Product from './pages/Product';
import Footer from './components/Footer';

import Login from './components/Auth/Login';
import SignUp from './components/Auth/SignUp';
import ForgetPass from './components/Auth/ForgetPass';
import OtpVerification from './components/Auth/OtpVerification';
import UpdatePass from './components/Auth/UpdatePass';

import Profile from './pages/Profile';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';

// Import Banners
import men_banner from './assets/mens_banner.png';
import women_banner from './assets/women_banner.png';
import kids_banner from './assets/kids_banner.jpg';
import AddressBook from './pages/AddressBook';
import ScrollToTop from './hooks/ScrollToTop.jsx';
import Profile2 from './pages/Profile2.jsx';
import AppLoader from './pages/AppLoader.jsx';
import { ErrorBoundary, NavbarFallback } from './components/ErrorBoundary.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import Checkout2 from './pages/Checkout2.jsx';

function App() {
    // ── GET LOADING STATE FROM CONTEXT ──
    // const { isAppLoading } = useContext(ShopContext);

    // ── GLOBAL LOADER (Jab tak initial data fetch ho raha hai) ──
    // if (isAppLoading) {
    //     return (
    //         <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0a]">
    //             {/* Tailwind Spinner */}
    //             <div className="w-12 h-12 border-4 border-zinc-800 border-t-cyan-500 rounded-full animate-spin mb-4"></div>
    //             <h2 className="text-white text-lg font-semibold tracking-wide">
    //                 Shop<span className="text-blue-400">Ease</span>
    //             </h2>
    //             <p className="text-zinc-500 text-sm mt-1">Initializing application...</p>
    //         </div>
    //     );
    // }


    // if (isAppLoading) return <AppLoader />;

    // ── ACTUAL APP RENDER (Data fetch hone ke baad) ──
    return (

        <>
            <Router>

                <ScrollToTop /> 

                <ErrorBoundary fallback={<NavbarFallback />}> 
                    <Navbar />
                </ErrorBoundary>

                <Routes>
                    <Route path='/' element={<Shop />} />
                    <Route path='/mens' element={<ShopCategory banner={men_banner} category="mens" />} />
                    <Route path='/womens' element={<ShopCategory banner={women_banner} category="womens" />} />
                    <Route path='/kids' element={<ShopCategory banner={kids_banner} category="kids" />} />

                    <Route path='/product' element={<Product />}>
                        <Route path=':productId' element={<Product />} />
                    </Route>

                    <Route path='/cart' element={<Cart />} />

                    <Route element={<ProtectedRoute/>} >
                        <Route path='/login' element={<Login />} />
                        <Route path='/signup' element={<SignUp />} />
                        <Route path='/forgetPass' element={<ForgetPass />} />
                        <Route path='/verify' element={<OtpVerification />} />
                        <Route path='/updatepass' element={<UpdatePass />} />
                    </Route>

                    <Route path='/checkout' element={<Checkout />} />
                    <Route path='/checkout2' element={<Checkout2 />} />
                    <Route path='/order-success' element={<OrderSuccess />} />
                    <Route path="/account" element={<Profile />} />
                    <Route path="/account2" element={<Profile2 />} />
                    <Route path="/address" element={<AddressBook />} />
                </Routes>

                <Footer />
            </Router>
        </>
    )
}

export default App;