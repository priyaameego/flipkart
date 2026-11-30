import React, { useRef, useState, useEffect } from 'react';
import type { DealRail as DealRailType, Product } from '../types';
import { ProductCard } from './ProductCard';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface DealRailProps {
  dealRail: DealRailType;
  wishlistIds: Set<string>;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenQuickView: (product: Product) => void;
  onBuyNow?: (product: Product) => void;
  onViewAll: (category: string) => void;
}

export const DealRail: React.FC<DealRailProps> = ({
  dealRail,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onOpenQuickView,
  onBuyNow,
  onViewAll
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Gentle auto-sliding of deal cards when not hovered
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      if (scrollContainerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 15) {
          scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollContainerRef.current.scrollBy({ left: 260, behavior: 'smooth' });
        }
      }
    }, 3600);
    return () => clearInterval(interval);
  }, [isHovered]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 my-3 sm:my-4">
      <div className="bg-white rounded shadow-xs border border-gray-200 overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Signature Promotional Banner / Deal Spotlight */}
        <div 
          className={`md:w-56 lg:w-64 flex-shrink-0 p-5 flex flex-col justify-between relative overflow-hidden text-white ${dealRail.bannerBg}`}
        >
          <div className="relative z-10">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-yellow-300">
              DISCOUNT CARNIVAL
            </span>
            <h3 className="text-xl lg:text-2xl font-black mt-1 leading-snug">
              {dealRail.bannerTitle}
            </h3>
            <p className="text-xs text-blue-100 mt-1.5 opacity-90">
              {dealRail.bannerSubtitle}
            </p>
          </div>

          <div className="my-4 relative z-10 flex justify-center">
            <img
              src={dealRail.bannerImage}
              alt={dealRail.bannerTitle}
              className="w-32 h-32 object-contain drop-shadow-xl"
            />
          </div>

          <div className="relative z-10">
            <button
              onClick={() => onViewAll(dealRail.id)}
              className="w-full bg-white hover:bg-gray-100 text-[#2874f0] font-bold text-xs py-2 px-3 rounded shadow transition-all flex items-center justify-center gap-1.5"
            >
              <span>VIEW ALL</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Ambient Glow */}
          <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
        </div>

        {/* Right Scrollable Product Rail */}
        <div className="relative flex-1 overflow-hidden p-3 bg-gray-50/50">
          
          {/* Scroll Navigation Chevrons */}
          <button
            onClick={scrollLeft}
            aria-label="Scroll deal products left"
            className="absolute left-1 top-1/2 -translate-y-1/2 w-8 h-16 bg-white/95 hover:bg-white text-gray-700 rounded-r shadow-md z-20 hidden md:flex items-center justify-center border border-gray-200 transition-all hover:scale-105"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={scrollRight}
            aria-label="Scroll deal products right"
            className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-16 bg-white/95 hover:bg-white text-gray-700 rounded-l shadow-md z-20 hidden md:flex items-center justify-center border border-gray-200 transition-all hover:scale-105"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Product Items Horizontal Scroll Container with Auto-Slide on Idle */}
          <div
            ref={scrollContainerRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="flex gap-3 overflow-x-auto hide-scrollbar scroll-smooth py-1 px-1"
          >
            {dealRail.products.map((product) => (
              <div 
                key={product.id} 
                className="w-48 sm:w-56 md:w-60 flex-shrink-0"
              >
                <ProductCard
                  product={product}
                  isWishlisted={wishlistIds.has(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onOpenQuickView={onOpenQuickView}
                  onBuyNow={onBuyNow}
                  dense={true}
                />
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};
