import React from "react";

/**
 * ProductCardSkeleton / ProductGridSkeleton
 * ─────────────────────────────────────────────────────────────
 * Placeholder shapes shown INSIDE the product grid while
 * isProductsLoading is true. Header, nav, and hero should
 * already be visible above this — this skeleton never blocks
 * the whole page, only the region that actually needs the data.
 *
 * Usage in your Home/Shop page:
 *
 *   const { all_product, isProductsLoading, productsError } = useContext(ShopContext);
 *
 *   <section className="product-grid-section">
 *     {isProductsLoading ? (
 *       <ProductGridSkeleton count={8} />
 *     ) : productsError ? (
 *       <ProductGridError message={productsError} onRetry={loadAllProducts} />
 *     ) : (
 *       all_product.map(p => <ProductCard key={p._id} product={p} />)
 *     )}
 *   </section>
 *
 * Adjust `styles.card` dimensions to match your real ProductCard's
 * aspect ratio so there's zero layout shift when real cards swap in.
 */

const shimmerKeyframes = `
  @keyframes shopease-shimmer {
    0%   { background-position: -300px 0; }
    100% { background-position: 300px 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .shopease-shimmer { animation: none !important; background: #eee8dd !important; }
  }
`;

const ProductCardSkeleton = () => (
    <div style={styles.card} aria-hidden="true">
        <div className="shopease-shimmer" style={styles.image} />
        <div className="shopease-shimmer" style={styles.titleLine} />
        <div className="shopease-shimmer" style={styles.subLine} />
        <div style={styles.priceRow}>
            <div className="shopease-shimmer" style={styles.priceLine} />
            <div className="shopease-shimmer" style={styles.badge} />
        </div>
    </div>
);

export const ProductGridSkeleton = ({ count = 8 }) => (
    <div style={styles.grid} role="status" aria-label="Loading products">
        <style>{shimmerKeyframes}</style>
        {Array.from({ length: count }).map((_, i) => (
            <ProductCardSkeleton key={i} />
        ))}
    </div>
);

export const ProductGridError = ({ message = "Couldn't load products.", onRetry }) => (
    <div style={styles.errorWrap} role="alert">
        <p style={styles.errorText}>{message}</p>
        {onRetry && (
            <button style={styles.retryBtn} onClick={onRetry}>
                Try again
            </button>
        )}
    </div>
);

const styles = {
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: "28px",
        padding: "0 24px",
    },
    card: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
    },
    image: {
        width: "100%",
        aspectRatio: "3 / 4",
        borderRadius: "16px",
        background:
            "linear-gradient(90deg, #eee8dd 0%, #f6f1e9 20%, #eee8dd 40%)",
        backgroundSize: "600px 100%",
        animation: "shopease-shimmer 1.4s linear infinite",
    },
    titleLine: {
        width: "80%",
        height: "16px",
        borderRadius: "6px",
        background:
            "linear-gradient(90deg, #eee8dd 0%, #f6f1e9 20%, #eee8dd 40%)",
        backgroundSize: "600px 100%",
        animation: "shopease-shimmer 1.4s linear infinite",
    },
    subLine: {
        width: "50%",
        height: "12px",
        borderRadius: "6px",
        background:
            "linear-gradient(90deg, #eee8dd 0%, #f6f1e9 20%, #eee8dd 40%)",
        backgroundSize: "600px 100%",
        animation: "shopease-shimmer 1.4s linear infinite",
    },
    priceRow: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: "4px",
    },
    priceLine: {
        width: "70px",
        height: "18px",
        borderRadius: "6px",
        background:
            "linear-gradient(90deg, #eee8dd 0%, #f6f1e9 20%, #eee8dd 40%)",
        backgroundSize: "600px 100%",
        animation: "shopease-shimmer 1.4s linear infinite",
    },
    badge: {
        width: "36px",
        height: "36px",
        borderRadius: "999px",
        background:
            "linear-gradient(90deg, #eee8dd 0%, #f6f1e9 20%, #eee8dd 40%)",
        backgroundSize: "600px 100%",
        animation: "shopease-shimmer 1.4s linear infinite",
    },
    errorWrap: {
        gridColumn: "1 / -1",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "14px",
        padding: "48px 0",
    },
    errorText: {
        color: "#64748b",
        fontSize: "15px",
    },
    retryBtn: {
        padding: "10px 22px",
        borderRadius: "999px",
        border: "none",
        background: "#0f172a",
        color: "#fff",
        fontWeight: 600,
        cursor: "pointer",
    },
};

export default ProductGridSkeleton;