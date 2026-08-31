import React from 'react';
import { 
  Sparkles, 
  Waves, 
  Coffee, 
  Snowflake, 
  Leaf, 
  Croissant, 
  Utensils, 
  GlassWater 
} from 'lucide-react';
import { CATEGORIES } from '../data/menuData';
import { CategoryId } from '../types';

interface CategoryNavProps {
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
  countsByCategory: Record<string, number>;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  activeCategory,
  onSelectCategory,
  countsByCategory
}) => {
  const getIcon = (iconName: string) => {
    const props = { className: 'w-3.5 h-3.5' };
    switch (iconName) {
      case 'Waves': return <Waves {...props} />;
      case 'Coffee': return <Coffee {...props} />;
      case 'Snowflake': return <Snowflake {...props} />;
      case 'Leaf': return <Leaf {...props} />;
      case 'Croissant': return <Croissant {...props} />;
      case 'Utensils': return <Utensils {...props} />;
      case 'GlassWater': return <GlassWater {...props} />;
      default: return <Sparkles {...props} />;
    }
  };

  return (
    <div className="sticky top-20 z-30 bg-[#FDF8F1]/95 backdrop-blur-md py-3.5 border-b border-[#4A3728]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count = countsByCategory[cat.id] ?? 0;

            return (
              <button
                key={cat.id}
                id={`cat-tab-${cat.id}`}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 font-sans text-xs uppercase tracking-[0.18em] font-medium whitespace-nowrap transition-all duration-200 shrink-0 ${
                  isActive
                    ? 'bg-[#4A3728] text-[#FDF8F1] shadow-xs'
                    : 'bg-[#F9F3EA] text-[#4A3728] hover:bg-[#E6D5C3] border border-[#4A3728]/10'
                }`}
              >
                <span className={isActive ? 'text-[#D9C5B2]' : 'text-[#7A6453]'}>
                  {getIcon(cat.icon)}
                </span>
                <span>{cat.name}</span>
                {count > 0 && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive ? 'bg-[#D9C5B2] text-[#4A3728]' : 'bg-[#E6D5C3] text-[#4A3728]'
                  }`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
