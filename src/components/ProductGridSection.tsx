import React, { useState, useEffect } from 'react';
import type { Product } from '../types';
import { ProductCard } from './ProductCard';
import { Clock, Filter, SlidersHorizontal } from 'lucide-react';

interface ProductGridSectionProps {
  products: Product[];
  selectedCategory: string | null;
  onSelectCategory: (catId: string) => void;
  wishlistIds: Set<string>;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenQuickView: (product: Product) => void;
  onBuyNow?: (product: Product) => void;
  searchQuery: string;
}

export const ProductGridSection: React.FC<ProductGridSectionProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onOpenQuickView,
  onBuyNow,
  searchQuery
}) => {
  // Deal timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 42, seconds: 18 });
  const [sortBy, setSortBy] = useState<'popularity' | 'price-low' | 'price-high' | 'rating'>('popularity');
  const [filterAssuredOnly, setFilterAssuredOnly] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Filter products by selected category and search query
  let filtered = products;

  if (selectedCategory && selectedCategory !== 'all') {
    filtered = filtered.filter((p) => p.category === selectedCategory);
  }

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  if (filterAssuredOnly) {
    filtered = filtered.filter((p) => p.fAssured);
  }

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return b.ratingCount - a.ratingCount; // Popularity default
  });

  const categoriesList = [
    { id: 'all', label: 'All Products' },
    { id: 'mobiles', label: 'Mobiles' },
    { id: 'electronics', label: 'Electronics' },
    { id: 'appliances', label: 'Appliances' },
    { id: 'fashion', label: 'Fashion' },
    { id: 'home', label: 'Home & Living' },
    { id: 'grocery', label: 'Daily Staples' },
  ];

  return (
    <section className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 my-4">
      {/* Header Bar: Deals of the Day + Timer + Sort */}
      <div className="bg-white rounded-t shadow-xs border border-gray-200 p-4 border-b-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-gray-100">
          
          {/* Title & Countdown */}
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-lg sm:text-xl font-black text-gray-900 tracking-tight">
              {searchQuery ? `Search Results for "${searchQuery}"` : "Deals of the Day & Trending"}
            </h2>

            {/* Countdown Badge */}
            {!searchQuery && (
              <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-200 text-rose-700 px-2.5 py-1 rounded text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                <span>Ends in</span>
                <span className="font-mono bg-rose-600 text-white px-1 rounded text-[11px]">
                  {String(timeLeft.hours).padStart(2, '0')}h : {String(timeLeft.minutes).padStart(2, '0')}m : {String(timeLeft.seconds).padStart(2, '0')}s
                </span>
              </div>
            )}
          </div>

          {/* Controls: F-Assured Filter & Sort */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Trend Assured Checkbox Toggle */}
            <label className="flex items-center gap-1.5 cursor-pointer select-none text-xs text-gray-700 bg-gray-50 border border-gray-200 px-2.5 py-1.5 rounded hover:bg-gray-100 transition-colors">
              <input
                type="checkbox"
                checked={filterAssuredOnly}
                onChange={(e) => setFilterAssuredOnly(e.target.checked)}
                className="w-3.5 h-3.5 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
              />
              <span className="font-bold text-[#2874f0]">✓</span>
              <span className="font-semibold text-gray-800">Trend Assured</span>
            </label>

            {/* Sort Selector */}
            <div className="flex items-center gap-1 text-xs">
              <SlidersHorizontal className="w-3.5 h-3.5 text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="border border-gray-200 rounded px-2 py-1.5 text-xs text-gray-700 bg-white font-medium focus:outline-none focus:border-blue-500"
              >
                <option value="popularity">Sort: Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
              </select>
            </div>
          </div>

        </div>

        {/* Category Pills Filter Strip */}
        <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pt-3">
          <Filter className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
          {categoriesList.map((cat) => {
            const isActive = (selectedCategory || 'all') === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id === 'all' ? '' : cat.id)}
                className={`px-3 py-1 text-xs rounded-full font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#2874f0] text-white shadow-xs'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid Area */}
      <div className="bg-white rounded-b shadow-xs border border-gray-200 p-3 sm:p-4 border-t-0">
        {sorted.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {sorted.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.has(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onOpenQuickView={onOpenQuickView}
                onBuyNow={onBuyNow}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-sm text-gray-500 mb-2">No products found matching your current filter criteria.</p>
            <button
              onClick={() => {
                onSelectCategory('');
                setFilterAssuredOnly(false);
              }}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
