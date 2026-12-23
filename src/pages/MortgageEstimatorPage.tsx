import { useState } from "react";

export function MortgageEstimatorPage() {
  const [price, setPrice] = useState(5000000);
  const [downPct, setDownPct] = useState(25);
  const [rate, setRate] = useState(6.2);
  const [years, setYears] = useState(30);

  const loan = price * (1 - downPct / 100);
  const monthlyRate = rate / 100 / 12;
  const n = years * 12;
  const monthly =
    monthlyRate === 0
      ? loan / n
      : (loan * (monthlyRate * Math.pow(1 + monthlyRate, n))) /
        (Math.pow(1 + monthlyRate, n) - 1);

  return (
    <div className="pt-28 pb-20 px-6 max-w-4xl mx-auto">
      <p className="text-xs uppercase tracking-[0.25em] text-amber-600 mb-2">Financing</p>
      <h1 className="font-serif text-4xl md:text-6xl mb-8">Mortgage Estimator</h1>

      <div className="bg-white rounded-3xl p-6 md:p-10 border border-neutral-200/80 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-5">
          <div>
            <label className="text-sm font-medium block mb-1">
              Property Price: ${price.toLocaleString()}
            </label>
            <input
              type="range"
              min={1000000}
              max={20000000}
              step={250000}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1">Down Payment: {downPct}%</label>
            <input
              type="range"
              min={10}
              max={60}
              value={downPct}
              onChange={(e) => setDownPct(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1">Interest Rate: {rate}%</label>
            <input
              type="range"
              min={3}
              max={10}
              step={0.1}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1">Term: {years} Years</label>
            <select
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-xl border text-sm"
            >
              <option value={15}>15 Years</option>
              <option value={20}>20 Years</option>
              <option value={30}>30 Years</option>
            </select>
          </div>
        </div>

        <div className="bg-neutral-950 text-white rounded-2xl p-8 flex flex-col justify-center">
          <p className="text-xs uppercase tracking-widest text-amber-300">Estimated Monthly</p>
          <p className="font-serif text-4xl md:text-5xl mt-2">
            ${Math.round(monthly).toLocaleString()}
          </p>
          <p className="text-sm text-neutral-400 mt-4">
            Principal & loan amount: ${Math.round(loan).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}