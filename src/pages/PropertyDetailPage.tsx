import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Images, Calendar, CheckCircle2 } from "lucide-react";
import { PROPERTIES } from "../data/properties";
import { PropertyGalleryModal } from "../components/PropertyGalleryModal";

export function PropertyDetailPage() {
  const { id } = useParams();
  const property = PROPERTIES.find((p) => p.id === id) ?? PROPERTIES[0];
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [booked, setBooked] = useState(false);

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <Link
        to="/listings"
        className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-950 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Listings
      </Link>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-amber-600">{property.city}</p>
          <h1 className="font-serif text-4xl md:text-6xl mt-1">{property.title}</h1>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-2xl md:text-3xl font-semibold">${property.price.toLocaleString()}</p>
          <button
            onClick={() => setGalleryOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-neutral-900 text-white text-sm hover:bg-amber-400 hover:text-neutral-950 transition"
          >
            <Images className="w-4 h-4" /> All {property.gallery.length} Photos
          </button>
        </div>
      </div>

      {/* Room-by-Room Photo Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        {property.gallery.map((img, idx) => (
          <button
            key={img.id}
            onClick={() => setGalleryOpen(true)}
            className={`group relative rounded-2xl overflow-hidden text-left ${
              idx === 0 ? "md:col-span-2 aspect-[16/10]" : "aspect-[4/3]"
            }`}
          >
            <img
              src={img.url}
              alt={img.caption}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <p className="text-xs text-amber-300">{img.room}</p>
              <p className="text-sm font-medium">{img.caption}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="font-serif text-3xl">Signature Highlights</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {property.highlights.map((h) => (
              <div
                key={h}
                className="flex items-center gap-2.5 p-4 rounded-2xl bg-white border border-neutral-200/70"
              >
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="text-sm font-medium">{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Private Viewing Booking Card */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-neutral-200/80 shadow-sm h-fit">
          <div className="flex items-center gap-2 text-amber-600 text-xs uppercase tracking-widest mb-2">
            <Calendar className="w-4 h-4" /> Viewing Flow
          </div>
          <h3 className="font-serif text-2xl mb-4">Book Private Tour</h3>

          {!booked ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setBooked(true);
              }}
              className="space-y-3"
            >
              <input required placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border text-sm" />
              <input required type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border text-sm" />
              <input required type="date" className="w-full px-4 py-3 rounded-xl border text-sm" />
              <button className="w-full py-3.5 rounded-full bg-neutral-900 text-white font-medium hover:bg-amber-400 hover:text-neutral-950 transition">
                Request Viewing
              </button>
            </form>
          ) : (
            <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-900 text-sm space-y-2">
              <p className="font-semibold">Tour Request Received</p>
              <p>Our advisor will confirm your private appointment for {property.title}.</p>
            </div>
          )}
        </div>
      </div>

      {galleryOpen && (
        <PropertyGalleryModal
          title={property.title}
          images={property.gallery}
          onClose={() => setGalleryOpen(false)}
        />
      )}
    </div>
  );
}