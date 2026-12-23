import { useState } from "react";
import { MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";

export function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="pt-28 pb-20 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-amber-600 mb-2">Private Desk</p>
            <h1 className="font-serif text-4xl md:text-6xl mb-4">Contact Aura Estates</h1>
            <p className="text-neutral-600">
              Schedule a private viewing, discuss off-market acquisitions, or connect with our Beverly Hills and London offices.
            </p>
          </div>

          <div className="space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-neutral-900">Beverly Hills Office</p>
                <p className="text-neutral-600">432 N Rodeo Dr, Beverly Hills, CA 90210</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-neutral-900">London Office</p>
                <p className="text-neutral-600">24 Grosvenor Square, Mayfair, London W1K 6LF</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-amber-500 shrink-0" />
              <span className="text-neutral-700">+1 (310) 555-0194</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-amber-500 shrink-0" />
              <span className="text-neutral-700">private@auraestates.com</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-10 border border-neutral-200/80 shadow-sm">
          {!sent ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <h2 className="font-serif text-2xl mb-2">Send a Private Inquiry</h2>
              <input required placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border text-sm" />
              <input required type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border text-sm" />
              <select className="w-full px-4 py-3 rounded-xl border text-sm bg-white">
                <option>Buying a Residence</option>
                <option>Selling a Property</option>
                <option>Private Off-Market Tour</option>
              </select>
              <textarea
                rows={4}
                required
                placeholder="Tell us about your preferred location, budget, or timeline..."
                className="w-full px-4 py-3 rounded-xl border text-sm resize-none"
              />
              <button className="w-full py-3.5 rounded-full bg-neutral-900 text-white font-medium hover:bg-amber-400 hover:text-neutral-950 transition">
                Submit Inquiry
              </button>
            </form>
          ) : (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="font-serif text-3xl">Inquiry Sent</h3>
              <p className="text-sm text-neutral-600">
                Our private desk has received your message and will respond shortly.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}