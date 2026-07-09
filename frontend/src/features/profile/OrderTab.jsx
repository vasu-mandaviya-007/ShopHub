// import React, { useEffect, useState } from 'react'
// import { getMyorders } from '../../apis/orderApi';
// import OrderModal from './OrderModal';
// import { StatusBadge } from '../../pages/Profile';


// const fmt = (n) => Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
// const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
// const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };

// const OrderTab = ({ show }) => {
//     const [orders, setOrders] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');
//     const [selected, setSelected] = useState(null);
//     const [filter, setFilter] = useState('all');

//     useEffect(() => {
//         const fetchOrders = async () => {
//             try {
//                 const data = await getMyorders();
//                 if (data.success) { setOrders(data.orders); }
//                 else { setError(data.error || 'Failed to load orders.'); }
//             } catch (err) { setError(err.response?.data?.error || 'Network error.'); }
//             finally { setLoading(false); }
//         };
//         fetchOrders();
//     }, []);

//     const STATUS_FILTERS = ['all', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
//     const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter);

//     if (loading) return (
//         <div className="flex flex-col gap-4 animate-in fade-in duration-300">
//             {[1, 2, 3].map(i => <div key={i} className="h-32 rounded-3xl bg-zinc-100 animate-pulse" />)}
//         </div>
//     );

//     if (error) return (
//         <div className="p-6 rounded-3xl bg-rose-50 border border-rose-100 text-rose-700 font-bold flex items-center gap-3">
//             <i className="fa-solid fa-triangle-exclamation text-xl" /> {error}
//         </div>
//     );

//     return (
//         <div className={`flex min-h-155 fade-up flex-col rounded-xl shadow-[0_0_3px_rgba(0,0,0,0.1)] py-6 px-8 gap-4`}>

//             <div className="border-b border-zinc-200 pb-8 mb-4 flex flex-col md:flex-row items-center justify-between gap-6">
//                 <div className="text-center md:text-left">
//                     <h1 className="text-3xl font-bold text-zinc-900" >
//                         Billing & Orders
//                     </h1>
//                     <p className="text-sm text-zinc-500 mt-1 font-medium">Welcome back to ShopEase!</p>
//                 </div>

//             </div>

//             {selected && <OrderModal order={selected} onClose={() => setSelected(null)} />}

//             {/* Orders Filter Toolbar */}
//             <div className="flex items-center justify-end gap-2.5 mb-3 overflow-x-auto scrollbar-hide pb-2">
//                 <i className="fa-solid fa-filter text-zinc-300 mr-1.5" />
//                 {STATUS_FILTERS.map(f => (
//                     <button key={f} onClick={() => setFilter(f)}
//                         className={`px-5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all whitespace-nowrap border ${filter === f ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-white text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 hover:border-zinc-300'}`}>
//                         {f}
//                     </button>
//                 ))}
//             </div>

//             {/* List */}
//             {orders.length === 0 ? (
//                 <div className="text-center py-20 bg-zinc-50 rounded-2xl border border-dashed border-zinc-200">
//                     <p className="text-zinc-500 font-medium">You have no orders yet.</p>
//                 </div>
//             ) : filteredOrders.length === 0 ? (
//                 <div className="text-center py-16 text-zinc-500 font-bold uppercase tracking-widest bg-zinc-50 rounded-2xl border border-zinc-100 border-dashed">
//                     No {filter} orders found.
//                 </div>
//             ) : (
//                 <div className="flex flex-col gap-4">
//                     {filteredOrders.map((order, i) => {
//                         const firstItem = order.items[0];
//                         const othersCount = order.items.length - 1;
//                         return (
//                             <button key={order._id || i} onClick={() => setSelected(order)}
//                                 className="w-full text-left grid grid-cols-1 md:grid-cols-5 items-center gap-4 bg-zinc-50 p-5 rounded-2xl border border-zinc-100 hover:bg-white hover:shadow-lg hover:-translate-y-1 hover:border-zinc-200 transition-all duration-300 group">
//                                 <div className="md:col-span-2 flex items-center gap-4">
//                                     <img src={firstItem?.image} alt={firstItem?.name} className="w-16 h-16 rounded-xl object-cover shrink-0 bg-white" />
//                                     <div className="min-w-0 pr-3">
//                                         <p className="text-sm font-bold text-zinc-950 truncate group-hover:text-sky-600 transition-colors">
//                                             {firstItem?.name}{othersCount > 0 ? ` +${othersCount} more` : ''}
//                                         </p>
//                                         <p className="text-xs text-zinc-400 font-mono mt-1 tracking-wider">{order.orderId}</p>
//                                     </div>
//                                 </div>
//                                 <div className="text-sm text-zinc-600 font-medium md:col-span-1">
//                                     {fmtDate(order.placedAt)}
//                                 </div>
//                                 <div>
//                                     <StatusBadge status={order.status} />
//                                 </div>
//                                 <div className="flex items-center justify-between md:justify-end gap-3 pt-3 md:pt-0 border-t md:border-none border-zinc-100 mt-3 md:mt-0">
//                                     <p className="text-xl font-extrabold text-zinc-950 tracking-tight">₹{fmt(order.pricing.total)}</p>
//                                     <i className="fa-solid fa-chevron-right text-zinc-300 text-xs group-hover:translate-x-1 transition-transform" />
//                                 </div>
//                             </button>
//                         );
//                     })}
//                 </div>
//             )}
//         </div>
//     );
// };

// export default OrderTab



import React, { useEffect, useState } from 'react';
import { getMyorders } from '../../apis/orderApi';
import OrderModal from './OrderModal'; // Ye file already theek hai
import { StatusBadge } from '../../pages/Profile';


const OrderTab = ({ fmt, fmtDate }) => { 

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selected, setSelected] = useState(null);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await getMyorders();
                if (data.success) {
                    setOrders(data.orders);
                } else {
                    setError(data.error || 'Failed to load orders.');
                }
            } catch (err) {
                setError(err.response?.data?.error || 'Network error while fetching orders.');
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const STATUS_FILTERS = ['all', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter);

    if (loading) return (
        <div className="flex flex-col gap-4 animate-in fade-in duration-300 p-2">
            {[1, 2, 3].map(i => <div key={i} className="h-32 rounded-2xl bg-zinc-100 animate-pulse border border-zinc-200" />)} 
        </div>
    );

    if (error) return (
        <div className="p-6 rounded-2xl bg-rose-50 border border-rose-100 text-rose-700 font-bold flex items-center gap-3 shadow-sm">
            <i className="fa-solid fa-triangle-exclamation text-xl" /> {error}
        </div>
    );

    return (
        <div className="flex flex-col rounded-2xl border border-zinc-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] py-8 px-8 h-full gap-6 bg-white animate-in fade-in ">

            <div className="border-b border-zinc-100 pb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black text-zinc-900 tracking-tight">Order History</h1>
                    <p className="text-sm text-zinc-500 mt-1 font-medium">Track, view, and manage your recent purchases.</p>
                </div>
            </div>

            {selected && <OrderModal order={selected} onClose={() => setSelected(null)} fmt={fmt} fmtDate={fmtDate} />}

            {/* Orders Filter Toolbar */}
            <div className="flex items-center justify-start gap-2.5 mb-2 overflow-x-auto scrollbar-hide pb-2">
                <i className="fa-solid fa-filter text-zinc-400 mr-1" />
                {STATUS_FILTERS.map(f => (
                    <button key={f} onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all whitespace-nowrap border 
                        ${filter === f ? 'bg-zinc-950 text-white border-zinc-950 shadow-md' : 'bg-white text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 hover:border-zinc-300'}`}>
                        {f === 'all' ? 'All Orders' : f}
                    </button>
                ))}
            </div>

            {/* List */}
            {orders.length === 0 ? (
                <div className="text-center py-20 bg-zinc-50 rounded-2xl border border-dashed border-zinc-200 flex flex-col items-center gap-3">
                    <i className="fa-solid fa-box-open text-4xl text-zinc-300" />
                    <p className="text-zinc-500 font-medium">You haven't placed any orders yet.</p>
                </div>
            ) : filteredOrders.length === 0 ? (
                <div className="text-center py-16 text-zinc-500 font-bold uppercase tracking-widest bg-zinc-50 rounded-2xl border border-zinc-200 border-dashed">
                    No {filter} orders found.
                </div>
            ) : (
                <div className="flex flex-col gap-4">
                    {filteredOrders.map((order, i) => {
                        const firstItem = order.items[0];
                        const othersCount = order.items.length - 1;
                        return (
                            <button key={order._id || i} onClick={() => setSelected(order)}
                                className="w-full text-left grid grid-cols-1 md:grid-cols-5 items-center gap-4 bg-white p-5 rounded-2xl border border-zinc-100 hover:shadow-lg hover:-translate-y-1 hover:border-zinc-300 transition-all duration-300 group">
                                <div className="md:col-span-2 flex items-center gap-4">
                                    <img src={firstItem?.image} alt={firstItem?.name} className="w-16 h-16 rounded-xl object-cover shrink-0 border border-zinc-100" />
                                    <div className="min-w-0 pr-3">
                                        <p className="text-sm font-bold text-zinc-950 truncate group-hover:text-blue-600 transition-colors">
                                            {firstItem?.name}{othersCount > 0 ? ` +${othersCount} more` : ''}
                                        </p>
                                        <p className="text-xs text-zinc-400 font-mono mt-1 tracking-wider">{order.orderId}</p>
                                    </div>
                                </div>
                                <div className="text-sm text-zinc-600 font-medium md:col-span-1">
                                    {fmtDate(order.createdAt)}
                                </div>
                                <div>
                                    <StatusBadge status={order.status} />
                                </div>
                                <div className="flex items-center justify-between md:justify-end gap-3 pt-3 md:pt-0 border-t md:border-none border-zinc-100 mt-3 md:mt-0">
                                    <p className="text-xl font-extrabold text-zinc-950 tracking-tight">₹{fmt(order.pricing.total)}</p>
                                    <i className="fa-solid fa-chevron-right text-zinc-300 text-sm group-hover:translate-x-1 transition-transform" />
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default OrderTab;