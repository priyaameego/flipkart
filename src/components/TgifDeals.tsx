import React from 'react';
import { TGIF_DEALS } from '../data/mockData';
import type { TgifDeal } from '../types';

interface TgifDealsProps {
  onSelectDeal: (deal: TgifDeal) => void;
}

export const TgifDeals: React.FC<TgifDealsProps> = ({ onSelectDeal }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">
      {/* Metallic Chrome Header Banner (Matching Reference Image 1) */}
      <div className="relative py-4 mb-4 text-center overflow-hidden rounded bg-gradient-to-r from-slate-200 via-blue-50 to-slate-200 border border-slate-300/60 shadow-xs">
        <div className="relative z-10 flex flex-col items-center justify-center">
          <div className="text-[10px] sm:text-xs font-bold text-gray-600 uppercase tracking-widest">
            Special Friday Festive Carnival
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-wider text-slate-800 uppercase drop-shadow-sm font-sans">
            TGIF DEALS
          </h2>
          <div className="text-[11px] sm:text-xs font-semibold text-blue-700 mt-0.5">
            Extra 10% Instant Discount With HDFC &amp; SBI Credit Cards
          </div>
        </div>
        {/* Subtle metallic lens flare */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
      </div>

      {/* 6-Card Rail / Grid (Matching Reference Image 1) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {TGIF_DEALS.map((deal) => (
          <div
            key={deal.id}
            onClick={() => onSelectDeal(deal)}
            className="group cursor-pointer bg-white rounded-md border border-gray-250 hover:border-gray-400 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden"
          >
            {/* Image Area with Bottom Gradient Overlay */}
            <div className="relative h-44 sm:h-48 md:h-52 w-full overflow-hidden bg-gray-100">
              <img
                src={deal.image}
                alt={deal.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />

              {/* Translucent Bottom Gradient Overlay with Discount & Title (Matching Image 1) */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-2.5 pt-6 text-white">
                <div className="text-xs sm:text-[13px] font-black uppercase tracking-tight text-white leading-tight">
                  {deal.discount}
                </div>
                <div className="text-[10px] sm:text-[11px] text-gray-200 font-medium truncate mt-0.5">
                  {deal.title}
                </div>
              </div>
            </div>

            {/* Bottom Brand Strip (Matching Image 1) */}
            <div className="p-2 sm:p-2.5 bg-white border-t border-gray-200 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-1.5 truncate text-gray-900 font-extrabold text-[10px] sm:text-[11px]">
                <span>{deal.brands[0]}</span>
                {deal.brands[1] && (
                  <>
                    <span className="text-gray-300 font-normal">|</span>
                    <span className="text-gray-700 font-bold">{deal.brands[1]}</span>
                  </>
                )}
              </div>
              <span className="text-[9px] font-extrabold text-blue-700 bg-blue-50 border border-blue-100 px-1.5 py-0.5 rounded flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors">
                + More
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
