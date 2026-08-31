import React from 'react';
import { Coffee, Waves, HeartHandshake, Leaf, Award, Compass } from 'lucide-react';

export const BeachCafeStory: React.FC = () => {
  return (
    <section id="cafe-story-section" className="py-16 sm:py-20 bg-[#FDF8F1] border-b border-[#4A3728]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Visual Composition */}
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden bg-[#4A3728] border border-[#4A3728]/20">
                <img
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=80"
                  alt="Roasting coffee by the ocean"
                  className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="overflow-hidden mt-6 bg-[#4A3728] border border-[#4A3728]/20">
                <img
                  src="https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=600&q=80"
                  alt="Beach coffee bar vibes"
                  className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Quote Pill */}
            <div className="bg-[#F9F3EA] p-4 border border-[#4A3728]/15 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#4A3728] text-[#D9C5B2] flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4" />
              </div>
              <div className="font-sans text-xs text-[#7A6453]">
                <strong className="text-[#4A3728] uppercase tracking-wider">Our Heritage:</strong> Single-origin beans sourced directly from regenerative ocean-climate farms, slow roasted within sight of the breaking swell.
              </div>
            </div>
          </div>

          {/* Right Narrative Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E6D5C3] text-[#4A3728] font-sans text-[10px] font-bold uppercase tracking-[0.25em]">
              <Waves className="w-3.5 h-3.5" />
              <span>Surfers Bay Roastery</span>
            </div>

            <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold text-[#4A3728] leading-tight">
              Crafted for morning dawn patrol & slow seaside afternoons.
            </h2>

            <p className="font-sans text-sm sm:text-base text-[#7A6453] leading-relaxed">
              Driftwood Coastal Cafe started with a humble vintage espresso cart parked on the sandy boardwalk. Today, our roastery blends the rigor of specialty third-wave extraction with the timeless warmth of ocean living.
            </p>

            <p className="font-sans text-sm sm:text-base text-[#7A6453] leading-relaxed">
              We bake our flaky croissants and artisan sourdough each morning before the first light touches the water. Every syrup is simmered in-house using raw botanicals, wild honey, and natural seaside minerals.
            </p>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#4A3728]/15">
              <div className="space-y-1.5 font-sans">
                <div className="w-8 h-8 rounded-full bg-[#E6D5C3] text-[#4A3728] flex items-center justify-center">
                  <Coffee className="w-4 h-4" />
                </div>
                <h4 className="font-serif-heading font-bold text-sm text-[#4A3728]">Direct-Trade</h4>
                <p className="text-[11px] text-[#7A6453]">Direct partnerships with smallholder family farms.</p>
              </div>

              <div className="space-y-1.5 font-sans">
                <div className="w-8 h-8 rounded-full bg-[#E6D5C3] text-[#4A3728] flex items-center justify-center">
                  <Leaf className="w-4 h-4" />
                </div>
                <h4 className="font-serif-heading font-bold text-sm text-[#4A3728]">Compostable</h4>
                <p className="text-[11px] text-[#7A6453]">100% plant fiber, non-toxic & backyard safe.</p>
              </div>

              <div className="space-y-1.5 font-sans">
                <div className="w-8 h-8 rounded-full bg-[#E6D5C3] text-[#4A3728] flex items-center justify-center">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <h4 className="font-serif-heading font-bold text-sm text-[#4A3728]">Community</h4>
                <p className="text-[11px] text-[#7A6453]">1% of every cup funds local coastal conservation.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
