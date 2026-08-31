import React from 'react';
import { Waves, Sparkles, Clock, ArrowRight, ShieldCheck, SunMedium } from 'lucide-react';
import { MenuItem } from '../types';

interface HeroBannerProps {
  onOrderNow: () => void;
  onSelectFeatureItem: (item: MenuItem) => void;
  featuredItems: MenuItem[];
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onOrderNow,
  onSelectFeatureItem,
  featuredItems
}) => {
  return (
    <section className="relative overflow-hidden bg-[#FDF8F1] pt-10 pb-16 sm:pb-20 border-b border-[#4A3728]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text & Call to Actions */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div>
              {/* Promo / Editorial Metadata */}
              <p className="font-sans text-[11px] uppercase tracking-[0.4em] mb-4 text-[#7A6453] font-medium">
                Boutique Roastery & Coastal Kitchen — Est. 2024
              </p>

              {/* Main Editorial Headline */}
              <h1 className="font-serif-heading text-5xl sm:text-7xl lg:text-[84px] leading-[0.9] tracking-tight text-[#4A3728] mb-6">
                The <br />
                Coastal <br />
                <span className="italic font-normal text-[#D9C5B2]">Mornings</span>
              </h1>

              {/* Subtext */}
              <p className="max-w-md font-sans text-sm sm:text-base leading-relaxed text-[#4A3728]/80 font-normal">
                Crafted by the tide, roasted for the soul. Experience the warmth of sun-drenched beans, slow-simmered caramel, and the crispness of ocean air in every cup.
              </p>
            </div>

            {/* Editorial Visual & Numbered Index */}
            <div className="flex flex-wrap items-end gap-8 pt-2">
              <div className="w-36 sm:w-44 h-48 sm:h-56 bg-[#E6D5C3] rounded-t-full overflow-hidden relative shadow-inner border border-[#D9C5B2]/60">
                <img
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=400&q=80"
                  alt="House blend roastery"
                  className="w-full h-full object-cover object-center opacity-85 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A3728]/60 to-transparent"></div>
                <div className="absolute bottom-3 inset-x-0 text-center font-sans text-[9px] uppercase tracking-[0.25em] text-[#FDF8F1] font-semibold">
                  House Roast
                </div>
              </div>

              <div className="pb-2 space-y-3">
                <div>
                  <div className="text-4xl sm:text-5xl font-serif-heading italic text-[#4A3728] leading-none mb-1">
                    01.
                  </div>
                  <div className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#7A6453] font-semibold">
                    Signature Coastal Selection
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    id="hero-order-now-btn"
                    onClick={onOrderNow}
                    className="bg-[#4A3728] text-[#FDF8F1] px-8 py-3.5 font-sans text-xs uppercase tracking-[0.2em] font-bold hover:opacity-90 active:scale-98 transition-all flex items-center justify-center gap-2 shadow-xs"
                  >
                    <span>Order Menu</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D9C5B2]" />
                  </button>

                  <div className="flex items-center gap-2 text-[11px] font-sans uppercase tracking-wider text-[#7A6453] bg-[#F9F3EA] px-4 py-3 border border-[#4A3728]/10">
                    <Clock className="w-3.5 h-3.5 text-[#4A3728]" />
                    <span>Prep: ~6–10 Mins</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#4A3728]/10 font-sans">
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#A8927F] font-bold">Origin</div>
                <div className="text-xs font-semibold text-[#4A3728] mt-0.5">100% Direct-Trade</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#A8927F] font-bold">Bakery</div>
                <div className="text-xs font-semibold text-[#4A3728] mt-0.5">Dawn Lamination</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#A8927F] font-bold">Delivery</div>
                <div className="text-xs font-semibold text-[#4A3728] mt-0.5">Beach Tower Drop</div>
              </div>
            </div>

          </div>

          {/* Right Featured Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Primary Visual Card with Arched Editorial Silhouette */}
              <div className="relative rounded-t-[140px] rounded-b-3xl overflow-hidden shadow-xl border border-[#4A3728]/15 bg-[#E6D5C3]">
                <img 
                  src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80" 
                  alt="Salted Driftwood Caramel Latte"
                  className="w-full h-80 sm:h-[420px] object-cover object-center hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating Seaside Badge */}
                <div className="absolute top-8 right-6 bg-[#4A3728]/90 backdrop-blur-md text-[#FDF8F1] px-3.5 py-1 font-sans text-[10px] uppercase tracking-[0.2em] font-medium border border-[#D9C5B2]/30">
                  <span>Selection of the Day</span>
                </div>

                {/* Bottom Overlay Card */}
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#4A3728] via-[#4A3728]/90 to-transparent text-[#FDF8F1]">
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#D9C5B2] font-semibold">
                        House Signature
                      </span>
                      <h2 className="font-serif-heading text-xl sm:text-2xl font-bold text-white leading-tight mt-0.5">
                        Sea Salt Caramel Latte
                      </h2>
                      <p className="font-sans text-[11px] text-[#D9C5B2] uppercase tracking-wider line-clamp-1 mt-1 opacity-80">
                        Espresso, Steamed Oat Milk, Artisanal Salt
                      </p>
                    </div>

                    <div className="text-right shrink-0 pl-3">
                      <div className="text-xl font-serif-heading text-[#FDF8F1]">$6.75</div>
                      <button
                        onClick={() => {
                          const item = featuredItems.find(i => i.id === 'driftwood-latte') || featuredItems[0];
                          if (item) onSelectFeatureItem(item);
                        }}
                        className="mt-2 px-4 py-1.5 bg-[#FDF8F1] text-[#4A3728] font-sans text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#D9C5B2] transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Floating Mini-Card */}
              <div 
                onClick={() => {
                  const item = featuredItems.find(i => i.id === 'surfers-avocado-sourdough') || featuredItems[1];
                  if (item) onSelectFeatureItem(item);
                }}
                className="absolute -bottom-5 -left-4 sm:-left-6 bg-[#FDF8F1] p-3.5 rounded-2xl border border-[#4A3728]/15 shadow-xl flex items-center gap-3 cursor-pointer hover:border-[#4A3728] transition-all max-w-[240px] sm:max-w-[270px]"
              >
                <img 
                  src="https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?auto=format&fit=crop&w=200&q=80" 
                  alt="Surfer's Avocado Toast"
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div className="text-left overflow-hidden">
                  <div className="font-serif-heading text-sm font-bold text-[#4A3728] truncate">Surfer’s Truffle Toast</div>
                  <div className="font-sans text-[10px] uppercase tracking-wider text-[#7A6453]">Feta, chili crunch • $13.50</div>
                  <div className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#4A3728] font-bold mt-1">
                    Customize →
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
