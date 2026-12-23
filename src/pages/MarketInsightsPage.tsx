import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const ARTICLES = [
  {
    category: "US Market Report",
    date: "Q4 2026",
    title: "Beverly Hills & Miami Beach: Ultra-Prime Cash Buyer Trends",
    summary: "Why turnkey glass residences above $8M continue outperforming traditional estates in days on market.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    category: "European Estates",
    date: "Q4 2026",
    title: "Mayfair vs. Lake Como: Cross-Border Capital Allocation",
    summary: "How American buyers are diversifying into historic London townhouses and Italian waterfront villas.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
  },
  {
    category: "Architecture",
    date: "Q3 2026",
    title: "Indoor-Outdoor Wellness Suites Driving 2027 Valuations",
    summary: "Private cold plunges, acoustic home cinemas, and geothermal pools top high-net-worth wishlists.",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1000&q=80",
  },
];

export function MarketInsightsPage() {
  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <div className="max-w-2xl mb-12">
        <p className="text-xs uppercase tracking-[0.25em] text-amber-600 mb-2">Journal</p>
        <h1 className="font-serif text-4xl md:text-6xl mb-4">Market Insights</h1>
        <p className="text-neutral-600">
          Quarterly research, pricing dynamics, and architectural perspectives across prime global markets.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {ARTICLES.map((post, i) => (
          <motion.article
            key={post.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="group bg-white rounded-3xl overflow-hidden border border-neutral-200/70 shadow-sm flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-amber-600">
                  {post.category} • {post.date}
                </p>
                <h2 className="font-serif text-2xl mt-2 group-hover:text-amber-700 transition">
                  {post.title}
                </h2>
                <p className="text-sm text-neutral-600 mt-3 leading-relaxed">{post.summary}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900">
                Read Briefing <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}