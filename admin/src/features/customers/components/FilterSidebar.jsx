
import React, { useState, useEffect, useRef } from 'react';
import { SlidersHorizontal, X, Check, UserCheck, CalendarDays, RotateCcw, Calendar } from 'lucide-react';

const STATUS_FILTERS = [
    { val: 'Active', dot: 'bg-emerald-500', desc: 'Currently active customers' },
    { val: 'Inactive', dot: 'bg-slate-400', desc: 'No recent activity' },
    { val: 'Blocked', dot: 'bg-rose-500', desc: 'Restricted from the store' },
];

const JOINED_PRESETS = [
    { label: 'Last 7 days', val: '7d' },
    { label: 'Last 30 days', val: '30d' },
    { label: 'Last 3 months', val: '3m' },
    { label: 'This Year', val: 'year' },
];

const FilterSection = ({ title, icon: Icon, count, children, isOpen, onToggle }) => (

    <div className={`rounded-xl shadow-2xs border ${isOpen ? "border-base-200 dark:border-base-800 " : " border-base-100 dark:border-base-800"} overflow-hidden bg-white dark:bg-base-900/40 `}>

        <button onClick={onToggle}
            className={`w-full flex items-center justify-between border-b px-4 py-3.5 transition-colors duration-200
                ${isOpen ? ' border-b-base-200 dark:border-b-base-800 bg-accent-50/60 dark:bg-accent-500/6' : 'border-b-transparent hover:bg-base-50 dark:hover:bg-base-800/40'}`}
        >
            <div className="flex items-center gap-2.5">
                <span className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200
                    ${isOpen ? 'bg-accent-500 text-white' : 'bg-base-100 dark:bg-base-800 text-base-400'}`}>
                    <Icon size={13} />
                </span>
                <span className={`text-[13px] font-bold transition-colors ${isOpen ? 'text-accent-700 dark:text-accent-400' : 'text-base-700 dark:text-base-300'}`}>
                    {title}
                </span>
                {count > 0 && (
                    <span className="w-4.5 h-4.5 rounded-full bg-accent-500 text-white text-[9px] font-extrabold flex items-center justify-center">
                        {count}
                    </span>
                )}
            </div>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none"
                className={`text-base-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </button>

        <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-72' : 'max-h-0'} `}>
            <div className="px-4 pb-4 pt-4">{children}</div>
        </div>

    </div>

);

const StatusRow = ({ checked, onChange, label, dot, desc }) => (

    <button onClick={onChange}
        className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl border transition-all duration-200 text-left
            ${checked
                ? 'bg-accent-50 dark:bg-accent-500/8 border-accent-200 dark:border-accent-500/25'
                : 'bg-white dark:bg-base-900 border-base-100 dark:border-base-800 hover:border-base-200 dark:hover:border-base-700'}`}>
        <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dot}`} />
        <div className="flex-1 min-w-0">
            <p className={`text-[13px] font-bold ${checked ? 'text-accent-700 dark:text-accent-400' : 'text-base-700 dark:text-base-300'}`}>{label}</p>
            <p className="text-[10px] text-base-400 mt-0.5">{desc}</p>
        </div>
        {checked && (
            <span className="w-5 h-5 rounded-full bg-accent-500 flex items-center justify-center shrink-0">
                <Check size={11} className="text-white" strokeWidth={3} />
            </span>
        )}
    </button>
    
);

/* ─── Joined date preset pill ─── */
const DatePill = ({ active, label, onClick }) => (
    <button onClick={onClick}
        className={`px-3 py-2 rounded-xl text-[12px] font-bold transition-all text-left
            ${active
                ? 'bg-accent-500 text-white shadow-sm'
                : 'bg-base-50 dark:bg-base-800 text-base-500 dark:text-base-400 hover:bg-base-100 dark:hover:bg-base-700'}`}>
        {label}
    </button>
);

/* ═══════════════════════════════════════════════════
   MAIN SIDEBAR
═══════════════════════════════════════════════════ */
const FilterSidebar = ({
    show, onClose,
    status, setStatus,
    joinedFilter, setJoinedFilter,
    customFrom, setCustomFrom,
    customTo, setCustomTo,
    clearFilters, activeCount,
}) => {
    const [open, setOpen] = useState(['status', 'joined']);
    const toggle = (s) => setOpen(p => p.includes(s) ? p.filter(x => x !== s) : [...p, s]);

    // Lock body scroll while open
    useEffect(() => {
        document.body.style.overflow = show ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [show]);

    const statusCount = status !== 'All' ? 1 : 0;
    const joinedCount = joinedFilter !== 'all' ? 1 : 0;

    const isCustomActive = joinedFilter === 'custom';

    const handlePresetClick = (val) => {
        setJoinedFilter(val);
        setCustomFrom?.('');
        setCustomTo?.('');
    };

    const handleCustomChange = (which, value) => {
        setJoinedFilter('custom');
        if (which === 'from') setCustomFrom?.(value);
        else setCustomTo?.(value);
    };

    const todayStr = new Date().toISOString().split('T')[0];

    return (
        <>
            {/* Backdrop */}
            <div onClick={onClose}
                className={`fixed inset-0 bg-base-950/50 backdrop-blur-[3px] z-40 transition-opacity duration-300 ${show ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} />

            {/* Panel */}
            <div className={`fixed top-0 right-0 w-full sm:w-96 h-full bg-base-50 dark:bg-base-950 shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-out
                ${show ? 'translate-x-0' : 'translate-x-full'}`}>

                {/* Header — gradient hero */}
                <div className="relative shrink-0 bg-accent-gradient px-5 pt-5 pb-6 overflow-hidden">
                    <div className="absolute inset-0 opacity-[0.07]"
                        style={{ backgroundImage: 'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize: '18px 18px' }} />
                    <div className="relative flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <span className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                                <SlidersHorizontal size={16} className="text-white" />
                            </span>
                            <div>
                                <p className="text-white font-extrabold text-[15px] leading-none">Filters</p>
                                <p className="text-white/70 text-[11px] mt-1">
                                    {activeCount > 0 ? `${activeCount} active filter${activeCount > 1 ? 's' : ''}` : 'Refine customer list'}
                                </p>
                            </div>
                        </div>
                        <button onClick={onClose}
                            className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-sm">
                            <X size={16} className="text-white" />
                        </button>
                    </div>
                </div>

                {/* Scrollable body */}
                <div className="flex-1 overflow-y-scroll px-4 py-4 space-y-3">

                    {/* Active filter chips */}
                    {activeCount > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                            {status !== 'All' && (
                                <span className="flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-full bg-accent-100 dark:bg-accent-500/15 text-accent-700 dark:text-accent-400 text-[11px] font-bold">
                                    {status}
                                    <button onClick={() => setStatus('All')} className="w-3.5 h-3.5 rounded-full bg-accent-200 dark:bg-accent-500/25 flex items-center justify-center hover:bg-accent-300">
                                        <X size={8} />
                                    </button>
                                </span>
                            )}
                            {joinedFilter !== 'all' && (
                                <span className="flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-full bg-accent-100 dark:bg-accent-500/15 text-accent-700 dark:text-accent-400 text-[11px] font-bold">
                                    {isCustomActive
                                        ? `${customFrom || '…'} → ${customTo || '…'}`
                                        : JOINED_PRESETS.find(p => p.val === joinedFilter)?.label}
                                    <button onClick={() => handlePresetClick('all')} className="w-3.5 h-3.5 rounded-full bg-accent-200 dark:bg-accent-500/25 flex items-center justify-center hover:bg-accent-300">
                                        <X size={8} />
                                    </button>
                                </span>
                            )}
                        </div>
                    )}

                    {/* Status */}
                    <FilterSection title="Account Status" icon={UserCheck} count={statusCount} isOpen={open.includes('status')} onToggle={() => toggle('status')}>
                        <div className="flex flex-col gap-2">
                            {STATUS_FILTERS.map(({ val, dot, desc }) => (
                                <StatusRow key={val} checked={status === val} dot={dot} label={val} desc={desc}
                                    onChange={() => setStatus(status === val ? 'All' : val)} />
                            ))}
                        </div>
                    </FilterSection>

                    {/* Joined date — presets + custom range */}
                    <FilterSection title="Joined Date" icon={CalendarDays} count={joinedCount} isOpen={open.includes('joined')} onToggle={() => toggle('joined')}>

                        <div className="flex flex-col gap-3">

                            {/* Preset pills */}
                            <div className="grid grid-cols-2 gap-1.5">
                                <button onClick={() => handlePresetClick('all')}
                                    className={`col-span-2 px-3 py-2 rounded-xl text-[12px] font-bold transition-all text-left
                                        ${joinedFilter === 'all'
                                            ? 'bg-accent-500 text-white shadow-sm'
                                            : 'bg-base-50 dark:bg-base-800 text-base-500 dark:text-base-400 hover:bg-base-100 dark:hover:bg-base-700'}`}>
                                    Any Time
                                </button>
                                {JOINED_PRESETS.map(({ label, val }) => (
                                    <DatePill key={val} label={label} active={joinedFilter === val} onClick={() => handlePresetClick(val)} />
                                ))}
                            </div>

                            {/* Divider */}
                            <div className="flex items-center gap-2 my-0.5">
                                <div className="flex-1 h-px bg-base-100 dark:bg-base-800" />
                                <span className="text-[10px] font-bold text-base-300 dark:text-base-600 uppercase tracking-wider">or custom range</span>
                                <div className="flex-1 h-px bg-base-100 dark:bg-base-800" />
                            </div>

                            {/* Custom date range */}
                            <div className={`flex flex-col gap-2.5 p-3 rounded-xl border transition-colors duration-200
                                ${isCustomActive ? 'border-accent-200 dark:border-accent-500/25 bg-accent-50/40 dark:bg-accent-500/4' : 'border-base-100 dark:border-base-800'}`}>

                                <div className="flex items-center gap-2">
                                    <Calendar size={12} className={isCustomActive ? 'text-accent-500' : 'text-base-400'} />
                                    <span className={`text-[11px] font-bold ${isCustomActive ? 'text-accent-600 dark:text-accent-400' : 'text-base-500'}`}>
                                        Custom Date Range
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                    <div className="flex flex-col gap-1">
                                        <label className="text-[10px] font-bold text-base-400 uppercase tracking-wide">From</label>
                                        <input
                                            type="date"
                                            value={customFrom || ''}
                                            max={customTo || todayStr}
                                            onChange={(e) => handleCustomChange('from', e.target.value)}
                                            className="w-full px-2.5 py-2 rounded-lg border border-base-200 dark:border-base-700 bg-white dark:bg-base-900 text-[12px] text-base-800 dark:text-base-100 outline-none focus-accent transition-all"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <label className="text-[10px] font-bold text-base-400 uppercase tracking-wide">To</label>
                                        <input
                                            type="date"
                                            value={customTo || ''}
                                            min={customFrom || ''}
                                            max={todayStr}
                                            onChange={(e) => handleCustomChange('to', e.target.value)}
                                            className="w-full px-2.5 py-2 rounded-lg border border-base-200 dark:border-base-700 bg-white dark:bg-base-900 text-[12px] text-base-800 dark:text-base-100 outline-none focus-accent transition-all"
                                        />
                                    </div>
                                </div>

                                {isCustomActive && customFrom && customTo && (
                                    <div className="flex items-center gap-1.5 text-[11px] text-accent-600 dark:text-accent-400 font-medium">
                                        <Check size={11} />
                                        Showing customers joined {customFrom} to {customTo}
                                    </div>
                                )}
                            </div>
                        </div>
                    </FilterSection>
                </div>

                {/* Sticky footer actions */}
                <div className="shrink-0 border-t border-base-100 dark:border-base-800 p-4 flex gap-2.5 bg-white dark:bg-base-950">
                    <button onClick={clearFilters} disabled={activeCount === 0}
                        className="flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-base-200 dark:border-base-700 text-base-500 dark:text-base-400 text-[13px] font-bold hover:bg-base-50 dark:hover:bg-base-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                        <RotateCcw size={13} /> Reset
                    </button>
                    <button onClick={onClose}
                        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-accent-gradient text-white text-[13px] font-bold shadow-md shadow-accent hover:shadow-accent-lg hover:-translate-y-0.5 transition-all active:scale-95">
                        Show Results
                    </button>
                </div>
            </div>
        </>
    );
};

export default FilterSidebar;

