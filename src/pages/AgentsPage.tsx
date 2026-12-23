import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

const AGENTS = [
  {
    name: "Elena Rostova",
    role: "Managing Partner — Beverly Hills",
    volume: "$640M+ Career Sales",
    phone: "+1 (310) 555-0142",
    email: "elena@auraestates.com",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Julian Sterling",
    role: "Senior Director — Mayfair, London",
    volume: "$480M+ Career Sales",
    phone: "+44 20 7946 0821",
    email: "julian@auraestates.com",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sophia Conti",
    role: "European Waterfront Lead — Lake Como",
    volume: "$310M+ Career Sales",
    phone: "+39 031 555 0198",
    email: "sophia@auraestates.com",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
  },
];

export function AgentsPage() {
  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <div className="max-w-2xl mb-12">
        <p className="text-xs uppercase tracking-[0.25em] text-amber-600 mb-2">Advisory Team</p>
        <h1 className="font-serif text-4xl md:text-6xl mb-4">Private Advisors</h1>
        <p className="text-neutral-600">
          Discreet representation for high-value acquisitions, off-market placements, and cross-border real estate portfolios.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {AGENTS.map((agent, i) => (
          <motion.div
            key={agent.email}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="bg-white rounded-3xl overflow-hidden border border-neutral-200/70 shadow-sm"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img src={agent.image} alt={agent.name} className="w-full h-full object-cover object-top" />
            </div>
            <div className="p-6 space-y-3">
              <div>
                <h2 className="font-serif text-2xl">{agent.name}</h2>
                <p className="text-sm text-amber-700 font-medium">{agent.role}</p>
                <p className="text-xs text-neutral-500 mt-1">{agent.volume}</p>
              </div>
              <div className="pt-3 border-t border-neutral-100 space-y-2 text-sm text-neutral-600">
                <a href={`tel:${agent.phone}`} className="flex items-center gap-2 hover:text-neutral-950 transition">
                  <Phone className="w-4 h-4 text-amber-500" /> {agent.phone}
                </a>
                <a href={`mailto:${agent.email}`} className="flex items-center gap-2 hover:text-neutral-950 transition">
                  <Mail className="w-4 h-4 text-amber-500" /> {agent.email}
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}