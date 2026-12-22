import React, { memo, useMemo } from 'react';
import { CORE_VISUAL_SECTIONS, handleImageError } from '../utils/catalogUtils';

/**
 * CategoryVisualGrid renders an attractive visual grid of the store's primary baby categories
 * with dynamic resolution of custom names/images managed in store settings,
 * plus robust image error fallback handling.
 */
function CategoryVisualGrid({ 
  categories = [], 
  activeCategory = '', 
  onSelectCategory 
}) {
  // Dynamically resolve section title and imagery from categories state
  const visualCards = useMemo(() => {
    return CORE_VISUAL_SECTIONS.map((section) => {
      const foundCat = categories.find((c) => c.id === section.id);
      return {
        id: section.id,
        name: foundCat?.name || section.defaultName,
        image: foundCat?.image || section.defaultImage,
      };
    });
  }, [categories]);

  const handleCardClick = (categoryId) => {
    if (onSelectCategory) {
      onSelectCategory(categoryId);
    }
  };

  return (
    <section className="storefront-category-grid w-full max-w-[1600px] mx-auto px-2 sm:px-4 md:px-6 lg:px-8 py-6 space-y-4 select-none">
      
      {/* Centered Heading with signature rose underline */}
      <div className="text-center space-y-1">
        <h3 className="cat-heading text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          الأقسام الرئيسية
        </h3>
        <div className="cat-underline w-16 h-1 bg-[#B45309] rounded-full mx-auto mt-2" />
      </div>

      {/* Grid of Visual Category Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-4 sm:gap-6 pt-4">
        {visualCards.map((card) => {
          const isSelected = activeCategory === card.id;
          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className="group cursor-pointer flex flex-col items-center gap-2.5 transition-transform"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(card.id);
                }
              }}
              title={`تصفح كافة منتجات ${card.name}`}
            >
              {/* Rounded Image Container with full uncropped shoe display */}
              <div 
                className={`cat-card-frame relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#FFFBEB] border transition-all duration-300 shadow-xs group-hover:shadow-md ${
                  isSelected 
                    ? 'border-[#B45309] ring-2 ring-amber-200 scale-[1.02]' 
                    : 'border-slate-200/70 hover:border-amber-200'
                }`}
              >
                <img
                  src={card.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover scale-125 blur-xl opacity-35 pointer-events-none select-none"
                  loading="lazy"
                />
                <img
                  src={card.image}
                  alt={card.name}
                  onError={handleImageError}
                  className="relative z-10 w-full h-full object-contain p-1.5 sm:p-2 drop-shadow-sm group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              {/* Title Underneath the Image */}
              <span className={`cat-label text-xs sm:text-sm font-bold transition-colors text-center line-clamp-1 ${
                isSelected ? 'text-[#B45309]' : 'text-slate-800 group-hover:text-[#B45309]'
              }`}>
                {card.name}
              </span>
            </div>
          );
        })}
      </div>

    </section>
  );
}

export default memo(CategoryVisualGrid);
