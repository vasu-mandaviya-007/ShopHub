import React from "react";

/**
 * AppLoader
 * ─────────────────────────────────────────────────────────────
 * Full-screen loader shown ONLY on the very first paint, while
 * ShopContext is fetching products + store settings.
 *
 * Render this from App.jsx like:
 *
 *   const { isAppLoading } = useContext(ShopContext);
 *   if (isAppLoading) return <AppLoader />;
 *
 * Do NOT reuse this for route changes, cart drawer opens, or
 * "Add to Cart" clicks — those should use skeletons / button
 * spinners scoped to their own region instead.
 */

const AppLoader = () => {
    return (
        <div style={styles.wrapper} role="status" aria-live="polite" aria-label="Loading ShopEase">
            <style>{`
        @keyframes shopease-pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50%      { transform: scale(1.06); opacity: 0.85; }
        }
        @keyframes shopease-sweep {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(220%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .shopease-logo-chip { animation: none !important; }
          .shopease-progress-fill { animation-duration: 2.4s !important; }
        }
      `}</style>

            <div style={styles.logoRow}>
                <div className="shopease-logo-chip" style={styles.logoChip}>
                    <ShoppingBagIcon />
                </div>
                <span style={styles.wordmark}>
                    Shop<span style={styles.wordmarkAccent}>Ease</span>
                </span>
            </div>

            <div style={styles.progressTrack}>
                <div className="shopease-progress-fill" style={styles.progressFill} />
            </div>
        </div>
    );
};

const ShoppingBagIcon = () => (
    <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
);

const styles = {
    wrapper: {
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "28px",
        background:
            "linear-gradient(135deg, #fdf9f3 0%, #f7f0e6 45%, #fbeee8 100%)",
    },
    logoRow: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
    },
    logoChip: {
        width: "44px",
        height: "44px",
        borderRadius: "12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)",
        boxShadow: "0 8px 24px rgba(37, 99, 235, 0.35)",
        animation: "shopease-pulse 1.6s ease-in-out infinite",
    },
    wordmark: {
        fontSize: "28px",
        fontWeight: 800,
        color: "#0f172a",
        letterSpacing: "-0.02em",
    },
    wordmarkAccent: {
        color: "#2563eb",
    },
    progressTrack: {
        width: "180px",
        height: "4px",
        borderRadius: "999px",
        background: "rgba(15, 23, 42, 0.08)",
        overflow: "hidden",
        position: "relative",
    },
    progressFill: {
        position: "absolute",
        top: 0,
        left: 0,
        height: "100%",
        width: "45%",
        borderRadius: "999px",
        background: "#f43f5e",
        animation: "shopease-sweep 1.1s ease-in-out infinite",
    },
};

export default AppLoader;