import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, BedDouble, Bath, Maximize2, Images } from "lucide-react";
import { PROPERTIES } from "../data/properties";

export function ListingsPage() {
  const [region, setRegion] = useState<"ALL" | "US" | "EU">("ALL");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    return PROPERTIES.filter((p) => {
      const matchesRegion = region === "ALL" || p.region === region;
      const matchesQuery =
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.city.toLowerCase().includes(query.toLowerCase());
      return matchesRegion && matchesQuery;
    });
  }, [region, query]);

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-amber-600 mb-2">Portfolio</p>
          <h1 className="font-serif text-4xl md:text-6xl">Curated Residences</h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["ALL", "US", "EU"] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRegion(r)}
              className={`px-4 py-2 rounded-full text-sm transition ${
                region === r
                  ? "bg-neutral-900 text-white"
                  : "bg-white border border-neutral-200 hover:border-neutral-400"
              }`}
            >
              {r === "ALL" ? "All Markets" : r === "US" ? "United States" : "Europe"}
            </button>
          ))}
        </div>
      </div>

      <div className="relative max-w-md mb-10">
        <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search city or residence..."
          className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-neutral-200 text-sm focus:outline-none focus:border-neutral-900"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {items.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="group bg-white rounded-3xl overflow-hidden border border-neutral-200/70 shadow-sm hover:shadow-xl transition"
          >
            <Link to={`/property/${p.id}`} className="block relative aspect-[16/10] overflow-hidden">
              <img
                src={p.heroImage}
                alt={p.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/65 backdrop-blur text-white text-xs">
                {p.region === "US" ? "United States" : "Europe"}
              </span>
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-neutral-900 text-xs font-medium">
                <Images className="w-3.5 h-3.5" /> {p.gallery.length} Room Photos
              </span>
            </Link>

            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500">{p.city}</p>
                  <Link to={`/property/${p.id}`}>
                    <h2 className="font-serif text-2xl mt-1 group-hover:text-amber-700 transition">
                      {p.title}
                    </h2>
                  </Link>
                </div>
                <p className="font-semibold text-lg text-neutral-900">
                  ${p.price.toLocaleString()}
                </p>
              </div>

              <div className="flex flex-wrap gap-5 mt-5 pt-5 border-t border-neutral-100 text-sm text-neutral-600">
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble className="w-4 h-4" /> {p.beds} Beds
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Bath className="w-4 h-4" /> {p.baths} Baths
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2 className="w-4 h-4" /> {p.sqft.toLocaleString()} sq ft
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}