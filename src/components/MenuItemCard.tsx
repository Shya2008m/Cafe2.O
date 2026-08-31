import React from 'react';
import { Plus, SlidersHorizontal, Sparkles, Clock, Flame } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuItemCardProps {
  item: MenuItem;
  onCustomize: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  onCustomize,
  onQuickAdd
}) => {
  const isVegetarianOrVegan = item.tags.some(t => t.includes('Vegan') || t.includes('Vegetarian') || t.includes('Plant'));
  const isGlutenFree = item.tags.some(t => t.includes('Gluten-Free') || t.includes('GF'));

  return (
    <div 
      id={`menu-item-card-${item.id}`}
      className="group bg-[#FDF8F1] border border-[#4A3728]/15 hover:border-[#4A3728] transition-all duration-300 flex flex-col overflow-hidden shadow-xs"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[16/11] overflow-hidden bg-[#E6D5C3]">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 max-w-[80%]">
          {item.isSpecial && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#4A3728] text-[#FDF8F1] font-sans text-[9px] font-bold tracking-[0.2em] uppercase shadow-xs">
              <Sparkles className="w-2.5 h-2.5 text-[#D9C5B2]" />
              Signature
            </span>
          )}
          {item.isPopular && !item.isSpecial && (
            <span className="inline-flex items-center px-2 py-0.5 bg-[#D9C5B2] text-[#4A3728] font-sans text-[9px] font-bold tracking-[0.2em] uppercase">
              Popular
            </span>
          )}
          {isVegetarianOrVegan && (
            <span className="px-2 py-0.5 bg-[#FDF8F1]/95 text-[#4A3728] font-sans text-[9px] font-bold tracking-wider uppercase border border-[#4A3728]/20">
              Plant
            </span>
          )}
          {isGlutenFree && (
            <span className="px-2 py-0.5 bg-[#FDF8F1]/95 text-[#4A3728] font-sans text-[9px] font-bold tracking-wider uppercase border border-[#4A3728]/20">
              GF
            </span>
          )}
        </div>

        {/* Price Tag Overlay */}
        <div className="absolute bottom-2.5 right-2.5 px-3 py-1 bg-[#4A3728] text-[#FDF8F1] font-serif-heading font-bold text-sm tracking-tight shadow-md">
          ${item.price.toFixed(2)}
        </div>
      </div>

      {/* Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Metadata Row (Calories, Prep time) */}
          <div className="flex items-center gap-3 font-sans text-[10px] uppercase tracking-wider text-[#7A6453] mb-1.5">
            {item.prepTime && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#4A3728]" />
                {item.prepTime}
              </span>
            )}
            {item.calories && (
              <span className="flex items-center gap-1">
                <Flame className="w-3 h-3 text-[#7A6453]" />
                {item.calories} kcal
              </span>
            )}
          </div>

          {/* Item Title */}
          <h3 className="font-serif-heading text-lg sm:text-xl font-bold text-[#4A3728] group-hover:text-[#7A6453] transition-colors leading-snug line-clamp-1">
            {item.name}
          </h3>

          {/* Description */}
          <p className="font-sans text-xs text-[#7A6453] line-clamp-2 mt-1 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-[#4A3728]/10 flex items-center gap-2">
          {item.allowCustomization ? (
            <button
              id={`customize-btn-${item.id}`}
              onClick={() => onCustomize(item)}
              className="flex-1 py-2.5 px-3 bg-[#F9F3EA] hover:bg-[#E6D5C3] text-[#4A3728] font-sans font-semibold text-[10px] uppercase tracking-[0.18em] flex items-center justify-center gap-1.5 transition-colors border border-[#4A3728]/15 active:scale-98"
            >
              <SlidersHorizontal className="w-3 h-3 text-[#4A3728]" />
              <span>Customize</span>
            </button>
          ) : (
            <button
              id={`quick-add-btn-${item.id}`}
              onClick={() => onQuickAdd(item)}
              className="flex-1 py-2.5 px-3 bg-[#4A3728] hover:opacity-90 text-[#FDF8F1] font-sans font-semibold text-[10px] uppercase tracking-[0.18em] flex items-center justify-center gap-1.5 transition-colors shadow-xs active:scale-98"
            >
              <Plus className="w-3.5 h-3.5 text-[#D9C5B2]" />
              <span>Add to Bag</span>
            </button>
          )}

          {item.allowCustomization && (
            <button
              id={`quick-add-direct-${item.id}`}
              onClick={() => onQuickAdd(item)}
              title="Quick Add with Standard Recipe"
              className="p-2.5 bg-[#4A3728] hover:opacity-90 text-[#FDF8F1] transition-colors shadow-xs active:scale-98 shrink-0"
            >
              <Plus className="w-4 h-4 text-[#D9C5B2]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
