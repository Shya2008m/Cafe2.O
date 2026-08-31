import React from 'react';
import { Sparkles, SunMedium, Waves, ArrowRight } from 'lucide-react';
import { MenuItem } from '../types';

interface DailySpecialsProps {
  specials: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export const DailySpecials: React.FC<DailySpecialsProps> = ({
  specials,
  onSelectItem,
  onQuickAdd
}) => {
  if (specials.length === 0) return null;

  return (
    <section className="py-12 bg-[#F9F3EA] border-b border-[#4A3728]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 pb-4 border-b border-[#4A3728]/10">
          <div>
            <div className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-[#7A6453] mb-1">
              Morning Roaster's Reserve — 02.
            </div>
            <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold text-[#4A3728]">
              Today’s Beachfront Specials
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#7A6453] mt-1">
              Small-batch infusions, seasonal cold foam blends, and freshly pulled morning brioches.
            </p>
          </div>

          <div className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-wider text-[#4A3728] bg-[#FDF8F1] px-4 py-2 border border-[#4A3728]/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D9C5B2]"></span>
            <span>Rotates daily at sunrise</span>
          </div>
        </div>

        {/* Specials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {specials.slice(0, 3).map((item, idx) => (
            <div
              key={item.id}
              className="bg-[#FDF8F1] p-5 border border-[#4A3728]/15 hover:border-[#4A3728] transition-all duration-300 flex flex-col justify-between group shadow-xs"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden mb-4 bg-[#E6D5C3]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 px-3 py-1 bg-[#4A3728] text-[#FDF8F1] font-serif-heading text-sm font-bold shadow-xs">
                    ${item.price.toFixed(2)}
                  </div>
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#FDF8F1] text-[#4A3728] font-sans text-[9px] uppercase tracking-[0.2em] font-bold border border-[#4A3728]/10 flex items-center gap-1.5">
                    <Sparkles className="w-2.5 h-2.5 text-[#4A3728]" />
                    Special No. 0{idx + 1}
                  </div>
                </div>

                <h3 className="font-serif-heading text-xl font-bold text-[#4A3728] group-hover:text-[#7A6453] transition-colors leading-snug">
                  {item.name}
                </h3>
                <p className="font-sans text-xs text-[#7A6453] line-clamp-2 mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#4A3728]/10 flex items-center justify-between">
                <span className="font-sans text-[11px] uppercase tracking-wider text-[#A8927F]">
                  {item.prepTime || 'Prep 3-5 mins'}
                </span>
                <button
                  onClick={() => onSelectItem(item)}
                  className="py-2 px-4 bg-[#4A3728] hover:opacity-90 text-[#FDF8F1] font-sans text-[10px] uppercase tracking-[0.2em] font-bold flex items-center gap-1.5 transition-colors"
                >
                  <span>Select</span>
                  <ArrowRight className="w-3 h-3 text-[#D9C5B2]" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
