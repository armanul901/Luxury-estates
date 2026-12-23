import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
  import {
    ArrowRight,
    BedDouble,
    Bath,
    Maximize2,
    Images,
    Calendar,
    CheckCircle2,
    Sparkles,
    Globe2,
    ShieldCheck,
    Star,
  } from "lucide-react";
import { PROPERTIES } from "../data/properties";
import { PropertyGalleryModal } from "../components/PropertyGalleryModal";

const HOME_STATS = [
  { label: "Global Sales Volume", value: "$4.2B+" },
  { label: "US & EU Prime Hubs", value: "12 Cities" },
  { label: "Off-Market Closings", value: "42%" },
  { label: "Avg. Closing Speed", value: "21 Days" },
];

const HOME_NEIGHBORHOODS = [
  {
    name: "Beverly Hills, CA",
    region: "United States",
    avg: "$7.8M avg",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Mayfair, London",
    region: "Europe",
    avg: "$10.5M avg",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Lake Como, Italy",
    region: "Europe",
    avg: "$6.9M avg",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Miami Beach, FL",
    region: "United States",
    avg: "$5.4M avg",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=80",
  },
];

const EXTRA_GALLERY_TILES = [
  {
    room: "Salon",
    title: "Floor-to-ceiling limestone living space",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
  },
  {
    room: "Culinary",
    title: "Custom oak & marble chef kitchen",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80",
  },
  {
  
      room: "Suite",
      title: "Garden-facing primary bedroom retreat",
      image:
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
    },
];

export function HomePage() {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const featured = PROPERTIES[0];

  return (
    <div className="bg-[#FAF8F5] text-neutral-900">
      {/* 1. Hero Section (No Video, Smooth Motion) */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden rounded-b-[2rem] md:rounded-b-[3rem] mx-2 md:mx-4 mt-2">
        <motion.img
          src={featured.heroImage}
          alt={featured.title}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 w-full max-w-7xl mx-auto px-6 py-14 md:py-20 text-white"
        >
          <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-amber-300 mb-3">
            US & European Private Collection
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl leading-[1.05] max-w-3xl">
            Architectural residences crafted for legacy.
          </h1>
          <p className="mt-4 text-sm md:text-base text-neutral-200 max-w-xl">
            Explore curated estates across Beverly Hills, Miami Beach, Mayfair, and Lake Como with room-by-room private galleries.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => setGalleryOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-neutral-950 font-medium hover:bg-amber-300 transition"
            >
              <Images className="w-4 h-4" />
              Explore {featured.gallery.length} Room Photos
            </button>
            <button
              onClick={() => {
                setSubmitted(false);
                setBookingOpen(true);
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/40 backdrop-blur hover:bg-white/15 transition"
            >
              <Calendar className="w-4 h-4" />
              Book Private Viewing
            </button>
          </div>
        </motion.div>
      </section>

      {/* 2. Metrics Strip */}
      <section className="max-w-7xl mx-auto px-6 pt-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {HOME_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="bg-white rounded-3xl p-6 border border-neutral-200/70 shadow-sm"
            >
              <p className="font-serif text-3xl md:text-4xl text-neutral-900">{stat.value}</p>
              <p className="text-xs uppercase tracking-[0.18em] text-neutral-500 mt-2">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Multi-Photo Editorial Grid (Step Inside Every Room) */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-amber-600">
              Inside {featured.title}
            </p>
            <h2 className="font-serif text-3xl md:text-5xl mt-1">Step inside every room</h2>
          </div>
          <button
            onClick={() => setGalleryOpen(true)}
            className="self-start md:self-auto px-5 py-2.5 rounded-full bg-neutral-900 text-white text-sm hover:bg-amber-400 hover:text-neutral-950 transition"
          >
            Open Full Gallery
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featured.gallery.slice(0, 4).map((item, i) => (
            <motion.button
              key={item.id}
              onClick={() => setGalleryOpen(true)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden text-left"
            >
              <img
                src={item.url}
                alt={item.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs text-amber-300">{item.room}</p>
                <p className="text-sm font-medium line-clamp-1">{item.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Extra 3-Photo Architectural Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {EXTRA_GALLERY_TILES.map((tile) => (
            <button
              key={tile.room}
              onClick={() => setGalleryOpen(true)}
              className="group relative aspect-[16/10] rounded-2xl overflow-hidden text-left"
            >
              <img
                src={tile.image}
                alt={tile.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs text-amber-300">{tile.room}</p>
                <p className="text-sm font-medium">{tile.title}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Featured Portfolio Preview */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-amber-600">Curated Collection</p>
            <h2 className="font-serif text-3xl md:text-5xl mt-1">Featured Residences</h2>
          </div>
          <Link
            to="/listings"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-900 hover:text-amber-700 transition"
          >
            View All Listings <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROPERTIES.slice(0, 4).map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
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
                  <Images className="w-3.5 h-3.5" /> {p.gallery.length} Photos
                </span>
              </Link>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-neutral-500">{p.city}</p>
                    <Link to={`/property/${p.id}`}>
                      <h3 className="font-serif text-2xl mt-1 group-hover:text-amber-700 transition">
                        {p.title}
                      </h3>
                    </Link>
                  </div>
                  <p className="font-semibold text-lg">${p.price.toLocaleString()}</p>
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
      </section>

      {/* 5. Prime Neighborhoods Showcase */}
      <section className="bg-neutral-950 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-amber-300">Global Footprint</p>
              <h2 className="font-serif text-3xl md:text-5xl mt-1">
                Iconic addresses across two continents
              </h2>
            </div>
            <Link
              to="/neighborhoods"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-sm hover:bg-white hover:text-neutral-950 transition"
            >
              Explore All Hubs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOME_NEIGHBORHOODS.map((area) => (
              <Link
                key={area.name}
                to="/listings"
                className="group relative aspect-[3/4] rounded-3xl overflow-hidden block"
              >
                <img
                  src={area.image}
                  alt={area.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs uppercase tracking-widest text-amber-300">
                    {area.region} • {area.avg}
                  </p>
                  <h3 className="font-serif text-2xl mt-1">{area.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {/* Client Testimonials (5-Star Reviews) */}
      <section className="max-w-7xl mx-auto px-6 pt-20">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-amber-600">Client Stories</p>
          <h2 className="font-serif text-3xl md:text-5xl mt-1">Trusted by global buyers</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote:
                "The private off-market tour in Beverly Hills was seamless. Aura Estates handled every detail discreetly.",
              author: "Marcus Vance",
              role: "Tech Founder — California",
            },
            {
              quote:
                "From viewing the Lake Como villa remotely to final closing, their advisory team exceeded every expectation.",
              author: "Claire Beaumont",
              role: "Family Office — Geneva",
            },
            {
              quote:
                "Best luxury real estate presentation I have seen. Clear financing tools and genuine market insight.",
              author: "David Sterling",
              role: "Investor — Mayfair, London",
            },
          ].map((item) => (
            <div
              key={item.author}
              className="bg-white rounded-3xl p-7 border border-neutral-200/70 shadow-sm flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed">"{item.quote}"</p>
              </div>
              <div>
                <p className="font-semibold text-neutral-900 text-sm">{item.author}</p>
                <p className="text-xs text-neutral-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Advisory Pillars + Valuation CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-7 border border-neutral-200/70 space-y-3">
            <Globe2 className="w-6 h-6 text-amber-500" />
            <h3 className="font-serif text-2xl">Cross-Border Reach</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Seamless buyer representation connecting North American family offices with European waterfront estates.
            </p>
          </div>
          <div className="bg-white rounded-3xl p-7 border border-neutral-200/70 space-y-3">
            <ShieldCheck className="w-6 h-6 text-amber-500" />
            <h3 className="font-serif text-2xl">Off-Market Discretion</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Private pocket listings, NDA-protected tours, and direct advisory from senior partners.
            </p>
          </div>
          <div className="bg-white rounded-3xl p-7 border border-neutral-200/70 space-y-3">
            <Sparkles className="w-6 h-6 text-amber-500" />
            <h3 className="font-serif text-2xl">Editorial Presentation</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Room-by-room visual storytelling and financing calculators built for modern ultra-prime buyers.
            </p>
          </div>
        </div>

        <div className="rounded-[2rem] bg-neutral-900 text-white p-8 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.25em] text-amber-300">Private Placement</p>
            <h2 className="font-serif text-3xl md:text-5xl">
              Considering selling a signature residence?
            </h2>
            <p className="text-sm md:text-base text-neutral-300">
              Get a confidential comparative valuation or run monthly financing scenarios before your next move.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/sell"
              className="px-6 py-3.5 rounded-full bg-amber-400 text-neutral-950 font-medium hover:bg-amber-300 transition"
            >
              Request Valuation
            </Link>
            <Link
              to="/mortgage"
              className="px-6 py-3.5 rounded-full border border-white/30 hover:bg-white/10 transition"
            >
              Mortgage Estimator
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Modal */}
      {galleryOpen && (
        <PropertyGalleryModal
          title={featured.title}
          images={featured.gallery}
          onClose={() => setGalleryOpen(false)}
        />
      )}

      {/* Booking Modal */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 md:p-8 shadow-2xl">
            {!submitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4"
              >
                <h3 className="font-serif text-2xl">Schedule Private Viewing</h3>
                <p className="text-sm text-neutral-600">
                  {featured.title} — {featured.city}
                </p>
                <input required placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border text-sm" />
                <input required type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border text-sm" />
                <input required type="date" className="w-full px-4 py-3 rounded-xl border text-sm" />
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setBookingOpen(false)}
                    className="flex-1 py-3 rounded-xl border text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-xl bg-neutral-900 text-white text-sm font-medium hover:bg-amber-400 hover:text-neutral-950 transition"
                  >
                    Confirm Tour
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center space-y-4 py-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-serif text-2xl">Viewing Requested</h3>
                <p className="text-sm text-neutral-600">
                  Our senior advisor will confirm your private tour shortly.
                </p>
                <button
                  onClick={() => setBookingOpen(false)}
                  className="px-6 py-2.5 rounded-full bg-neutral-900 text-white text-sm"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
