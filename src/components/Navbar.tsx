import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  ShoppingBag, 
  User, 
  Heart, 
  ChevronDown, 
  MapPin, 
  X, 
  Package, 
  HelpCircle, 
  TrendingUp, 
  Menu,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  LogOut,
  LogIn,
  Sparkles
} from 'lucide-react';
import type { Product, CategoryItem } from '../types';
import { PINCODES, CATEGORIES } from '../data/mockData';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  selectedCategory: string | null;
  onSelectCategory: (catId: string) => void;
  onSelectSubItem: (item: string, categoryId: string) => void;
  searchQuery: string;
  onSearch: (query: string) => void;
  selectedPincode: string;
  onChangePincode: (pin: string) => void;
  products: Product[];
  onOpenProduct: (product: Product) => void;
  userName?: string;
  isLoggedIn?: boolean;
  onLogout?: () => void;
  onOpenLogin?: () => void;
  onOpenAdmin?: () => void;
}

// Short clean uppercase display labels for top navbar
const SHORT_NAV_NAMES: Record<string, string> = {
  mobiles: 'MOBILES',
  fashion: 'FASHION',
  electronics: 'ELECTRONICS',
  appliances: 'APPLIANCES',
  home: 'HOME',
  beauty: 'BEAUTY',
  grocery: 'GROCERY',
};

// Department accent colors matching high-end Indian ecommerce
const DEPARTMENT_ACCENT_COLORS: Record<string, { text: string; border: string }> = {
  mobiles: { text: 'text-[#2563eb]', border: 'border-[#2563eb]' },
  electronics: { text: 'text-[#0284c7]', border: 'border-[#0284c7]' },
  fashion: { text: 'text-[#d946ef]', border: 'border-[#d946ef]' }, // Vibrant fashion pink
  appliances: { text: 'text-[#ea580c]', border: 'border-[#ea580c]' },
  home: { text: 'text-[#b45309]', border: 'border-[#b45309]' },
  grocery: { text: 'text-[#059669]', border: 'border-[#059669]' },
  beauty: { text: 'text-[#e11d48]', border: 'border-[#e11d48]' },
  travel: { text: 'text-[#0891b2]', border: 'border-[#0891b2]' },
  'two-wheelers': { text: 'text-[#4f46e5]', border: 'border-[#4f46e5]' }
};

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  selectedCategory,
  onSelectCategory,
  onSelectSubItem,
  searchQuery,
  onSearch,
  selectedPincode,
  onChangePincode,
  products,
  onOpenProduct,
  userName = 'Priya',
  isLoggedIn = false,
  onLogout,
  onOpenLogin,
  onOpenAdmin
}) => {
  const [internalSearch, setInternalSearch] = useState(searchQuery);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeHoverCatId, setActiveHoverCatId] = useState<string | null>(null);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const [showPincodeModal, setShowPincodeModal] = useState(false);
  const [customPinInput, setCustomPinInput] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState<string | null>(null);

  const searchRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setInternalSearch(searchQuery);
  }, [searchQuery]);

  // Click outside to dismiss search suggestions
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInternalSearch(e.target.value);
    onSearch(e.target.value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(internalSearch);
    setIsSearchFocused(false);
  };

  const handleCatMouseEnter = (catId: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setActiveHoverCatId(catId);
  };

  const handleCatMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveHoverCatId(null);
    }, 120);
  };

  const activeCategory: CategoryItem | undefined = CATEGORIES.find(
    (c) => c.id === activeHoverCatId
  );

  const accentStyles = activeCategory 
    ? (DEPARTMENT_ACCENT_COLORS[activeCategory.id] || { text: 'text-[#2874f0]', border: 'border-[#2874f0]' })
    : { text: 'text-[#2874f0]', border: 'border-[#2874f0]' };

  const currentPinInfo = PINCODES.find((p) => p.code === selectedPincode) || PINCODES[0];

  const filteredSuggestions = internalSearch.trim()
    ? products
        .filter((p) =>
          p.title.toLowerCase().includes(internalSearch.toLowerCase()) ||
          p.brand.toLowerCase().includes(internalSearch.toLowerCase()) ||
          p.category.toLowerCase().includes(internalSearch.toLowerCase())
        )
        .slice(0, 5)
    : [];

  return (
    <>
      {/* Top Value Assurance Strip */}
      <div className="bg-[#1e293b] text-gray-200 text-[11px] py-1 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-bold text-amber-400">BIG BILLION FEST LIVE:</span>
            <span>Up to 80% Off on Top Brands + Instant 10% HDFC &amp; SBI Bank Discount</span>
          </div>
          <div className="flex items-center gap-4 text-gray-300">
            <button 
              onClick={() => setShowPincodeModal(true)}
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <MapPin className="w-3 h-3 text-amber-400" />
              <span>Deliver to <strong>{currentPinInfo.city} - {selectedPincode}</strong></span>
              <span className="text-[10px] text-amber-300 underline ml-1">Change</span>
            </button>
            <span>•</span>
            <a href="#orders" className="hover:text-white">Track Order</a>
            <span>•</span>
            <a href="#help" className="hover:text-white">24x7 Help</a>
            {onOpenAdmin && (
              <>
                <span>•</span>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="text-amber-300 hover:text-white font-bold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  <span>Seller Hub / Add Products</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Integrated Top Navbar */}
      <nav 
        className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-xs transition-all select-none w-full"
        onMouseLeave={handleCatMouseLeave}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18 gap-2 sm:gap-4 lg:gap-5 w-full">
            
            {/* Left: Mobile Toggle & Brand Logo */}
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-1.5 hover:bg-gray-100 rounded text-gray-800"
                aria-label="Open navigation menu"
              >
                <Menu className="w-6 h-6" />
              </button>

              <div 
                onClick={() => {
                  onSearch('');
                  onSelectCategory('');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center gap-2 cursor-pointer group"
              >
                {/* Brand Badge */}
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded bg-[#2874f0] flex items-center justify-center text-white font-black italic text-base sm:text-lg shadow-sm">
                  T
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-lg sm:text-xl font-black italic tracking-tight font-sans text-[#2874f0]">
                    TrendKart
                  </span>
                  <div className="flex items-center gap-1 text-[10px] italic font-semibold text-gray-500">
                    <span>Explore</span>
                    <span className="text-amber-500 font-bold">Plus</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Center-Left: Pure Text Department Categories (NO CIRCLES, Concise 1-Word Links) */}
            <div className="hidden md:flex items-center h-full flex-shrink space-x-0.5 lg:space-x-1 xl:space-x-2">
              {CATEGORIES.slice(0, 7).map((cat, idx) => {
                const isSelected = selectedCategory === cat.id;
                const isHovered = activeHoverCatId === cat.id;
                const accent = DEPARTMENT_ACCENT_COLORS[cat.id] || { text: 'text-[#2874f0]', border: 'border-[#2874f0]' };
                const shortName = SHORT_NAV_NAMES[cat.id] || cat.name.toUpperCase();

                // On screens < 1280px, show 5 core categories so Bag NEVER gets cut off!
                const responsiveVisibility = idx >= 5 ? 'hidden xl:flex' : 'flex';

                return (
                  <div
                    key={cat.id}
                    className={`relative h-full items-center cursor-pointer px-1.5 lg:px-2 xl:px-2.5 ${responsiveVisibility}`}
                    onMouseEnter={() => handleCatMouseEnter(cat.id)}
                    onClick={() => {
                      onSelectCategory(cat.id);
                      setActiveHoverCatId(null);
                    }}
                  >
                    <span className={`text-[11px] lg:text-[12px] xl:text-[13px] font-bold tracking-wider uppercase transition-colors whitespace-nowrap ${
                      isSelected || isHovered
                        ? `${accent.text}`
                        : 'text-[#282c3f] hover:text-gray-950'
                    }`}>
                      {shortName}
                    </span>

                    {/* Department Tag */}
                    {cat.id === 'fashion' && (
                      <span className="absolute top-2 right-0 text-[7px] font-black text-rose-600 bg-rose-50 px-0.5 rounded-xs uppercase leading-tight">
                        50%
                      </span>
                    )}
                    {cat.id === 'mobiles' && (
                      <span className="absolute top-2 right-0 text-[7px] font-black text-blue-600 bg-blue-50 px-0.5 rounded-xs uppercase leading-tight">
                        NEW
                      </span>
                    )}

                    {/* Bottom Border Active Indicator */}
                    <span className={`absolute bottom-0 inset-x-1.5 h-[3px] rounded-t-sm transition-all duration-200 ${
                      isSelected || isHovered ? `${accent.border.replace('border', 'bg')}` : 'bg-transparent'
                    }`} />
                  </div>
                );
              })}
            </div>

            {/* Center-Right: Search Input Bar */}
            <div ref={searchRef} className="relative flex-1 min-w-[140px] max-w-[200px] sm:max-w-[240px] lg:max-w-xs xl:max-w-sm">
              <form onSubmit={handleSearchSubmit} className="relative">
                <div className="flex items-center bg-[#f5f5f6] hover:bg-gray-150 focus-within:bg-white rounded-xs border border-transparent focus-within:border-gray-300 focus-within:shadow-xs transition-all h-9 sm:h-10 px-3">
                  <Search className="w-4 h-4 text-gray-500 mr-2 flex-shrink-0" />
                  <input
                    type="text"
                    value={internalSearch}
                    onChange={handleSearchChange}
                    onFocus={() => setIsSearchFocused(true)}
                    placeholder="Search for products, brands and more"
                    className="w-full text-xs sm:text-[13px] text-gray-900 placeholder-gray-500 bg-transparent outline-none"
                  />
                  {internalSearch && (
                    <button
                      type="button"
                      onClick={() => { setInternalSearch(''); onSearch(''); }}
                      className="p-1 text-gray-400 hover:text-gray-700"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </form>

              {/* Autocomplete Dropdown */}
              {isSearchFocused && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white text-gray-800 rounded-sm shadow-2xl border border-gray-200 z-50 overflow-hidden animate-fadeIn">
                  {filteredSuggestions.length > 0 ? (
                    <div>
                      <div className="px-3 py-1.5 bg-gray-50 text-[11px] font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-blue-500" />
                        Popular Products Matching "{internalSearch}"
                      </div>
                      {filteredSuggestions.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => {
                            onOpenProduct(product);
                            setIsSearchFocused(false);
                          }}
                          className="flex items-center justify-between px-3 py-2.5 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={product.image}
                              alt={product.title}
                              className="w-8 h-8 object-contain rounded bg-white flex-shrink-0"
                            />
                            <div className="truncate">
                              <p className="text-xs sm:text-sm font-medium text-gray-800 truncate">
                                {product.title}
                              </p>
                              <span className="text-[11px] text-gray-500">
                                in {product.category} • {product.brand}
                              </span>
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0 ml-2">
                            <span className="text-xs sm:text-sm font-bold text-gray-900">
                              ₹{product.price.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : internalSearch.trim() ? (
                    <div className="p-4 text-center text-sm text-gray-500">
                      No products found for "{internalSearch}". Try searching for 'iPhone', 'Sony', or 'Samsung'.
                    </div>
                  ) : (
                    <div className="p-3">
                      <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Trending Searches
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {['iPhone 15', 'Galaxy S24', 'Sony Headphones', 'Inverter AC', 'Running Shoes', 'Smart TV'].map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => {
                              setInternalSearch(item);
                              onSearch(item);
                              setIsSearchFocused(false);
                            }}
                            className="px-2.5 py-1 text-xs bg-gray-100 hover:bg-blue-50 hover:text-blue-600 rounded text-gray-700 transition-colors"
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Side Actions: Profile, Wishlist, Bag (Exactly matching Reference Image 2!) */}
            <div className="flex items-center gap-3 sm:gap-6 flex-shrink-0">
              
              {/* Profile Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setShowAccountDropdown(true)}
                onMouseLeave={() => setShowAccountDropdown(false)}
              >
                <button
                  onClick={() => {
                    if (!isLoggedIn && onOpenLogin) {
                      onOpenLogin();
                    } else {
                      setShowAccountDropdown(!showAccountDropdown);
                    }
                  }}
                  className="flex flex-col items-center justify-center text-gray-700 hover:text-[#2874f0] transition-colors group py-1"
                >
                  <User className="w-5 h-5 text-gray-700 group-hover:text-[#2874f0]" />
                  <span className="text-[11px] font-bold mt-0.5 tracking-tight">
                    {isLoggedIn ? (userName.split(' ')[0] || 'Profile') : 'Profile'}
                  </span>
                </button>

                {showAccountDropdown && (
                  <div className="absolute right-0 top-full pt-1 w-64 z-50 animate-fadeIn">
                    <div className="bg-white text-gray-800 rounded-sm shadow-2xl border border-gray-150 py-2">
                      <div className="px-4 py-2.5 border-b border-gray-100 bg-gray-50/50">
                        <div className="text-xs font-bold text-gray-900">
                          {isLoggedIn ? `Welcome, ${userName}` : 'Welcome, Guest'}
                        </div>
                        <div className="text-[11px] text-gray-500">
                          {isLoggedIn ? 'Access wishlist, saved addresses & orders' : 'To access wishlist & manage orders'}
                        </div>
                        {!isLoggedIn && onOpenLogin && (
                          <button
                            type="button"
                            onClick={() => {
                              setShowAccountDropdown(false);
                              onOpenLogin();
                            }}
                            className="w-full mt-2 py-1.5 bg-[#e11d48] hover:bg-[#be123c] text-white text-xs font-bold rounded shadow-xs uppercase tracking-wider transition-colors"
                          >
                            LOGIN / SIGNUP
                          </button>
                        )}
                      </div>
                      
                      <a href="#orders" className="flex items-center gap-3 px-4 py-2 text-xs hover:bg-gray-50 text-gray-700 font-medium">
                        <Package className="w-4 h-4 text-blue-600" /> Orders
                      </a>
                      <a href="#wishlist" className="flex items-center justify-between px-4 py-2 text-xs hover:bg-gray-50 text-gray-700 font-medium">
                        <div className="flex items-center gap-3">
                          <Heart className="w-4 h-4 text-rose-500" /> Wishlist
                        </div>
                        {wishlistCount > 0 && (
                          <span className="px-1.5 py-0.2 text-[10px] font-bold bg-rose-500 text-white rounded-full">
                            {wishlistCount}
                          </span>
                        )}
                      </a>
                      <a href="#plus" className="flex items-center gap-3 px-4 py-2 text-xs hover:bg-gray-50 text-gray-700 font-medium">
                        <Package className="w-4 h-4 text-amber-500" /> Plus Rewards Zone
                      </a>
                      {onOpenAdmin && (
                        <button
                          type="button"
                          onClick={() => {
                            setShowAccountDropdown(false);
                            onOpenAdmin();
                          }}
                          className="w-full text-left flex items-center gap-3 px-4 py-2 text-xs text-blue-700 hover:bg-blue-50 font-bold transition-colors cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4 text-blue-600" /> Seller Hub &amp; Add Products
                        </button>
                      )}
                      <div className="border-t border-gray-100 mt-1 pt-1">
                        <a href="#help" className="flex items-center gap-3 px-4 py-2 text-xs hover:bg-gray-50 text-gray-700">
                          <HelpCircle className="w-4 h-4 text-gray-500" /> 24x7 Customer Care
                        </a>
                      </div>

                      {isLoggedIn && onLogout && (
                        <div className="border-t border-gray-100 mt-1 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setShowAccountDropdown(false);
                              onLogout();
                            }}
                            className="w-full text-left flex items-center gap-3 px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 font-bold transition-colors cursor-pointer"
                          >
                            <LogOut className="w-4 h-4 text-rose-500" /> Log Out
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Wishlist */}
              <button
                onClick={() => {
                  onSelectCategory('');
                  onSearch('iPhone');
                }}
                className="flex flex-col items-center justify-center text-gray-700 hover:text-rose-600 transition-colors relative group py-1"
                title="View Wishlist"
              >
                <div className="relative">
                  <Heart className="w-5 h-5 text-gray-700 group-hover:text-rose-600" />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-2 bg-rose-500 text-white text-[9px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-bold mt-0.5 tracking-tight">Wishlist</span>
              </button>

              {/* Bag / Cart */}
              <button
                onClick={onOpenCart}
                className="flex flex-col items-center justify-center text-gray-700 hover:text-[#2874f0] transition-colors relative group py-1"
                title="View Bag"
              >
                <div className="relative">
                  <ShoppingBag className="w-5 h-5 text-gray-700 group-hover:text-[#2874f0]" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-2 bg-rose-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-bold mt-0.5 tracking-tight">Bag</span>
              </button>

            </div>

          </div>
        </div>

        {/* Full-Width 5-Column Mega Menu Dropdown Attached to Navbar */}
        {activeCategory && activeCategory.columns && activeCategory.columns.length > 0 && (
          <div 
            className="hidden md:block absolute top-full left-0 right-0 bg-white border-t border-gray-150 border-b border-gray-200 shadow-2xl z-50 animate-fadeIn"
            onMouseEnter={() => {
              if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
            }}
            onMouseLeave={handleCatMouseLeave}
          >
            <div className="max-w-7xl mx-auto px-6 py-6">
              
              {/* Category Breadcrumb & View All Header Strip */}
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Department
                  </span>
                  <span className="text-gray-300">/</span>
                  <span className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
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
                  <span>Explore All in {activeCategory.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>

              {/* 5-Column Grid with Structured Sections */}
              <div className="grid grid-cols-5 gap-6">
                {activeCategory.columns.map((column, colIdx) => (
                  <div key={colIdx} className="space-y-4">
                    {column.sections.map((sec, secIdx) => (
                      <div key={secIdx}>
                        {/* Section Heading styled with department accent color */}
                        <h4 className={`text-xs font-extrabold tracking-tight mb-2 uppercase ${accentStyles.text}`}>
                          {sec.heading}
                        </h4>

                        {/* List of Subcategory Items */}
                        <ul className="space-y-1.5">
                          {sec.items.map((item, itemIdx) => (
                            <li key={itemIdx}>
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectSubItem(item, activeCategory.id);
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
              <div className="mt-6 pt-3.5 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500 bg-gray-50/80 -mx-6 -mb-6 px-6 py-2.5">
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
          className="hidden md:block fixed inset-0 top-[70px] bg-black/40 z-30 backdrop-blur-[0.5px] transition-opacity"
        />
      )}

      {/* Pincode Selector Modal */}
      {showPincodeModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-md shadow-2xl max-w-md w-full overflow-hidden">
            <div className="bg-[#2874f0] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-yellow-300" />
                <h3 className="font-bold text-base">Select Delivery Location</h3>
              </div>
              <button 
                onClick={() => setShowPincodeModal(false)}
                className="text-white hover:text-gray-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5">
              <p className="text-xs text-gray-600 mb-3">
                Check delivery dates, bank offers, and product availability by selecting your Indian location:
              </p>

              {/* Manual Input */}
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  maxLength={6}
                  value={customPinInput}
                  onChange={(e) => setCustomPinInput(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit Pincode"
                  className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (customPinInput.length === 6) {
                      onChangePincode(customPinInput);
                      setShowPincodeModal(false);
                      setCustomPinInput('');
                    }
                  }}
                  className="bg-[#2874f0] text-white text-xs font-bold px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  Apply
                </button>
              </div>

              {/* Popular Cities */}
              <div className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Popular Cities
              </div>
              <div className="grid grid-cols-2 gap-2">
                {PINCODES.map((pin) => (
                  <button
                    key={pin.code}
                    onClick={() => {
                      onChangePincode(pin.code);
                      setShowPincodeModal(false);
                    }}
                    className={`text-left p-2.5 rounded border text-xs transition-colors flex flex-col ${
                      selectedPincode === pin.code
                        ? 'border-blue-600 bg-blue-50 text-blue-900 font-semibold'
                        : 'border-gray-200 hover:border-gray-400 text-gray-800'
                    }`}
                  >
                    <span className="font-bold">{pin.city}</span>
                    <span className="text-[11px] text-gray-500">{pin.code} • {pin.time}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu with Full Accordion Departments */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div 
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 transition-opacity" 
          />
          <div className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col z-10 overflow-hidden">
            {/* Drawer Header */}
            <div className="bg-[#2874f0] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-blue-800 flex items-center justify-center font-bold text-white shadow-xs">
                  {isLoggedIn ? (userName.charAt(0) || 'U') : 'G'}
                </div>
                <div>
                  <div className="text-sm font-bold">
                    {isLoggedIn ? `Hello, ${userName}` : 'Hello, Guest'}
                  </div>
                  <div className="text-[11px] text-yellow-300 font-semibold">
                    {isLoggedIn ? 'TrendKart Plus Member' : 'Welcome to TrendKart'}
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 hover:bg-blue-600 rounded text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Scrollable Content */}
            <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
              
              {/* Account Actions */}
              <div className="p-3">
                <div className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider mb-1.5 px-2">
                  My Account
                </div>
                
                {!isLoggedIn && onOpenLogin ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenLogin();
                    }}
                    className="w-full mb-2 py-2 bg-[#e11d48] text-white text-xs font-bold rounded uppercase tracking-wider shadow-xs flex items-center justify-center gap-1.5"
                  >
                    <LogIn className="w-4 h-4" /> LOGIN / SIGNUP
                  </button>
                ) : null}

                <button 
                  onClick={() => { setMobileMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-3 py-2 text-xs text-gray-800 hover:bg-blue-50 rounded"
                >
                  <Package className="w-4 h-4 text-[#2874f0]" /> My Orders
                </button>
                {onOpenAdmin && (
                  <button 
                    onClick={() => { 
                      setMobileMenuOpen(false); 
                      onOpenAdmin(); 
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 text-xs text-blue-700 font-bold hover:bg-blue-50 rounded"
                  >
                    <Sparkles className="w-4 h-4 text-blue-600" /> Seller Hub &amp; Add Products
                  </button>
                )}
                <button 
                  onClick={() => { setMobileMenuOpen(false); onOpenCart(); }}
                  className="w-full flex items-center justify-between px-3 py-2 text-xs text-gray-800 hover:bg-blue-50 rounded"
                >
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="w-4 h-4 text-[#2874f0]" /> My Bag
                  </div>
                  {cartCount > 0 && (
                    <span className="bg-[#ff6161] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                      {cartCount}
                    </span>
                  )}
                </button>
                <button 
                  onClick={() => { setMobileMenuOpen(false); }}
                  className="w-full flex items-center justify-between px-3 py-2 text-xs text-gray-800 hover:bg-blue-50 rounded"
                >
                  <div className="flex items-center gap-3">
                    <Heart className="w-4 h-4 text-rose-500" /> My Wishlist
                  </div>
                  {wishlistCount > 0 && (
                    <span className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                      {wishlistCount}
                    </span>
                  )}
                </button>

                {isLoggedIn && onLogout && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 rounded font-bold mt-1"
                  >
                    <LogOut className="w-4 h-4 text-rose-500" /> Log Out
                  </button>
                )}
              </div>

              {/* Department Categories with Accordion Subsections */}
              <div className="p-3">
                <div className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider mb-2 px-2">
                  Shop By Department
                </div>

                <div className="space-y-1">
                  {CATEGORIES.map((cat) => {
                    const isExpanded = expandedMobileCat === cat.id;
                    const hasColumns = cat.columns && cat.columns.length > 0;

                    return (
                      <div key={cat.id} className="rounded overflow-hidden">
                        {/* Category Heading Row */}
                        <div 
                          className="flex items-center justify-between p-2 hover:bg-gray-50 cursor-pointer"
                          onClick={() => {
                            if (hasColumns) {
                              setExpandedMobileCat(isExpanded ? null : cat.id);
                            } else {
                              onSelectCategory(cat.id);
                              setMobileMenuOpen(false);
                            }
                          }}
                        >
                          <span className="text-xs font-bold text-gray-800 uppercase tracking-wide">
                            {cat.name}
                          </span>

                          {hasColumns && (
                            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${
                              isExpanded ? 'rotate-180 text-blue-600' : ''
                            }`} />
                          )}
                        </div>

                        {/* Accordion Sub-departments (mobile mega view) */}
                        {isExpanded && cat.columns && (
                          <div className="bg-gray-50/80 p-3 pl-6 space-y-3 border-l-2 border-blue-500 ml-2 my-1">
                            {cat.columns.map((col, cIdx) => (
                              <div key={cIdx} className="space-y-2">
                                {col.sections.map((sec, sIdx) => (
                                  <div key={sIdx}>
                                    <div className="text-[11px] font-bold text-gray-900 mb-1">
                                      {sec.heading}
                                    </div>
                                    <div className="space-y-1 pl-2">
                                      {sec.items.slice(0, 4).map((item, iIdx) => (
                                        <button
                                          key={iIdx}
                                          type="button"
                                          onClick={() => {
                                            onSelectSubItem(item, cat.id);
                                            setMobileMenuOpen(false);
                                          }}
                                          className="text-left text-[11px] text-gray-600 hover:text-blue-600 block py-0.5"
                                        >
                                          {item}
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ))}
                            
                            <button
                              onClick={() => {
                                onSelectCategory(cat.id);
                                setMobileMenuOpen(false);
                              }}
                              className="text-[11px] font-bold text-[#2874f0] flex items-center gap-1 pt-1"
                            >
                              <span>View All {cat.name}</span>
                              <ChevronRight className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Pincode */}
              <div className="p-3">
                <button 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setShowPincodeModal(true);
                  }}
                  className="w-full flex items-center justify-between text-xs text-blue-700 font-semibold p-2.5 bg-blue-50 rounded border border-blue-100"
                >
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> Pincode: {selectedPincode}
                  </span>
                  <span className="text-[11px] underline">Change</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
};
