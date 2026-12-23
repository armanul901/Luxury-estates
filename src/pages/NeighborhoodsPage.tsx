import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

interface Neighborhood {
  id: string;
  name: string;
  region: "US" | "EU";
  avgPrice: string;
  vibe: string;
  image: string;
}

const NEIGHBORHOODS: Neighborhood[] = [
  {
    id: "beverly-hills",
    name: "Beverly Hills, CA",
    region: "US",
    avgPrice: "$7.8M",
    vibe: "Gated modernist estates, palm-lined avenues, and Rodeo Drive access.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "miami-beach",
    name: "Miami Beach, FL",
    region: "US",
    avgPrice: "$5.4M",
    vibe: "Waterfront glass penthouses, private marinas, and year-round coastal living.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "mayfair",
    name: "Mayfair, London",
    region: "EU",
    avgPrice: "$10.5M",
    vibe: "Historic limestone townhouses, private garden squares, and world-class galleries.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "lake-como",
    name: "Lake Como, Italy",
    region: "EU",
    avgPrice: "$6.9M",
    vibe: "Private boat docks, terraced olive groves, and timeless alpine lake views.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  },
];

export function NeighborhoodsPage() {
  const [filter, setFilter] = useState<"ALL" | "US" | "EU">("ALL");
  const list = filter === "ALL" ? NEIGHBORHOODS : NEIGHBORHOODS.filter((n) => n.region === filter);

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-amber-600 mb-2">Destinations</p>
          <h1 className="font-serif text-4xl md:text-6xl">Prime Neighborhoods</h1>
        </div>
        <div className="flex gap-2">
          {(["ALL", "US", "EU"] as const).map((r) => (
            <button
              key={r}
              onClick={() => setFilter(r)}
              className={`px-4 py-2 rounded-full text-sm transition ${
                filter === r
                  ? "bg-neutral-900 text-white"
                  : "bg-white border border-neutral-200 hover:border-neutral-400"
              }`}
            >
              {r === "ALL" ? "All Hubs" : r === "US" ? "United States" : "Europe"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {list.map((area, i) => (
          <motion.div
            key={area.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="group bg-white rounded-3xl overflow-hidden border border-neutral-200/70 shadow-sm hover:shadow-xl transition"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={area.image}
                alt={area.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/65 backdrop-blur text-white text-xs">
                Avg. {area.avgPrice}
              </span>
            </div>
            <div className="p-6 flex items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-neutral-500">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" /> {area.region === "US" ? "United States" : "Europe"}
                </p>
                <h2 className="font-serif text-2xl mt-1">{area.name}</h2>
                <p className="text-sm text-neutral-600 mt-2">{area.vibe}</p>
              </div>
              <Link
                to="/listings"
                className="shrink-0 w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-900 hover:text-white transition"
                aria-label={`View listings in ${area.name}`}
              >
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}