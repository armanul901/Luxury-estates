import { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";

export function SellValuationPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="pt-28 pb-20 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.25em] text-amber-600">Private Placement</p>
          <h1 className="font-serif text-4xl md:text-6xl leading-tight">
            Request a Confidential Valuation
          </h1>
          <p className="text-neutral-600 leading-relaxed">
            Our senior advisors prepare bespoke comparative market analyses backed by recent off-market closings across the US and Europe.
          </p>
          <ul className="space-y-3 pt-2">
            {[
              "Discreet off-market buyer matching",
              "Architectural photography & global press placement",
              "Direct access to family offices & private banks",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-neutral-800">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" /> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-10 border border-neutral-200/80 shadow-sm">
          {!submitted ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 text-amber-600 text-xs uppercase tracking-widest mb-1">
                <Sparkles className="w-4 h-4" /> Property Assessment
              </div>
              <input required placeholder="Property Address / City" className="w-full px-4 py-3 rounded-xl border text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <input required type="number" placeholder="Bedrooms" className="w-full px-4 py-3 rounded-xl border text-sm" />
                <input required type="number" placeholder="Sq Ft" className="w-full px-4 py-3 rounded-xl border text-sm" />
              </div>
              <input required placeholder="Your Full Name" className="w-full px-4 py-3 rounded-xl border text-sm" />
              <input required type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border text-sm" />
              <textarea
                rows={3}
                placeholder="Notable architectural features or timeline..."
                className="w-full px-4 py-3 rounded-xl border text-sm resize-none"
              />
              <button className="w-full py-3.5 rounded-full bg-neutral-900 text-white font-medium hover:bg-amber-400 hover:text-neutral-950 transition">
                Request Private Valuation
              </button>
            </form>
          ) : (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h2 className="font-serif text-3xl">Valuation Requested</h2>
              <p className="text-sm text-neutral-600 max-w-sm mx-auto">
                Thank you. A managing partner will reach out within 24 hours with a confidential briefing.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}