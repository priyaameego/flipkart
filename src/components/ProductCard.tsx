import React, { useState, useMemo, useEffect } from 'react';
import type { Product } from '../types';
import { Star, Heart, ShoppingBag, Eye, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenQuickView: (product: Product) => void;
  onBuyNow?: (product: Product) => void;
  dense?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onOpenQuickView,
  onBuyNow,
  dense: _dense = false
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Compile unique images list for slider
  const images = useMemo(() => {
    const list = [product.image];
    if (product.additionalImages && product.additionalImages.length > 0) {
      for (const img of product.additionalImages) {
        if (img && !list.includes(img)) list.push(img);
      }
    }
    return list;
  }, [product.image, product.additionalImages]);

  // Auto-Slide through multiple angles on card hover
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isHovered && images.length > 1) {
      interval = setInterval(() => {
        setActiveImageIndex((prev) => (prev + 1) % images.length);
      }, 1250);
    } else if (!isHovered) {
      setActiveImageIndex(0);
    }
    return () => clearInterval(interval);
  }, [isHovered, images.length]);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white border border-gray-200 hover:border-gray-300 rounded shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden"
    >
      
      {/* Top Overlay Bar: Badges & Wishlist Action */}
      <div className="absolute top-2.5 inset-x-2.5 flex items-start justify-between z-20 pointer-events-none">
        <div>
          {product.badge && (
            <span className="inline-block px-1.5 py-0.5 text-[10px] font-bold bg-[#388e3c] text-white rounded-xs uppercase tracking-wide shadow-xs">
              {product.badge}
            </span>
          )}
          {product.tag && !product.badge && (
            <span className="inline-block px-1.5 py-0.5 text-[10px] font-semibold bg-rose-50 text-rose-700 rounded-xs shadow-xs border border-rose-200">
              {product.tag}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 pointer-events-auto">
          {images.length > 1 && (
            <span className="text-[10px] font-bold bg-black/60 text-white backdrop-blur-xs px-1.5 py-0.5 rounded shadow-xs opacity-0 group-hover:opacity-100 transition-opacity">
              {activeImageIndex + 1}/{images.length}
            </span>
          )}
          {/* Wishlist Heart */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product);
            }}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`p-1.5 rounded-full transition-transform active:scale-125 shadow-xs ${
              isWishlisted 
                ? 'text-rose-500 bg-white' 
                : 'text-gray-400 hover:text-rose-500 bg-white/90 hover:bg-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Product Image Area with Multi-Angle Auto-Slider on Hover */}
      <div 
        onClick={() => onOpenQuickView(product)}
        className="relative w-full aspect-4/5 bg-slate-50 flex items-center justify-center cursor-pointer overflow-hidden group/slider"
      >
        {/* Render images with smooth cross-fade transition */}
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`${product.title} - view ${idx + 1}`}
            className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-500 ease-in-out ${
              idx === activeImageIndex 
                ? 'opacity-100 z-10 scale-102 transition-transform duration-700' 
                : 'opacity-0 z-0 pointer-events-none'
            }`}
            loading="lazy"
          />
        ))}

        {/* Quick View Hover Pill (Desktop) */}
        <div className="absolute top-2 inset-x-2 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-15">
          <span className="bg-white/95 text-gray-800 text-[10px] font-bold px-2.5 py-0.5 rounded shadow-sm flex items-center gap-1 backdrop-blur-xs border border-gray-200">
            <Eye className="w-3 h-3 text-[#ff3f6c]" /> Quick View
          </span>
        </div>

        {/* Bottom Left Rating Pill with Teal Star */}
        <div className="absolute bottom-2.5 left-2.5 z-20 pointer-events-none group-hover:opacity-0 transition-opacity duration-150">
          <div className="flex items-center gap-1 bg-white/95 backdrop-blur-xs text-gray-900 text-[10px] sm:text-[11px] font-extrabold px-1.5 py-0.5 rounded shadow-xs border border-gray-200/70">
            <span>{product.rating}</span>
            <Star className="w-3 h-3 fill-[#14958f] text-[#14958f]" />
            <span className="text-gray-300 font-normal">|</span>
            <span className="text-[10px] text-gray-600 font-medium">
              {product.ratingCount >= 1000 
                ? `${(product.ratingCount / 1000).toFixed(1)}k` 
                : product.ratingCount}
            </span>
          </div>
        </div>

        {/* Hover Action Overlay: Slide Dots + [ WISHLIST ] + Sizes */}
        <div className="absolute inset-x-2.5 bottom-2 z-25 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col gap-1.5 pointer-events-auto">
          {/* Active Carousel Dots */}
          {images.length > 1 && (
            <div className="flex items-center justify-center gap-1 mb-0.5">
              {images.map((_, idx) => (
                <span
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeImageIndex 
                      ? 'bg-[#ff3f6c] scale-125' 
                      : 'bg-white/80 shadow-xs'
                  }`}
                />
              ))}
            </div>
          )}

          {/* White Wishlist Button (Image 4 exact) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product);
            }}
            className="w-full bg-white hover:bg-gray-50 border border-gray-300 hover:border-gray-800 rounded text-gray-900 text-[11px] font-bold py-1.5 flex items-center justify-center gap-1.5 shadow-sm active:scale-98 transition-all uppercase tracking-wider cursor-pointer"
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-[#ff3f6c] text-[#ff3f6c]' : 'text-gray-700'}`} />
            <span>{isWishlisted ? 'WISHLISTED' : 'WISHLIST'}</span>
          </button>

          {/* Sizes Pill Info (Image 4 exact) */}
          <div className="bg-white/95 backdrop-blur-xs rounded py-1 px-2 text-center border border-gray-200 text-[10px] sm:text-[11px] text-gray-700 font-medium truncate shadow-2xs">
            <span className="text-gray-500 font-normal">Sizes: </span>
            <span className="font-semibold text-gray-900">
              {product.sizes && product.sizes.length > 0 ? product.sizes.join(', ') : 'Onesize'}
            </span>
          </div>
        </div>

        {/* Manual Image Slider Chevrons */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevImage}
              aria-label="Previous view"
              className="absolute left-1.5 top-1/2 -translate-y-1/2 w-6 h-6 bg-white/90 hover:bg-white text-gray-800 rounded-full shadow-md flex items-center justify-center z-25 opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              aria-label="Next view"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-6 h-6 bg-white/90 hover:bg-white text-gray-800 rounded-full shadow-md flex items-center justify-center z-25 opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </>
        )}
      </div>

      {/* Product Details (Matching Image 2 & 3) */}
      <div className="p-3 pt-2.5 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand Name (Bold Black) */}
          <h4 className="text-[14px] font-bold text-gray-900 uppercase tracking-tight truncate leading-tight">
            {product.brand}
          </h4>

          {/* Title / Description */}
          <h3 
            onClick={() => onOpenQuickView(product)}
            className="text-xs text-gray-500 font-normal hover:text-gray-900 line-clamp-1 cursor-pointer mt-0.5 mb-1.5 transition-colors"
            title={product.title}
          >
            {product.title}
          </h3>
        </div>

        <div>
          {/* Price & Discounts: Rs. 1418  Rs. 4849 (71% OFF) */}
          <div className="flex items-baseline flex-wrap gap-1.5 mb-2">
            <span className="text-sm sm:text-[15px] font-bold text-gray-900">
              Rs. {product.price.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-gray-400 line-through">
              Rs. {product.originalPrice.toLocaleString('en-IN')}
            </span>
            <span className="text-xs font-bold text-[#ff905a]">
              ({product.discountPercentage}% OFF)
            </span>
          </div>

          {/* Quick Cart Actions */}
          <div className="grid grid-cols-2 gap-1.5 pt-1.5 border-t border-gray-150">
            <button
              onClick={() => onAddToCart(product)}
              className="w-full py-1 text-xs font-bold text-gray-800 bg-gray-100 hover:bg-[#ff3f6c] hover:text-white rounded transition-colors flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
            >
              <ShoppingBag className="w-3 h-3" />
              <span>Add</span>
            </button>
            <button
              onClick={() => onBuyNow ? onBuyNow(product) : onOpenQuickView(product)}
              className="w-full py-1 text-xs font-bold text-white bg-[#ff3f6c] hover:bg-[#e7335e] rounded shadow-xs transition-colors flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
            >
              <ArrowRight className="w-3 h-3" />
              <span>Buy Now</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
