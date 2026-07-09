import React from 'react'
import Skeleton from './Skeleton';

const ProductSkeletonCard = () => (
    <div className="flex flex-col rounded-lg overflow-hidden bg-white shadow-md animate-pulse">
        <Skeleton className="aspect-3/4" />
        <div className="p-3 flex flex-col gap-2">
            <Skeleton className="h-3 rounded w-3/4" />
            <Skeleton className="h-3 rounded w-1/2" />
        </div>
    </div>
);

export default ProductSkeletonCard;