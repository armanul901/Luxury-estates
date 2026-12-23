import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Building2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Listings", path: "/listings" },
  { name: "Neighborhoods", path: "/neighborhoods" },
  { name: "Agents", path: "/agents" },
  { name: "Sell", path: "/sell" },
  { name: "Mortgage", path: "/mortgage" },
  { name: "Insights", path: "/insights" },
  { name: "About", path: "/about" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled || !isHome
          ? "bg-[#FAF8F5]/95 backdrop-blur-md border-b border-neutral-200/80 text-neutral-900 py-3"
          : "bg-transparent text-white py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-full bg-amber-400 text-neutral-950 flex items-center justify-center">
            <Building2 className="w-5 h-5" />
          </div>
          <div className="leading-none">
            <span className="font-serif text-xl tracking-wide block">Aura Estates</span>
            <span className="text-[10px] uppercase tracking-[0.2em] opacity-75">US & Europe</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm transition relative py-1 ${
                  active ? "font-semibold text-amber-500" : "opacity-85 hover:opacity-100"
                }`}
              >
                {link.name}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-amber-500 rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA + Mobile Button */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className={`hidden sm:inline-flex px-5 py-2.5 rounded-full text-sm font-medium transition ${
              scrolled || !isHome
                ? "bg-neutral-900 text-white hover:bg-amber-400 hover:text-neutral-950"
                : "bg-white text-neutral-950 hover:bg-amber-300"
            }`}
          >
            Private Inquiry
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 rounded-full border border-current/25"
            aria-label="Toggle Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#FAF8F5] text-neutral-900 border-b border-neutral-200 overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-base py-1.5 border-b border-neutral-100 ${
                    location.pathname === link.path ? "font-semibold text-amber-600" : ""
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="mt-2 text-center py-3 rounded-full bg-neutral-900 text-white font-medium"
              >
                Private Inquiry
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}