import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { PropertyImage } from "../data/properties";

interface Props {
  title: string;
  images: PropertyImage[];
  onClose: () => void;
}

const ROOMS = ["All", "Exterior", "Living Room", "Kitchen", "Bedroom", "Pool & Patio"] as const;

export function PropertyGalleryModal({ title, images, onClose }: Props) {
  const [room, setRoom] = useState<(typeof ROOMS)[number]>("All");
  const [index, setIndex] = useState(0);

  const filtered = useMemo(
    () => (room === "All" ? images : images.filter((img) => img.room === room)),
    [images, room]
  );

  const current = filtered[index] ?? filtered[0];

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950/95 backdrop-blur-md flex flex-col p-4 md:p-8 text-white">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-amber-300">Room-by-Room Gallery</p>
          <h3 className="text-lg md:text-2xl font-serif">{title}</h3>
        </div>
        <button
          onClick={onClose}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 hover:bg-white hover:text-neutral-950 transition text-sm"
        >
          <X className="w-4 h-4" /> Close
        </button>
      </div>

      <div className="flex flex-wrap gap-2 py-4">
        {ROOMS.map((r) => (
          <button
            key={r}
            onClick={() => {
              setRoom(r);
              setIndex(0);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs md:text-sm transition ${
              room === r ? "bg-amber-400 text-neutral-950 font-medium" : "bg-white/10 hover:bg-white/20"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="relative flex-1 min-h-[260px] rounded-2xl overflow-hidden bg-neutral-900 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {current && (
            <motion.img
              key={current.id}
              src={current.url}
              alt={current.caption}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="w-full h-full object-cover"
            />
          )}
        </AnimatePresence>

        {filtered.length > 1 && (
          <>
            <button
              onClick={() => setIndex((i) => (i - 1 + filtered.length) % filtered.length)}
              className="absolute left-3 md:left-6 p-3 rounded-full bg-black/60 hover:bg-black/85 backdrop-blur"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIndex((i) => (i + 1) % filtered.length)}
              className="absolute right-3 md:right-6 p-3 rounded-full bg-black/60 hover:bg-black/85 backdrop-blur"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {current && (
        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-neutral-200">
            <span className="text-amber-300 font-medium">{current.room}:</span> {current.caption}
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {filtered.map((img, idx) => (
              <button
                key={img.id}
                onClick={() => setIndex(idx)}
                className={`w-16 h-11 rounded-lg overflow-hidden border shrink-0 ${
                  idx === index ? "border-amber-400" : "border-transparent opacity-60"
                }`}
              >
                <img src={img.url} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}