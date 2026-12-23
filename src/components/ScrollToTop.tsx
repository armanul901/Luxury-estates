import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const TITLES: Record<string, string> = {
  "/": "Aura Estates — US & European Luxury Real Estate",
  "/listings": "Residences | Aura Estates",
  "/neighborhoods": "Prime Neighborhoods | Aura Estates",
  "/agents": "Private Advisors | Aura Estates",
  "/sell": "Sell & Valuation | Aura Estates",
  "/mortgage": "Mortgage Estimator | Aura Estates",
  "/insights": "Market Insights | Aura Estates",
  "/about": "About | Aura Estates",
  "/contact": "Private Inquiry | Aura Estates",
};

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    document.title = pathname.startsWith("/property/")
      ? "Residence Details | Aura Estates"
      : TITLES[pathname] ?? "Aura Estates";
  }, [pathname]);

  return null;
}