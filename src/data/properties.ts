export interface PropertyImage {
                id: string;
                url: string;
                room: "Exterior" | "Living Room" | "Kitchen" | "Bedroom" | "Pool & Patio";
                caption: string;
              }
              
              export interface Property {
                id: string;
                title: string;
                city: string;
                region: "US" | "EU";
                price: number;
                beds: number;
                baths: number;
                sqft: number;
                heroImage: string;
                highlights: string[];
                gallery: PropertyImage[];
              }
              
              export const PROPERTIES: Property[] = [
                {
                  id: "aspen-ridge-villa",
                  title: "Aspen Ridge Glass Villa",
                  city: "Beverly Hills, CA",
                  region: "US",
                  price: 8450000,
                  beds: 6,
                  baths: 8,
                  sqft: 9200,
                  heroImage:
                    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
                  highlights: ["Infinity Pool", "Wine Cellar", "Smart Automation", "Guest House"],
                  gallery: [
                    {
                      id: "ar-1",
                      url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
                      room: "Exterior",
                      caption: "Sunset front elevation & private courtyard",
                    },
                    {
                      id: "ar-2",
                      url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
                      room: "Living Room",
                      caption: "Double-height salon with floor-to-ceiling glass",
                    },
                    {
                      id: "ar-3",
                      url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80",
                      room: "Kitchen",
                      caption: "Chef kitchen with waterfall marble island",
                    },
                    {
                      id: "ar-4",
                      url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=80",
                      room: "Bedroom",
                      caption: "Primary suite with panoramic terrace",
                    },
                    {
                      id: "ar-5",
                      url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1600&q=80",
                      room: "Pool & Patio",
                      caption: "Heated resort pool & cabanas",
                    },
                  ],
                },
                {
                  id: "mayfair-townhouse",
                  title: "Grosvenor Limestone Residence",
                  city: "Mayfair, London",
                  region: "EU",
                  price: 11200000,
                  beds: 5,
                  baths: 6,
                  sqft: 7400,
                  heroImage:
                    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
                  highlights: ["Private Lift", "Cinema Room", " Landscaped Patio", "24h Concierge"],
                  gallery: [
                    {
                      id: "ml-1",
                      url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
                      room: "Exterior",
                      caption: "Classic stone facade in prime Mayfair",
                    },
                    {
                      id: "ml-2",
                      url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
                      room: "Living Room",
                      caption: "Formal drawing room with bespoke millwork",
                    },
                    {
                      id: "ml-3",
                      url: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=80",
                      room: "Kitchen",
                      caption: "Custom oak cabinetry & Gaggenau appliances",
                    },
                    {
                      id: "ml-4",
                      url: "https://images.unsplash.com/photo-1590490360182-c33db577334b?auto=format&fit=crop&w=1600&q=80",
                      room: "Bedroom",
                      caption: "Quiet garden-facing master bedroom",
                    },
                  ],
                },
                {
                  id: "como-lakefront-estate",
                  title: "Villa Serbelloni Overlook",
                  city: "Lake Como, Italy",
                  region: "EU",
                  price: 6900000,
                  beds: 5,
                  baths: 5,
                  sqft: 6800,
                  heroImage:
                    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
                  highlights: ["Private Boat Dock", "Olive Grove", "Lakefront Pool", "Spa Suite"],
                  gallery: [
                    {
                      id: "lc-1",
                      url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
                      room: "Exterior",
                      caption: "Waterfront architecture framed by cypress trees",
                    },
                    {
                      id: "lc-2",
                      url: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=80",
                      room: "Living Room",
                      caption: "Sunlit lounge opening onto the veranda",
                    },
                    {
                      id: "lc-3",
                      url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1600&q=80",
                      room: "Pool & Patio",
                      caption: "Infinity deck overlooking the lake",
                    },
                  ],
                },
                {
                  id: "miami-sky-penthouse",
                  title: "Oceanfront Sky Penthouse",
                  city: "Miami Beach, FL",
                  region: "US",
                  price: 5750000,
                  beds: 4,
                  baths: 5,
                  sqft: 5400,
                  heroImage:
                    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80",
                  highlights: ["360° Wrap Terrace", "Private Elevator", "Summer Kitchen", "Marina Slip"],
                  gallery: [
                    {
                      id: "mb-1",
                      url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80",
                      room: "Exterior",
                      caption: "High-rise glass terrace above the Atlantic",
                    },
                    {
                      id: "mb-2",
                      url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80",
                      room: "Kitchen",
                      caption: "Open dining & entertaining island",
                    },
                    {
                      id: "mb-3",
                      url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=80",
                      room: "Bedroom",
                      caption: "Corner ocean-view bedroom suite",
                    },
                  ],
                },
              ];