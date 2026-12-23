import { Link } from "react-router-dom";
import { Building2, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-300 pt-16 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 text-white">
            <div className="w-9 h-9 rounded-full bg-amber-400 text-neutral-950 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <span className="font-serif text-xl tracking-wide">Aura Estates</span>
          </div>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Curating architectural residences, private estates, and waterfront villas across Beverly Hills, New York, Miami, London, and Lake Como.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-white font-medium mb-4">Explore</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/listings" className="hover:text-amber-300 transition">Property Listings</Link></li>
            <li><Link to="/neighborhoods" className="hover:text-amber-300 transition">Prime Neighborhoods</Link></li>
            <li><Link to="/agents" className="hover:text-amber-300 transition">Private Advisors</Link></li>
            <li><Link to="/sell" className="hover:text-amber-300 transition">Sell & Valuation</Link></li>
            <li><Link to="/mortgage" className="hover:text-amber-300 transition">Mortgage Estimator</Link></li>
          </ul>
        </div>

        {/* Global Offices */}
        <div>
          <h4 className="text-white font-medium mb-4">Global Hubs</h4>
          <ul className="space-y-3 text-sm text-neutral-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Beverly Hills, CA — 432 N Rodeo Dr</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>London, UK — 24 Grosvenor Square, Mayfair</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <span>+1 (310) 555-0194</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span>private@auraestates.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-medium mb-4">Off-Market Briefings</h4>
          <p className="text-sm text-neutral-400 mb-4">
            Receive quarterly market reports and private pocket listings before public release.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input
              type="email"
              required
              placeholder="Your email"
              className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-white/10 border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-amber-400 text-neutral-950 text-sm font-medium hover:bg-amber-300 transition shrink-0"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
        <p>© {new Date().getFullYear()} Aura Estates International. All rights reserved.</p>
        <div className="flex gap-5">
          <Link to="/about" className="hover:text-white transition">About</Link>
          <Link to="/insights" className="hover:text-white transition">Market Insights</Link>
          <Link to="/contact" className="hover:text-white transition">Contact</Link>
        </div>
      </div>
    </footer>
  );
}