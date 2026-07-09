export const CheckoutSkeleton = () => (
    <div className="max-w-150 mx-auto px-4 sm:px-6 py-10 sm:py-16" role="status" aria-label="Loading checkout">
        <div className="mb-8 flex flex-col items-center gap-4">
            <div className="h-3 w-20 bg-zinc-100 rounded animate-pulse" />
            <div className="h-9 w-40 bg-zinc-100 rounded animate-pulse" />
        </div>
        <div className="flex items-center justify-center gap-4 mb-10">
            {[0, 1, 2].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-zinc-100 animate-pulse" />
            ))}
        </div>
        <div className="bg-white rounded-2xl border border-zinc-100 p-6 sm:p-8 space-y-3 animate-pulse">
            <div className="h-5 w-48 bg-zinc-100 rounded mb-4" />
            <div className="h-16 bg-zinc-100 rounded-xl" />
            <div className="h-16 bg-zinc-100 rounded-xl" />
        </div>
    </div>
);
