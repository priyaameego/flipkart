import React from 'react';
import { SHOP_BY_CATEGORY_TILES } from '../data/mockData';
import { ChevronRight } from 'lucide-react';
import type { ShopByCategoryTile } from '../types';

interface ShopByCategorySectionProps {
  onSelectCategoryTile: (tile: ShopByCategoryTile) => void;
}

export const ShopByCategorySection: React.FC<ShopByCategorySectionProps> = ({
  onSelectCategoryTile
}) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
      {/* Bold Section Title (Matching Reference Images 2 & 3) */}
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-wider uppercase font-sans">
          SHOP BY CATEGORY
        </h2>
        <div className="w-16 h-1 bg-gray-900 mx-auto mt-2 rounded-full" />
      </div>

      {/* 6-Column Responsive Category Grid (Matching Images 2 & 3) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
        {SHOP_BY_CATEGORY_TILES.map((tile) => (
          <div
            key={tile.id}
            onClick={() => onSelectCategoryTile(tile)}
            className="group cursor-pointer bg-gradient-to-b from-slate-300 via-slate-100 to-slate-400 p-[2px] rounded-xs shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
          >
            <div className="bg-white flex flex-col h-full rounded-[2px] overflow-hidden">
              {/* Square/Portrait Lifestyle Image Area */}
              <div className="relative aspect-4/5 w-full overflow-hidden bg-slate-100">
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
                  loading="lazy"
                />
              </div>

              {/* Bottom Metallic Gradient Caption Box (Matching Images 2 & 3) */}
              <div className="p-2.5 sm:p-3 text-center bg-gradient-to-b from-slate-100 via-slate-50 to-slate-200 flex-1 flex flex-col justify-between border-t border-slate-300/80">
                <div>
                  <h3 className="text-xs sm:text-[13px] font-bold text-gray-900 group-hover:text-blue-700 transition-colors line-clamp-1">
                    {tile.title}
                  </h3>
                  <div className="text-xs sm:text-sm font-black text-gray-950 mt-0.5 uppercase tracking-tight">
                    {tile.discount}
                  </div>
                </div>

                <div className="mt-1.5 text-[11px] font-bold text-gray-800 group-hover:text-blue-700 flex items-center justify-center gap-0.5">
                  <span>Shop Now</span>
                  <ChevronRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
