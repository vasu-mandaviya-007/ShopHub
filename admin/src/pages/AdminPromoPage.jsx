
import React, { useState, useEffect, useMemo } from 'react';

import { listPromoCodes, reactivatePromoCode } from '../apis/adminPromoApi';
import { showToast } from '../components/showToast';

import { CreatePromoModal } from '../features/promo-code/CreatePromoModal';
import { EditPromoModal } from '../features/promo-code/EditPromoModal';
import { DeactivateModal } from '../features/promo-code/DeactivateModal';
import { DeleteModal } from '../features/promo-code/DeleteModal';
import { PromoCard } from '../features/promo-code/PromoCard';
import { isExpired, SORT_OPTIONS, sortPromos } from '../features/promo-code/promoUtils';
import { CheckCircle2, ChevronLeft, ChevronRight, Clock, Loader2, Plus, RotateCcw, Search, Ticket, TrendingUp, TriangleAlert, X } from 'lucide-react';


const PAGE_SIZE = 12;

/* ── copy-to-clipboard hook ── */
const useCopy = () => {
    const [copied, setCopied] = useState('');
    const copy = (text) => {
        navigator.clipboard.writeText(text);
        setCopied(text);
        setTimeout(() => setCopied(''), 1800);
    };
    return { copied, copy };
};

/* ── Mini stat card ── */
const MiniStat = ({ icon: Icon, label, value, color }) => (
    <div className="bg-white dark:bg-base-900 border border-base-200 dark:border-base-800 rounded-lg p-4 flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${color}`}>
            <Icon size={18} strokeWidth={1.75} />
        </div>
        <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-base-400 dark:text-base-500">{label}</p>
            <p className="font-extrabold text-lg text-base-900 dark:text-base-50 leading-none mt-0.5">{value}</p>
        </div>
    </div>
);


/* ════════════════════════════════════════════════════════════
   MAIN PAGE
════════════════════════════════════════════════════════════ */
const AdminPromoPage = () => {

    const [promos, setPromos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');   // fetch failure — distinct from "no codes yet"
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'active' | 'inactive' | 'expired'
    const [sortBy, setSortBy] = useState('newest');
    const [page, setPage] = useState(1);

    const [showCreate, setShowCreate] = useState(false);
    const [editingPromo, setEditingPromo] = useState(null);
    const [deactivating, setDeactivating] = useState(null);
    const [deleting, setDeleting] = useState(null);
    const [reactivatingId, setReactivatingId] = useState(null); // per-card loading, not a modal

    const { copied, copy } = useCopy();

    /* ── Fetch ── */
    useEffect(() => { fetchAll(); }, []);

    const fetchAll = async () => {
        setLoading(true);
        setLoadError('');
        try {
            const data = await listPromoCodes();
            setPromos(Array.isArray(data) ? data : data.promos || []);
        } catch (err) {
            // Previously this only toasted and left `promos` empty — the
            // empty-state screen then claimed "No promo codes yet" even
            // when the real problem was a failed request. Now the two
            // cases are visually distinct, with a retry path for the latter.
            setLoadError('Failed to load promo codes.');
            showToast('Failed to load promo codes.', 'error');
        } finally {
            setLoading(false);
        }
    };

    /* ── Callbacks ── */
    const handleCreated = (promo) => setPromos(prev => [promo, ...prev]);
    const handleUpdated = (updatedPromo) => {
        const id = updatedPromo._id || updatedPromo.id;
        setPromos(prev => prev.map(p => (p._id || p.id) === id ? { ...p, ...updatedPromo } : p));
    };
    const handleDeactivated = (id) => setPromos(prev => prev.map(p => (p._id || p.id) === id ? { ...p, isActive: false } : p));
    const handleDeleted = (id) => setPromos(prev => prev.filter(p => (p._id || p.id) !== id));

    const handleReactivate = async (promo) => {
        const id = promo._id || promo.id;
        setReactivatingId(id);
        try {
            const data = await reactivatePromoCode(id);
            if (data.success) {
                setPromos(prev => prev.map(p => (p._id || p.id) === id ? { ...p, isActive: true } : p));
                showToast('Promo code reactivated.', 'success');
            } else {
                showToast(data.error || 'Failed to reactivate promo code.', 'error');
            }
        } catch (err) {
            showToast(err.response?.data?.error || 'Network error. Please try again.', 'error');
        } finally {
            setReactivatingId(null);
        }
    };

    /* ── Stats (always over the FULL set, not the paginated slice) ── */
    const stats = useMemo(() => ({
        total: promos.length,
        active: promos.filter(p => p.isActive && !isExpired(p.expiresAt)).length,
        expired: promos.filter(p => isExpired(p.expiresAt)).length,
        totalUses: promos.reduce((s, p) => s + (p.usedCount || 0), 0),
    }), [promos]);

    /* ── Filter + search + sort ── */
    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        const result = promos.filter(p => {
            const matchSearch = !q || p.code.toLowerCase().includes(q);
            const matchStatus =
                statusFilter === 'all' ? true :
                    statusFilter === 'active' ? (p.isActive && !isExpired(p.expiresAt)) :
                        statusFilter === 'inactive' ? !p.isActive :
                            statusFilter === 'expired' ? isExpired(p.expiresAt) : true;
            return matchSearch && matchStatus;
        });
        return sortPromos(result, sortBy);
    }, [promos, search, statusFilter, sortBy]);

    /* ── Pagination over the filtered+sorted list ── */
    const totalPages = Math.max(Math.ceil(filtered.length / PAGE_SIZE), 1);
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    // Reset to page 1 whenever the result set changes shape, and clamp down
    // if the current page no longer exists (e.g. deleting the last item on
    // the last page).
    useEffect(() => { setPage(1); }, [search, statusFilter, sortBy]);
    useEffect(() => {
        if (page > totalPages) setPage(totalPages);
    }, [totalPages, page]);

    /* ── Filter pills ── */
    const FILTERS = [
        { val: 'all', label: 'All', count: stats.total },
        { val: 'active', label: 'Active', count: stats.active },
        { val: 'inactive', label: 'Inactive', count: promos.filter(p => !p.isActive).length },
        { val: 'expired', label: 'Expired', count: stats.expired },
    ];

    return (
        <div className="flex flex-col gap-5 w-full max-w-350 mx-auto">

            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-extrabold text-base-900 dark:text-base-50 tracking-tight mb-1">Promo Codes</h1>
                    <p className="text-[13px] font-medium text-base-500 dark:text-base-400">
                        {filtered.length} of {promos.length} codes
                    </p>
                </div>
                <button
                    onClick={() => setShowCreate(true)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-linear-to-br from-sky-400 to-blue-600 text-white font-bold text-[13px] shadow-[0_4px_16px_rgba(56,189,248,0.3)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(56,189,248,0.4)] transition-all duration-200">
                    <Plus size={16} strokeWidth={2.5} /> Create Code
                </button>
            </div>

            {/* Mini stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <MiniStat icon={Ticket} label="Total Codes" value={stats.total} color="bg-sky-50 dark:bg-sky-500/10 text-sky-500" />
                <MiniStat icon={CheckCircle2} label="Active" value={stats.active} color="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500" />
                <MiniStat icon={Clock} label="Expired" value={stats.expired} color="bg-red-50 dark:bg-red-500/10 text-red-500" />
                <MiniStat icon={TrendingUp} label="Total Uses" value={stats.totalUses} color="bg-blue-50 dark:bg-blue-500/10 text-blue-500" />
            </div>

            {/* Search + filter pills + sort */}
            <div className="flex flex-wrap items-center gap-3">
                {/* Search */}
                <div className="relative flex-1 min-w-55 ">
                    <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-400 pointer-events-none" />
                    <input
                        value={search} onChange={e => setSearch(e.target.value)}
                        placeholder="Search promo codes…"
                        className="w-full bg-white dark:bg-base-900 border border-base-200 dark:border-base-800 rounded-lg py-2.5 pl-10 pr-9 text-[13px] text-base-900 dark:text-base-50 placeholder-base-400 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400/20 transition-all"
                    />
                    {search && (
                        <X size={13} onClick={() => setSearch('')}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-base-400 cursor-pointer hover:text-base-600 transition-colors" />
                    )}
                </div>

                {/* Status pills */}
                <div className="flex gap-2 flex-wrap">
                    {FILTERS.map(f => (
                        <button key={f.val} onClick={() => setStatusFilter(f.val)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-bold border transition-all whitespace-nowrap ${statusFilter === f.val
                                ? 'bg-base-900 dark:bg-base-50 text-white dark:text-base-900 border-transparent'
                                : 'bg-white dark:bg-base-900 text-base-500 dark:text-base-400 border-base-200 dark:border-base-800 hover:border-base-300'
                                }`}>
                            {f.label}
                            <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-full ${statusFilter === f.val ? 'bg-white/20 dark:bg-black/10' : 'bg-base-100 dark:bg-base-800'}`}>
                                {f.count}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Sort */}
                <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    className="bg-white dark:bg-base-900 border border-base-200 dark:border-base-800 rounded-lg py-2.5 px-3 text-[12px] font-bold text-base-600 dark:text-base-300 outline-none focus:border-sky-400 transition-all cursor-pointer"
                >
                    {SORT_OPTIONS.map(opt => (
                        <option key={opt.val} value={opt.val}>{opt.label}</option>
                    ))}
                </select>

            </div>

            {/* Loading */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                    <Loader2 className="w-10 h-10 text-sky-500 animate-spin mb-4" />
                    <p className="text-base-500 text-sm font-medium">Loading promo codes…</p>
                </div>

                /* Load failed — distinct from "no codes yet" */
            ) : loadError ? (
                <div className="bg-white dark:bg-base-900 border border-red-100 dark:border-red-500/20 rounded-2xl py-16 flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center">
                        <TriangleAlert size={26} className="text-red-400" strokeWidth={1.5} />
                    </div>
                    <div className="text-center">
                        <p className="font-extrabold text-base-800 dark:text-base-100 mb-1">Couldn't load promo codes</p>
                        <p className="text-[13px] text-base-500 dark:text-base-400">{loadError}</p>
                    </div>
                    <button onClick={fetchAll}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-linear-to-br from-sky-400 to-blue-600 text-white font-bold text-[13px] shadow-md hover:-translate-y-0.5 transition-all">
                        <RotateCcw size={15} /> Try Again
                    </button>
                </div>

                /* Empty state */
            ) : filtered.length === 0 ? (
                <div className="bg-white dark:bg-base-900 border border-dashed border-base-200 dark:border-base-800 rounded-2xl py-20 flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-base-50 dark:bg-base-800 flex items-center justify-center">
                        <Ticket size={28} className="text-base-300 dark:text-base-600" strokeWidth={1.5} />
                    </div>
                    <div className="text-center">
                        <p className="font-extrabold text-base-800 dark:text-base-100 mb-1">
                            {search ? 'No codes match your search' : 'No promo codes yet'}
                        </p>
                        <p className="text-[13px] text-base-500 dark:text-base-400">
                            {search ? 'Try a different search term.' : 'Create your first promo code to get started.'}
                        </p>
                    </div>
                    {!search && (
                        <button onClick={() => setShowCreate(true)}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-linear-to-br from-sky-400 to-blue-600 text-white font-bold text-[13px] shadow-md hover:-translate-y-0.5 transition-all">
                            <Plus size={15} /> Create First Code
                        </button>
                    )}
                </div>

                /* Grid of cards + pagination */
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {paginated.map(promo => (
                            <PromoCard
                                key={promo._id || promo.id}
                                promo={promo}
                                onDeactivate={setDeactivating}
                                onReactivate={handleReactivate}
                                onEdit={setEditingPromo}
                                onDelete={setDeleting}
                                copied={copied}
                                onCopy={copy}
                                isReactivating={reactivatingId === (promo._id || promo.id)}
                            />
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <div className="flex items-center justify-center gap-2 mt-2">
                            <button
                                onClick={() => setPage(p => Math.max(p - 1, 1))}
                                disabled={page === 1}
                                className="w-9 h-9 flex items-center justify-center rounded-lg border border-base-200 dark:border-base-800 text-base-500 dark:text-base-400 hover:border-sky-300 hover:text-sky-600 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-base-200 disabled:hover:text-base-500 transition-all"
                            >
                                <ChevronLeft size={16} />
                            </button>

                            <span className="text-[12px] font-bold text-base-500 dark:text-base-400 px-2">
                                Page {page} of {totalPages}
                            </span>

                            <button
                                onClick={() => setPage(p => Math.min(p + 1, totalPages))}
                                disabled={page === totalPages}
                                className="w-9 h-9 flex items-center justify-center rounded-lg border border-base-200 dark:border-base-800 text-base-500 dark:text-base-400 hover:border-sky-300 hover:text-sky-600 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-base-200 disabled:hover:text-base-500 transition-all"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    )}
                </>
            )}

            {/* Modals */}
            <CreatePromoModal
                open={showCreate}
                onClose={() => setShowCreate(false)}
                onCreated={handleCreated}
            />
            <EditPromoModal
                open={!!editingPromo}
                promo={editingPromo}
                onClose={() => setEditingPromo(null)}
                onUpdated={handleUpdated}
            />
            <DeactivateModal
                open={!!deactivating}
                promo={deactivating}
                onClose={() => setDeactivating(null)}
                onDeactivated={handleDeactivated}
            />
            <DeleteModal
                open={!!deleting}
                promo={deleting}
                onClose={() => setDeleting(null)}
                onDeleted={handleDeleted}
            />
        </div>
    );
};

export default AdminPromoPage;