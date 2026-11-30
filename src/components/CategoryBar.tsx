import React, { useState, useRef } from 'react';
import { CATEGORIES } from '../data/mockData';
import { ChevronDown, ArrowRight, ShieldCheck } from 'lucide-react';
import type { CategoryItem } from '../types';

interface CategoryBarProps {
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string) => void;
  onSelectSubItem?: (item: string, categoryId: string) => void;
}

// Category header accent color map matching authentic ecommerce palettes
const CATEGORY_ACCENT_COLORS: Record<string, string> = {
  fashion: 'text-[#d946ef]', // Vibrant fashion pink
  mobiles: 'text-[#2563eb]', // Tech blue
  electronics: 'text-[#0284c7]', // Cyan blue
  appliances: 'text-[#ea580c]', // Warm amber orange
  home: 'text-[#b45309]', // Teak wood amber
  grocery: 'text-[#059669]', // Fresh leaf green
  beauty: 'text-[#e11d48]', // Rose magenta
  travel: 'text-[#0891b2]', // Sky cyan
  'two-wheelers': 'text-[#4f46e5]', // Deep indigo
};

export const CategoryBar: React.FC<CategoryBarProps> = ({
  selectedCategory,
  onSelectCategory,
  onSelectSubItem
}) => {
  const [activeHoverCatId, setActiveHoverCatId] = useState<string | null>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (catId: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setActiveHoverCatId(catId);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveHoverCatId(null);
    }, 120);
  };

  const activeCategory: CategoryItem | undefined = CATEGORIES.find(
    (c) => c.id === activeHoverCatId
  );

  const accentColor = activeCategory ? (CATEGORY_ACCENT_COLORS[activeCategory.id] || 'text-[#2874f0]') : 'text-[#2874f0]';

  return (
    <>
      {/* Category Navigation Bar Strip */}
      <nav 
        className="bg-white border-b border-gray-200 shadow-xs relative z-30 select-none"
        onMouseLeave={handleMouseLeave}
      >
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between md:justify-around overflow-x-auto hide-scrollbar py-2.5 sm:py-3 gap-2 sm:gap-4">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const isHovered = activeHoverCatId === cat.id;
              const hasColumns = cat.columns && cat.columns.length > 0;

              return (
                <div
                  key={cat.id}
                  className="relative flex-shrink-0 flex flex-col items-center group cursor-pointer px-1.5 py-1"
                  onMouseEnter={() => handleMouseEnter(cat.id)}
                  onClick={() => {
                    onSelectCategory(cat.id);
                    setActiveHoverCatId(null);
                  }}
                >
                  {/* Category Image Circle */}
                  <div className={`relative w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden mb-1.5 p-0.5 transition-all duration-200 ${
                    isSelected || isHovered
                      ? 'ring-2 ring-[#2874f0] shadow-sm scale-105' 
                      : 'group-hover:scale-103'
                  }`}>
                    <img
                      src={cat.iconImage}
                      alt={cat.name}
                      className="w-full h-full object-cover rounded-full"
                      loading="lazy"
                    />
                    {cat.featuredTag && (
                      <span className="absolute bottom-0 inset-x-0 bg-yellow-400 text-gray-950 font-black text-[8px] text-center uppercase tracking-tight py-0.2 leading-tight">
                        {cat.featuredTag.slice(0, 10)}
                      </span>
                    )}
                  </div>

                  {/* Category Label */}
                  <div className="flex items-center gap-0.5">
                    <span className={`text-[11px] sm:text-xs font-semibold tracking-tight transition-colors ${
                      isSelected || isHovered ? 'text-[#2874f0]' : 'text-gray-800 group-hover:text-[#2874f0]'
                    }`}>
                      {cat.name}
                    </span>
                    {hasColumns && (
                      <ChevronDown className={`w-3 h-3 text-gray-400 transition-transform duration-200 hidden sm:block ${
                        isHovered ? 'rotate-180 text-[#2874f0]' : 'group-hover:text-[#2874f0]'
                      }`} />
                    )}
                  </div>

                  {/* Active bottom border indicator on hover */}
                  <span className={`absolute -bottom-2.5 left-2 right-2 h-0.5 transition-all duration-200 ${
                    isSelected || isHovered ? 'bg-[#2874f0]' : 'bg-transparent'
                  }`} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Full-Width 5-Column Mega Menu Dropdown (Desktop/Tablet) */}
        {activeCategory && activeCategory.columns && activeCategory.columns.length > 0 && (
          <div 
            className="hidden md:block absolute top-full left-0 right-0 bg-white border-t border-gray-100 border-b border-gray-200 shadow-2xl z-50 animate-fadeIn"
            onMouseEnter={() => {
              if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
            }}
            onMouseLeave={handleMouseLeave}
          >
            <div className="max-w-7xl mx-auto px-6 py-6">
              
              {/* Category Breadcrumb & View All Header Strip */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Department
                  </span>
                  <span className="text-gray-300">/</span>
                  <span className="text-sm font-extrabold text-gray-900 flex items-center gap-1.5">
                    {activeCategory.name}
                    {activeCategory.featuredTag && (
                      <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded-xs uppercase">
                        {activeCategory.featuredTag}
                      </span>
                    )}
                  </span>
                </div>

                <button
                  onClick={() => {
                    onSelectCategory(activeCategory.id);
                    setActiveHoverCatId(null);
                  }}
                  className="flex items-center gap-1 text-xs font-bold text-[#2874f0] hover:text-blue-800 group"
                >
                  <span>Explore all in {activeCategory.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>

              {/* 5-Column Grid with Structured Sections */}
              <div className="grid grid-cols-5 gap-6">
                {activeCategory.columns.map((column, colIdx) => (
                  <div key={colIdx} className="space-y-5">
                    {column.sections.map((sec, secIdx) => (
                      <div key={secIdx}>
                        {/* Section Heading styled with department accent color */}
                        <h4 className={`text-xs font-extrabold tracking-tight mb-2 uppercase ${accentColor}`}>
                          {sec.heading}
                        </h4>

                        {/* List of Subcategory Items */}
                        <ul className="space-y-1.5">
                          {sec.items.map((item, itemIdx) => (
                            <li key={itemIdx}>
                              <button
                                type="button"
                                onClick={() => {
                                  if (onSelectSubItem) {
                                    onSelectSubItem(item, activeCategory.id);
                                  } else {
                                    onSelectCategory(activeCategory.id);
                                  }
                                  setActiveHoverCatId(null);
                                }}
                                className="text-left text-[12px] text-gray-600 hover:text-gray-950 font-normal hover:font-semibold transition-colors duration-150 leading-snug block w-full truncate"
                                title={item}
                              >
                                {item}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Bottom Assurance Bar inside Mega Menu */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500 bg-gray-50/80 -mx-6 -mb-6 px-6 py-2.5">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 font-medium text-gray-700">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                    100% Genuine Certified Brands
                  </span>
                  <span>•</span>
                  <span>7-Day Replacement Guarantee</span>
                  <span>•</span>
                  <span>Cash on Delivery &amp; UPI Available</span>
                </div>
                <div className="text-[#2874f0] font-semibold">
                  TrendKart Assured Quality Check
                </div>
              </div>

            </div>
          </div>
        )}
      </nav>

      {/* Dimmed Backdrop Overlay when Mega Menu is Active */}
      {activeCategory && activeCategory.columns && activeCategory.columns.length > 0 && (
        <div 
          onClick={() => setActiveHoverCatId(null)}
          className="hidden md:block fixed inset-0 top-[115px] bg-black/35 z-20 backdrop-blur-[0.5px] transition-opacity"
        />
      )}
    </>
  );
};
