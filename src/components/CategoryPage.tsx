import React, { useState, useEffect, useMemo } from 'react';
import type { Product } from '../types';
import { ProductCard } from './ProductCard';
import { 
  ChevronDown, 
  Search, 
  SlidersHorizontal, 
  X, 
  Check, 
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface CategoryPageProps {
  categoryId: string;
  categoryTitle?: string;
  subCategory?: string;
  tileId?: string | null;
  products: Product[];
  onBackToHome: () => void;
  wishlistIds: Set<string>;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenQuickView: (product: Product) => void;
  onBuyNow?: (product: Product) => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  categoryId,
  categoryTitle,
  subCategory: _subCategory,
  tileId,
  products,
  onBackToHome,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onOpenQuickView,
  onBuyNow
}) => {
  // Selected subcategories (set)
  const [selectedSubCategories, setSelectedSubCategories] = useState<Set<string>>(new Set());
  const [showCategorySearch, setShowCategorySearch] = useState(false);
  const [categorySearchQuery, setCategorySearchQuery] = useState('');
  
  // Selected brands (set)
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(new Set());
  const [showBrandSearch, setShowBrandSearch] = useState(false);
  const [brandSearchQuery, setBrandSearchQuery] = useState('');

  // Selected colors (set)
  const [selectedColors, setSelectedColors] = useState<Set<string>>(new Set());

  // Price range & discount
  const [priceRange, setPriceRange] = useState<string>('all');
  const [minDiscount, setMinDiscount] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('recommended');
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  
  // Mobile filter drawer state
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [activeMobileFilterTab, setActiveMobileFilterTab] = useState<'categories' | 'brand' | 'price' | 'color' | 'discount'>('categories');

  // Reset filters when tileId or categoryId changes
  useEffect(() => {
    setSelectedSubCategories(new Set());
    setSelectedBrands(new Set());
    setSelectedColors(new Set());
    setPriceRange('all');
    setMinDiscount(0);
    setCategorySearchQuery('');
    setBrandSearchQuery('');
    setShowCategorySearch(false);
    setShowBrandSearch(false);
    setSortBy('recommended');
  }, [tileId, categoryId]);

  // Extract all unique products strictly relevant to this category tile or department
  const categoryProducts = useMemo(() => {
    if (tileId) {
      const tileMatches = products.filter((p) => p.tileId === tileId);
      if (tileMatches.length > 0) return tileMatches;
    }
    if (categoryTitle) {
      const titleMatches = products.filter(
        (p) => 
          p.subCategory?.toLowerCase() === categoryTitle.toLowerCase() ||
          p.title.toLowerCase().includes(categoryTitle.toLowerCase()) ||
          p.category.toLowerCase() === categoryTitle.toLowerCase()
      );
      if (titleMatches.length > 0) return titleMatches;
    }
    if (categoryId && categoryId !== 'all') {
      return products.filter((p) => p.category === categoryId);
    }
    return products;
  }, [tileId, categoryTitle, categoryId, products]);

  // Available subcategories and counts for this specific category
  const subCategoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    categoryProducts.forEach((p) => {
      const sub = p.subCategory || 'General';
      counts[sub] = (counts[sub] || 0) + 1;
    });
    return counts;
  }, [categoryProducts]);

  const availableSubCategories = Object.keys(subCategoryCounts);

  // Available brands and counts
  const brandCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    categoryProducts.forEach((p) => {
      counts[p.brand] = (counts[p.brand] || 0) + 1;
    });
    return counts;
  }, [categoryProducts]);

  const availableBrands = Object.keys(brandCounts);

  // Available color swatch filter options
  const COLOR_OPTIONS = [
    { name: 'Gold', hex: '#d4af37', count: 82 },
    { name: 'Green', hex: '#16a34a', count: 68 },
    { name: 'Pink', hex: '#ec4899', count: 67 },
    { name: 'Blue', hex: '#2563eb', count: 61 },
    { name: 'Black', hex: '#111827', count: 52 },
    { name: 'Purple', hex: '#9333ea', count: 48 },
    { name: 'Red', hex: '#dc2626', count: 44 },
    { name: 'White', hex: '#f8fafc', count: 39 }
  ];

  // Toggle Handlers
  const handleToggleSubCategory = (sub: string) => {
    setSelectedSubCategories((prev) => {
      const next = new Set(prev);
      if (next.has(sub)) next.delete(sub);
      else next.add(sub);
      return next;
    });
  };

  const handleToggleBrand = (brand: string) => {
    setSelectedBrands((prev) => {
      const next = new Set(prev);
      if (next.has(brand)) next.delete(brand);
      else next.add(brand);
      return next;
    });
  };

  const handleToggleColor = (color: string) => {
    setSelectedColors((prev) => {
      const next = new Set(prev);
      if (next.has(color)) next.delete(color);
      else next.add(color);
      return next;
    });
  };

  const handleClearAllFilters = () => {
    setSelectedSubCategories(new Set());
    setSelectedBrands(new Set());
    setSelectedColors(new Set());
    setPriceRange('all');
    setMinDiscount(0);
    setCategorySearchQuery('');
    setBrandSearchQuery('');
  };

  // Filter products strictly based on active controls
  const filtered = useMemo(() => {
    return categoryProducts.filter((p) => {
      // 1. Subcategory filter
      if (selectedSubCategories.size > 0 && p.subCategory) {
        if (!selectedSubCategories.has(p.subCategory)) return false;
      }

      // 2. Brand filter
      if (selectedBrands.size > 0) {
        if (!selectedBrands.has(p.brand)) return false;
      }

      // 3. Discount filter (Minimum percentage discount)
      if (minDiscount > 0 && p.discountPercentage < minDiscount) return false;

      // 4. Price range filter
      if (priceRange === 'under-1000' && p.price > 1000) return false;
      if (priceRange === '1000-2500' && (p.price < 1000 || p.price > 2500)) return false;
      if (priceRange === '2500-5000' && (p.price < 2500 || p.price > 5000)) return false;
      if (priceRange === 'above-5000' && p.price < 5000) return false;

      return true;
    });
  }, [categoryProducts, selectedSubCategories, selectedBrands, minDiscount, priceRange]);

  // Sort filtered products
  const sorted = useMemo(() => {
    const list = [...filtered];
    if (sortBy === 'price-low') return list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') return list.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return list.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'discount') return list.sort((a, b) => b.discountPercentage - a.discountPercentage);
    return list.sort((a, b) => b.ratingCount - a.ratingCount); // Recommended default
  }, [filtered, sortBy]);

  const displayTitle = categoryTitle || (categoryId ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1) : 'Catalog');

  // Total active filter count
  const activeFiltersCount = selectedSubCategories.size + selectedBrands.size + selectedColors.size + (priceRange !== 'all' ? 1 : 0) + (minDiscount > 0 ? 1 : 0);

  return (
    <div className="bg-white min-h-screen text-gray-800 font-sans pb-16">
      
      {/* 1. Top Breadcrumb & Title Bar (Matching Image 2) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 overflow-x-auto whitespace-nowrap">
          <button 
            onClick={onBackToHome}
            className="hover:text-gray-900 transition-colors font-medium cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-gray-900 font-bold capitalize">{displayTitle}</span>
        </nav>

        <div className="mt-2 flex items-baseline gap-2">
          <h1 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight capitalize">
            {displayTitle}
          </h1>
          <span className="text-xs sm:text-sm font-normal text-gray-500">
            - {sorted.length} items
          </span>
        </div>
      </div>

      {/* 2. Top Filter Row & Sort Dropdown (Matching Image 2) */}
      <div className="border-y border-gray-200 bg-white sticky top-16 sm:top-18 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-12">
          
          {/* Left: FILTERS Header & Active Filter Pills */}
          <div className="flex items-center gap-4 sm:gap-6 min-w-0 flex-1">
            <div className="hidden lg:flex items-center justify-between w-60 pr-4 border-r border-gray-200">
              <span className="text-xs font-black uppercase tracking-wider text-gray-900">
                FILTERS
              </span>
              {activeFiltersCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearAllFilters}
                  className="text-xs font-bold text-[#ff3f6c] uppercase hover:underline cursor-pointer"
                >
                  CLEAR ALL
                </button>
              )}
            </div>

            {/* Active Pills with 1-Click Dismiss */}
            <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar py-1">
              {minDiscount > 0 && (
                <button
                  onClick={() => setMinDiscount(0)}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full border border-gray-300 transition-colors flex-shrink-0"
                >
                  <span>{minDiscount}% And Above</span>
                  <X className="w-3 h-3" />
                </button>
              )}

              {Array.from(selectedSubCategories).map((sub) => (
                <button
                  key={sub}
                  onClick={() => handleToggleSubCategory(sub)}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-[#ff3f6c] rounded-full border border-rose-200 font-semibold transition-colors flex-shrink-0"
                >
                  <span>{sub}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}

              {Array.from(selectedBrands).map((brand) => (
                <button
                  key={brand}
                  onClick={() => handleToggleBrand(brand)}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full border border-gray-300 transition-colors flex-shrink-0"
                >
                  <span>{brand}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}

              {priceRange !== 'all' && (
                <button
                  onClick={() => setPriceRange('all')}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full border border-gray-300 transition-colors flex-shrink-0"
                >
                  <span>Price Filter</span>
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Right: Sort Dropdown (Image 2 exact: Sort by : Recommended v) */}
          <div className="relative flex-shrink-0 ml-4">
            <button
              type="button"
              onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded text-xs font-semibold text-gray-800 bg-white hover:border-gray-500 transition-colors cursor-pointer"
            >
              <span className="text-gray-500 font-normal">Sort by :</span>
              <span className="font-bold capitalize">
                {sortBy === 'recommended' && 'Recommended'}
                {sortBy === 'discount' && 'Better Discount'}
                {sortBy === 'price-low' && 'Price: Low to High'}
                {sortBy === 'price-high' && 'Price: High to Low'}
                {sortBy === 'rating' && 'Customer Rating'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-600" />
            </button>

            {sortDropdownOpen && (
              <div className="absolute right-0 top-full mt-1 w-52 bg-white rounded shadow-xl border border-gray-200 py-1.5 z-30 animate-fadeIn">
                {[
                  { id: 'recommended', label: 'Recommended' },
                  { id: 'discount', label: 'Better Discount' },
                  { id: 'price-low', label: 'Price: Low to High' },
                  { id: 'price-high', label: 'Price: High to Low' },
                  { id: 'rating', label: 'Customer Rating' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSortBy(opt.id);
                      setSortDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs transition-colors flex items-center justify-between ${
                      sortBy === opt.id ? 'font-bold text-[#ff3f6c] bg-rose-50/60' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {sortBy === opt.id && <Check className="w-3.5 h-3.5 text-[#ff3f6c]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* 3. Main Body: Sidebar Filters + 4-Column Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 flex gap-6">
        
        {/* Left Sticky Filter Sidebar (Desktop) */}
        <aside className="hidden lg:block w-60 flex-shrink-0 divide-y divide-gray-200 text-xs pr-4">
          
          {/* CATEGORIES Filter with Search (Image 2 exact) */}
          <div className="pb-4">
            <div className="flex items-center justify-between mb-2.5">
              <span className="font-bold uppercase tracking-wider text-gray-900 text-[11px]">
                CATEGORIES
              </span>
              <button 
                type="button"
                onClick={() => setShowCategorySearch(!showCategorySearch)}
                className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 cursor-pointer transition-colors"
                title="Search categories"
              >
                <Search className="w-3 h-3 text-gray-500" />
              </button>
            </div>

            {showCategorySearch && (
              <div className="mb-2.5 relative">
                <input
                  type="text"
                  placeholder="Search category..."
                  value={categorySearchQuery}
                  onChange={(e) => setCategorySearchQuery(e.target.value)}
                  className="w-full text-xs px-2.5 py-1.5 border border-gray-300 rounded focus:border-[#ff3f6c] focus:outline-none"
                />
                {categorySearchQuery && (
                  <button 
                    onClick={() => setCategorySearchQuery('')}
                    className="absolute right-2 top-2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {availableSubCategories
                .filter((sub) => sub.toLowerCase().includes(categorySearchQuery.toLowerCase()))
                .map((sub) => {
                  const isChecked = selectedSubCategories.has(sub);
                  return (
                    <label key={sub} className="flex items-center gap-2.5 cursor-pointer select-none group">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggleSubCategory(sub)}
                        className="w-3.5 h-3.5 text-[#ff3f6c] rounded border-gray-300 focus:ring-[#ff3f6c] cursor-pointer"
                      />
                      <span className={`flex-1 truncate ${isChecked ? 'font-bold text-gray-900' : 'text-gray-700 group-hover:text-gray-900'}`}>
                        {sub}
                      </span>
                      <span className="text-[10px] text-gray-400">
                        ({subCategoryCounts[sub]})
                      </span>
                    </label>
                  );
                })}
            </div>
          </div>

          {/* BRAND Filter with Search (Image 2 exact) */}
          <div className="py-4">
            <div className="flex items-center justify-between mb-2.5">
              <span className="font-bold uppercase tracking-wider text-gray-900 text-[11px]">
                BRAND
              </span>
              <button 
                type="button"
                onClick={() => setShowBrandSearch(!showBrandSearch)}
                className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 cursor-pointer transition-colors"
                title="Search brands"
              >
                <Search className="w-3 h-3 text-gray-500" />
              </button>
            </div>

            {showBrandSearch && (
              <div className="mb-2.5 relative">
                <input
                  type="text"
                  placeholder="Search brand..."
                  value={brandSearchQuery}
                  onChange={(e) => setBrandSearchQuery(e.target.value)}
                  className="w-full text-xs px-2.5 py-1.5 border border-gray-300 rounded focus:border-[#ff3f6c] focus:outline-none"
                />
                {brandSearchQuery && (
                  <button 
                    onClick={() => setBrandSearchQuery('')}
                    className="absolute right-2 top-2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {availableBrands
                .filter((brand) => brand.toLowerCase().includes(brandSearchQuery.toLowerCase()))
                .map((brand) => {
                const isChecked = selectedBrands.has(brand);
                return (
                  <label key={brand} className="flex items-center gap-2.5 cursor-pointer select-none group">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleToggleBrand(brand)}
                      className="w-3.5 h-3.5 text-[#ff3f6c] rounded border-gray-300 focus:ring-[#ff3f6c] cursor-pointer"
                    />
                    <span className={`flex-1 truncate uppercase ${isChecked ? 'font-bold text-gray-900' : 'text-gray-700 group-hover:text-gray-900'}`}>
                      {brand}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      ({brandCounts[brand]})
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* PRICE Filter (Image 3 exact) */}
          <div className="py-4">
            <span className="font-bold uppercase tracking-wider text-gray-900 text-[11px] block mb-2.5">
              PRICE
            </span>
            <div className="space-y-2">
              {[
                { id: 'all', label: 'All Prices' },
                { id: 'under-1000', label: 'Under Rs. 1000' },
                { id: '1000-2500', label: 'Rs. 1000 to Rs. 2500' },
                { id: '2500-5000', label: 'Rs. 2500 to Rs. 5000' },
                { id: 'above-5000', label: 'Above Rs. 5000' }
              ].map((range) => (
                <label key={range.id} className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="radio"
                    name="priceRangeDesktop"
                    checked={priceRange === range.id}
                    onChange={() => setPriceRange(range.id)}
                    className="w-3.5 h-3.5 text-[#ff3f6c] border-gray-300 focus:ring-[#ff3f6c] cursor-pointer"
                  />
                  <span className={priceRange === range.id ? 'font-bold text-gray-900' : 'text-gray-700'}>
                    {range.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* COLOR Filter (Image 3 exact with Swatches) */}
          <div className="py-4">
            <span className="font-bold uppercase tracking-wider text-gray-900 text-[11px] block mb-2.5">
              COLOR
            </span>
            <div className="space-y-2">
              {COLOR_OPTIONS.map((col) => {
                const isChecked = selectedColors.has(col.name);
                return (
                  <label key={col.name} className="flex items-center gap-2.5 cursor-pointer select-none group">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleToggleColor(col.name)}
                      className="w-3.5 h-3.5 text-[#ff3f6c] rounded border-gray-300 focus:ring-[#ff3f6c] cursor-pointer"
                    />
                    <span 
                      className="w-3.5 h-3.5 rounded-full border border-gray-300 shadow-2xs flex-shrink-0"
                      style={{ backgroundColor: col.hex }}
                    />
                    <span className={`flex-1 ${isChecked ? 'font-bold text-gray-900' : 'text-gray-700 group-hover:text-gray-900'}`}>
                      {col.name}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      ({col.count})
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* DISCOUNT RANGE Filter (Image 4 exact) */}
          <div className="py-4">
            <span className="font-bold uppercase tracking-wider text-gray-900 text-[11px] block mb-2.5">
              DISCOUNT RANGE
            </span>
            <div className="space-y-2">
              {[
                { val: 10, label: '10% and above' },
                { val: 20, label: '20% and above' },
                { val: 30, label: '30% and above' },
                { val: 40, label: '40% and above' },
                { val: 50, label: '50% and above' },
                { val: 60, label: '60% and above' }
              ].map((disc) => (
                <label key={disc.val} className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="radio"
                    name="discountRangeDesktop"
                    checked={minDiscount === disc.val}
                    onChange={() => setMinDiscount(disc.val)}
                    className="w-3.5 h-3.5 text-[#ff3f6c] border-gray-300 focus:ring-[#ff3f6c] cursor-pointer"
                  />
                  <span className={minDiscount === disc.val ? 'font-bold text-gray-900' : 'text-gray-700'}>
                    {disc.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

        </aside>

        {/* Right Product Grid Area */}
        <div className="flex-1 min-w-0">
          
          {sorted.length > 0 ? (
            <>
              {/* 4-Column Responsive Product Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
                {sorted.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    isWishlisted={wishlistIds.has(prod.id)}
                    onToggleWishlist={onToggleWishlist}
                    onAddToCart={onAddToCart}
                    onOpenQuickView={onOpenQuickView}
                    onBuyNow={onBuyNow}
                  />
                ))}
              </div>

              {/* Pagination Bar (Matching Image 4 exact) */}
              <div className="mt-12 mb-6 pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <button
                    disabled
                    className="px-3 py-1.5 border border-gray-200 rounded text-gray-400 font-semibold cursor-not-allowed bg-gray-50"
                  >
                    Page 1
                  </button>
                  <button
                    disabled
                    className="px-3 py-1.5 border border-gray-200 rounded text-gray-400 font-semibold cursor-not-allowed bg-gray-50 flex items-center gap-1"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>
                </div>

                <div className="font-bold text-gray-700">
                  Page 1 of {Math.max(1, Math.ceil(sorted.length / 12))}
                </div>

                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="px-4 py-1.5 border border-gray-300 hover:border-gray-900 rounded font-bold text-gray-800 transition-colors cursor-pointer flex items-center gap-1"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          ) : (
            <div className="py-20 text-center bg-gray-50 rounded border border-gray-200 my-6">
              <h3 className="text-base font-bold text-gray-800">No matching products found</h3>
              <p className="text-xs text-gray-500 mt-1">Try clearing some filters or searching for another style.</p>
              <button
                onClick={handleClearAllFilters}
                className="mt-4 px-4 py-2 bg-[#ff3f6c] text-white text-xs font-bold rounded shadow-xs uppercase tracking-wider"
              >
                Clear All Filters
              </button>
            </div>
          )}

        </div>

      </div>

      {/* 4. Mobile Floating Filter / Sort Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-gray-200 shadow-2xl z-40 flex items-center h-12 divide-x divide-gray-200 text-xs font-bold uppercase tracking-wider">
        <button
          onClick={() => setSortDropdownOpen(true)}
          className="flex-1 h-full flex items-center justify-center gap-1.5 text-gray-800 hover:bg-gray-50"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>SORT</span>
        </button>
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="flex-1 h-full flex items-center justify-center gap-1.5 text-[#ff3f6c] hover:bg-rose-50"
        >
          <span>FILTER ({activeFiltersCount})</span>
        </button>
      </div>

      {/* 5. Mobile Filter Drawer Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white">
          <div className="h-14 border-b border-gray-200 px-4 flex items-center justify-between">
            <span className="font-bold text-sm uppercase tracking-wide">FILTERS</span>
            <div className="flex items-center gap-3">
              {activeFiltersCount > 0 && (
                <button
                  onClick={handleClearAllFilters}
                  className="text-xs font-bold text-[#ff3f6c] uppercase"
                >
                  CLEAR ALL
                </button>
              )}
              <button onClick={() => setMobileFilterOpen(false)} className="p-1">
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>

          <div className="flex-1 flex overflow-hidden">
            {/* Tabs Sidebar */}
            <div className="w-32 bg-gray-50 border-r border-gray-200 text-xs divide-y divide-gray-200">
              {[
                { id: 'categories', label: 'Categories' },
                { id: 'brand', label: 'Brand' },
                { id: 'price', label: 'Price' },
                { id: 'color', label: 'Color' },
                { id: 'discount', label: 'Discount' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveMobileFilterTab(tab.id as any)}
                  className={`w-full text-left p-3 font-semibold transition-colors ${
                    activeMobileFilterTab === tab.id ? 'bg-white text-[#ff3f6c] font-bold border-l-3 border-[#ff3f6c]' : 'text-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 p-4 overflow-y-auto text-xs">
              {activeMobileFilterTab === 'categories' && (
                <div className="space-y-3">
                  {availableSubCategories.map((sub) => (
                    <label key={sub} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedSubCategories.has(sub)}
                        onChange={() => handleToggleSubCategory(sub)}
                        className="w-4 h-4 text-[#ff3f6c] rounded"
                      />
                      <span className="text-sm text-gray-800">{sub}</span>
                    </label>
                  ))}
                </div>
              )}

              {activeMobileFilterTab === 'brand' && (
                <div className="space-y-3">
                  {availableBrands.map((brand) => (
                    <label key={brand} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrands.has(brand)}
                        onChange={() => handleToggleBrand(brand)}
                        className="w-4 h-4 text-[#ff3f6c] rounded"
                      />
                      <span className="text-sm text-gray-800 uppercase">{brand}</span>
                    </label>
                  ))}
                </div>
              )}

              {activeMobileFilterTab === 'price' && (
                <div className="space-y-3">
                  {[
                    { id: 'all', label: 'All Prices' },
                    { id: 'under-1000', label: 'Under Rs. 1000' },
                    { id: '1000-2500', label: 'Rs. 1000 to Rs. 2500' },
                    { id: '2500-5000', label: 'Rs. 2500 to Rs. 5000' },
                    { id: 'above-5000', label: 'Above Rs. 5000' }
                  ].map((range) => (
                    <label key={range.id} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="priceRangeMob"
                        checked={priceRange === range.id}
                        onChange={() => setPriceRange(range.id)}
                        className="w-4 h-4 text-[#ff3f6c]"
                      />
                      <span className="text-sm text-gray-800">{range.label}</span>
                    </label>
                  ))}
                </div>
              )}

              {activeMobileFilterTab === 'color' && (
                <div className="space-y-3">
                  {COLOR_OPTIONS.map((col) => (
                    <label key={col.name} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedColors.has(col.name)}
                        onChange={() => handleToggleColor(col.name)}
                        className="w-4 h-4 text-[#ff3f6c] rounded"
                      />
                      <span 
                        className="w-4 h-4 rounded-full border border-gray-300 shadow-2xs"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span className="text-sm text-gray-800">{col.name}</span>
                    </label>
                  ))}
                </div>
              )}

              {activeMobileFilterTab === 'discount' && (
                <div className="space-y-3">
                  {[10, 20, 30, 40, 50, 60].map((d) => (
                    <label key={d} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="discMob"
                        checked={minDiscount === d}
                        onChange={() => setMinDiscount(d)}
                        className="w-4 h-4 text-[#ff3f6c]"
                      />
                      <span className="text-sm text-gray-800">{d}% and above</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="h-14 border-t border-gray-200 px-4 flex items-center justify-between bg-white">
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="text-xs font-bold text-gray-600"
            >
              CLOSE
            </button>
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="px-6 py-2.5 bg-[#ff3f6c] text-white font-bold text-xs rounded uppercase tracking-wider"
            >
              APPLY FILTERS
            </button>
          </div>
        </div>
      )}

    </div>
  );
};