const STATS = [
                { label: "Total Sales Volume", value: "$4.2B+" },
                { label: "Global Markets", value: "12 Cities" },
                { label: "Off-Market Closings", value: "42%" },
                { label: "Client Satisfaction", value: "99.4%" },
              ];
              
              export function AboutPage() {
                return (
                  <div className="pt-28 pb-20 px-6 max-w-6xl mx-auto space-y-16">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                      <div className="space-y-5">
                        <p className="text-xs uppercase tracking-[0.25em] text-amber-600">Our Heritage</p>
                        <h1 className="font-serif text-4xl md:text-6xl leading-tight">
                          Uniting timeless architecture with global advisory.
                        </h1>
                        <p className="text-neutral-600 leading-relaxed">
                          Founded with desks in Beverly Hills and Mayfair, Aura Estates represents extraordinary residential properties for discerning buyers, sellers, and international family offices.
                        </p>
                        <p className="text-neutral-600 leading-relaxed">
                          Every residence we represent is curated for architectural integrity, privacy, and long-term value across the United States and Europe.
                        </p>
                      </div>
                      <div className="rounded-3xl overflow-hidden aspect-[4/3]">
                        <img
                          src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80"
                          alt="Luxury interior architecture"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
              
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {STATS.map((s) => (
                        <div key={s.label} className="bg-white rounded-3xl p-6 md:p-8 border border-neutral-200/70 text-center">
                          <p className="font-serif text-3xl md:text-4xl text-neutral-900">{s.value}</p>
                          <p className="text-xs uppercase tracking-widest text-neutral-500 mt-2">{s.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }