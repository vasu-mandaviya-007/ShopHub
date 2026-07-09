import React from 'react';
import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuthContext } from './context/AuthContext';

// Auth & Protected Route
import AdminAuth from './pages/AdminAuth';
import ProtectedRoute from './routes/ProtectedRoute';
import PublicRoute from './routes/PublicRoute'; 

// Layout & Pages
import AdminLayout from './pages/AdminLayout';
import Dashboard from './pages/Dashboard';
import ProductsList from './pages/ProductList';
import OrdersList from './pages/OrdersList';
import CustomersList from './pages/CustomersList';
import AdminSettings from './pages/AdminSettings';
import AdminPromoPage from './pages/AdminPromoPage';

const App = () => {

     const { loading } = useAuthContext();

     if (loading) {
          return (
               <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-base-950 transition-colors duration-300">
                    <div className="relative flex flex-col items-center justify-center gap-4">
                         <Loader2 className="animate-spin text-accent-500" size={38} strokeWidth={2.5} />
                         <div className="flex flex-col items-center">
                              <p className="text-slate-800 dark:text-slate-100 text-[15px] font-extrabold tracking-tight">
                                   Shopix Admin
                              </p>
                              <p className="text-slate-500 dark:text-slate-400 text-[11px] font-bold uppercase tracking-[0.2em] mt-1 animate-pulse">
                                   Securing Session...
                              </p>
                         </div>
                    </div>
               </div>
          );  
     }

     return (
          <Routes>
               <Route element={<PublicRoute />}>
                    <Route path="/admin/login" element={<AdminAuth />} />
               </Route>

               <Route path="/admin" element={<ProtectedRoute />}>

                    <Route element={<AdminLayout />}>
                         <Route index element={<Navigate to="dashboard" replace />} />

                         <Route path="dashboard" element={<Dashboard />} />

                         <Route path="orders" element={<OrdersList />} />

                         <Route path="products" element={<ProductsList />} />

                         <Route path="customers" element={<CustomersList />} />

                         <Route path="promo-codes" element={<AdminPromoPage />} />

                         <Route path="settings" element={<AdminSettings />} />
                    </Route>

               </Route>

               <Route path="*" element={<Navigate to="/admin/login" replace />} />

          </Routes>
     );
}

export default App;


