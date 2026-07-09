import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

/**
 * ErrorBoundary
 * ─────────────────────────────────────────────────────────────
 * React only stops an uncaught render-time error from taking down
 * the ENTIRE app if something above it in the tree is a class
 * component implementing getDerivedStateFromError / componentDidCatch.
 * No amount of try/catch inside Navbar itself can substitute for this —
 * try/catch doesn't intercept errors thrown during React's own render
 * phase. This is the actual mechanism that guarantees "one component
 * breaking doesn't take the whole site down."
 *
 * Usage in App.jsx — wrap just the risky region, not the whole app,
 * so a Navbar crash only takes out the Navbar, not your routes/pages:
 *
 *   <ErrorBoundary fallback={<NavbarFallback />}>
 *     <Navbar />
 *   </ErrorBoundary>
 *   <Routes>...</Routes> 
 */
export class ErrorBoundary extends React.Component {
     constructor(props) {
          super(props);
          this.state = { hasError: false };
     }

     static getDerivedStateFromError() {
          return { hasError: true };
     }

     componentDidCatch(error, info) {
          // Wire this to your logging/monitoring later (Sentry, etc).
          console.error("ErrorBoundary caught:", error, info);
     }

     render() {
          if (this.state.hasError) {
               return this.props.fallback ?? null;
          }
          return this.props.children;
     }
}

/**
 * NavbarFallback
 * ─────────────────────────────────────────────────────────────
 * Deliberately minimal — no context, no auth state, no cart count.
 * Just enough that the user can still get back to the homepage if
 * the real Navbar throws for any reason.
 */
export const NavbarFallback = () => (
     <header className="sticky top-0 z-50 bg-[#0a0a0a] py-4">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
               <Link to="/" className="flex items-center gap-2 shrink-0">
                    <div className="h-10 w-10 rounded-xl bg-linear-to-br from-cyan-500 to-blue-400 flex items-center justify-center">
                         <img src={logo} alt="Logo" className="h-7 w-7 object-contain brightness-0 invert"
                              onError={e => { e.target.style.display = 'none'; }} />
                    </div>
                    <span className="text-white font-semibold text-lg tracking-tight hidden sm:block">
                         Shop<span className="text-blue-400">Ease</span>
                    </span>
               </Link>
               <Link to="/" className="text-zinc-400 text-sm hover:text-white transition-colors">
                    Home
               </Link>
          </nav>
     </header>
);