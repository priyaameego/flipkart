import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  ShoppingCart, 
  User, 
  ChevronDown, 
  MapPin, 
  X, 
  Heart, 
  Package, 
  Store, 
  HelpCircle, 
  Bell, 
  TrendingUp, 
  Menu,
  ChevronRight
} from 'lucide-react';
import type { Product } from '../types';
import { PINCODES, CATEGORIES } from '../data/mockData';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onSelectCategory: (catId: string) => void;
  onSearch: (query: string) => void;
  selectedPincode: string;
  onChangePincode: (pin: string) => void;
  products: Product[];
  onOpenProduct: (product: Product) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onSelectCategory,
  onSearch,
  selectedPincode,
  onChangePincode,
  products,
  onOpenProduct
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const [showMoreDropdown, setShowMoreDropdown] = useState(false);
  const [showPincodeModal, setShowPincodeModal] = useState(false);
  const [customPinInput, setCustomPinInput] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState<string | null>(null);

  const searchRef = useRef<HTMLDivElement>(null);

  // Close search suggestions on click outside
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
    setSearchQuery(e.target.value);
    onSearch(e.target.value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setIsSearchFocused(false);
  };

  const filteredSuggestions = searchQuery.trim()
    ? products
        .filter(p => 
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const currentPinInfo = PINCODES.find(p => p.code === selectedPincode) || PINCODES[0];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#2874f0] shadow-md text-white transition-all select-none">
        {/* Main Header Container */}
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-14 md:h-16 gap-2 sm:gap-4 lg:gap-8">
            
            {/* Mobile Menu Toggle & Logo */}
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <button 
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-1.5 hover:bg-blue-600 rounded text-white active:scale-95"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div 
                onClick={() => { onSearch(''); setSearchQuery(''); onSelectCategory(''); }}
                className="flex flex-col cursor-pointer group select-none"
              >
                <div className="flex items-center leading-none">
                  <span className="text-xl sm:text-2xl font-black italic tracking-tight font-sans text-white">
                    TrendKart
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[11px] italic font-semibold text-gray-200 group-hover:text-white transition-colors">
                  <span>Explore</span>
                  <span className="text-[#ffe500] font-bold">Plus</span>
                </div>
              </div>
            </div>

            {/* Pincode / Delivery Pill (Desktop) */}
            <div className="hidden lg:flex items-center flex-shrink-0">
              <button
                onClick={() => setShowPincodeModal(true)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-600/60 hover:bg-blue-600 border border-blue-400/40 text-xs transition-colors"
                title="Change delivery location"
              >
                <MapPin className="w-3.5 h-3.5 text-yellow-300" />
                <div className="text-left leading-tight">
                  <div className="text-[10px] text-blue-100">Deliver to Priya</div>
                  <div className="font-semibold text-white flex items-center gap-1">
                    {currentPinInfo.city} {selectedPincode}
                    <ChevronDown className="w-3 h-3 text-blue-200" />
                  </div>
                </div>
              </button>
            </div>

            {/* Prominent Search Bar */}
            <div ref={searchRef} className="relative flex-1 max-w-2xl">
              <form onSubmit={handleSearchSubmit} className="relative">
                <div className="flex items-center bg-white rounded-xs shadow-xs overflow-hidden h-9 sm:h-10 border border-transparent focus-within:border-blue-400">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onFocus={() => setIsSearchFocused(true)}
                    placeholder="Search for Products, Brands and More"
                    className="w-full px-3 sm:px-4 text-xs sm:text-sm text-gray-900 placeholder-gray-500 bg-transparent outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => { setSearchQuery(''); onSearch(''); }}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="px-3 sm:px-4 text-[#2874f0] hover:text-blue-700 h-full flex items-center justify-center transition-colors"
                    aria-label="Search"
                  >
                    <Search className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </form>

              {/* Live Search Autocomplete Dropdown */}
              {isSearchFocused && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white text-gray-800 rounded-sm shadow-2xl border border-gray-200 z-50 overflow-hidden animate-fadeIn">
                  {filteredSuggestions.length > 0 ? (
                    <div>
                      <div className="px-3 py-1.5 bg-gray-50 text-[11px] font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-blue-500" />
                        Popular Products Matching "{searchQuery}"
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
                  ) : searchQuery.trim() ? (
                    <div className="p-4 text-center text-sm text-gray-500">
                      No products found for "{searchQuery}". Try searching for 'iPhone', 'Sony', or 'Samsung'.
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
                              setSearchQuery(item);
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

            {/* Desktop Actions Navigation */}
            <div className="hidden md:flex items-center gap-4 lg:gap-6 flex-shrink-0">
              
              {/* Account Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setShowAccountDropdown(true)}
                onMouseLeave={() => setShowAccountDropdown(false)}
              >
                <button
                  className="flex items-center gap-1.5 px-3 py-1.5 font-medium text-sm text-[#2874f0] bg-white rounded-xs hover:bg-gray-100 shadow-sm transition-colors"
                >
                  <User className="w-4 h-4 text-[#2874f0]" />
                  <span>Sign In</span>
                  <ChevronDown className="w-3.5 h-3.5 transition-transform" />
                </button>

                {showAccountDropdown && (
                  <div className="absolute right-0 top-full pt-1.5 w-60 z-50">
                    <div className="bg-white text-gray-800 rounded-sm shadow-2xl border border-gray-100 py-2">
                      <div className="px-4 py-2 border-b border-gray-100 flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-700">New customer?</span>
                        <span className="text-xs font-bold text-blue-600 hover:underline cursor-pointer">
                          Sign Up
                        </span>
                      </div>
                      <a href="#profile" className="flex items-center gap-3 px-4 py-2 text-xs hover:bg-gray-50 text-gray-700">
                        <User className="w-4 h-4 text-blue-600" /> My Profile
                      </a>
                      <a href="#plus" className="flex items-center gap-3 px-4 py-2 text-xs hover:bg-gray-50 text-gray-700">
                        <Package className="w-4 h-4 text-amber-500" /> Plus Rewards Zone
                      </a>
                      <a href="#orders" className="flex items-center gap-3 px-4 py-2 text-xs hover:bg-gray-50 text-gray-700">
                        <Package className="w-4 h-4 text-blue-600" /> Orders
                      </a>
                      <a href="#wishlist" className="flex items-center justify-between px-4 py-2 text-xs hover:bg-gray-50 text-gray-700">
                        <div className="flex items-center gap-3">
                          <Heart className="w-4 h-4 text-rose-500" /> Wishlist
                        </div>
                        {wishlistCount > 0 && (
                          <span className="px-1.5 py-0.5 text-[10px] font-bold bg-rose-500 text-white rounded-full">
                            {wishlistCount}
                          </span>
                        )}
                      </a>
                      <a href="#rewards" className="flex items-center gap-3 px-4 py-2 text-xs hover:bg-gray-50 text-gray-700">
                        <Store className="w-4 h-4 text-amber-600" /> Rewards & SuperCoins
                      </a>
                      <div className="border-t border-gray-100 mt-1 pt-1">
                        <a href="#help" className="flex items-center gap-3 px-4 py-2 text-xs hover:bg-gray-50 text-gray-700">
                          <HelpCircle className="w-4 h-4 text-gray-500" /> 24x7 Customer Care
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Become a Seller */}
              <a 
                href="#seller"
                className="hidden lg:flex items-center gap-1.5 text-sm font-medium hover:text-yellow-200 transition-colors"
              >
                <Store className="w-4 h-4" />
                <span>Become a Seller</span>
              </a>

              {/* More Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setShowMoreDropdown(true)}
                onMouseLeave={() => setShowMoreDropdown(false)}
              >
                <button className="flex items-center gap-1 text-sm font-medium hover:text-yellow-200 py-1.5 transition-colors">
                  <span>More</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {showMoreDropdown && (
                  <div className="absolute right-0 top-full pt-1.5 w-52 z-50">
                    <div className="bg-white text-gray-800 rounded-sm shadow-xl border border-gray-100 py-2">
                      <a href="#notifications" className="flex items-center gap-3 px-4 py-2 text-xs hover:bg-gray-50 text-gray-700">
                        <Bell className="w-4 h-4 text-blue-600" /> Notification Preferences
                      </a>
                      <a href="#support" className="flex items-center gap-3 px-4 py-2 text-xs hover:bg-gray-50 text-gray-700">
                        <HelpCircle className="w-4 h-4 text-blue-600" /> 24x7 Customer Care
                      </a>
                      <a href="#advertise" className="flex items-center gap-3 px-4 py-2 text-xs hover:bg-gray-50 text-gray-700">
                        <TrendingUp className="w-4 h-4 text-blue-600" /> Sell on TrendKart
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Cart Button */}
              <button
                onClick={onOpenCart}
                className="flex items-center gap-2 text-sm font-bold hover:text-yellow-200 py-1.5 transition-colors relative"
              >
                <div className="relative">
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-[#ff6161] text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#2874f0]">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span>Cart</span>
              </button>

            </div>

            {/* Mobile Right Icons (Cart) */}
            <div className="flex md:hidden items-center gap-3">
              <button
                onClick={onOpenCart}
                className="relative p-1 text-white"
                aria-label="View shopping cart"
              >
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#ff6161] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Pincode Bar */}
        <div className="md:hidden bg-[#1e5bc6] px-3 py-1 flex items-center justify-between text-[11px] text-blue-100">
          <div 
            onClick={() => setShowPincodeModal(true)}
            className="flex items-center gap-1 cursor-pointer truncate"
          >
            <MapPin className="w-3.5 h-3.5 text-yellow-300 flex-shrink-0" />
            <span className="truncate">Deliver to {currentPinInfo.city} - {selectedPincode}</span>
            <ChevronDown className="w-3 h-3 text-blue-200 flex-shrink-0" />
          </div>
          <span className="text-yellow-300 font-semibold">{currentPinInfo.time}</span>
        </div>
      </header>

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

      {/* Enhanced Mobile Navigation Drawer with Accordion Departments */}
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
                  P
                </div>
                <div>
                  <div className="text-sm font-bold">Hello, Priya</div>
                  <div className="text-[11px] text-yellow-300 font-semibold">
                    TrendKart Plus Member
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
                  My TrendKart
                </div>
                <button 
                  onClick={() => { setMobileMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-3 py-2 text-xs text-gray-800 hover:bg-blue-50 rounded"
                >
                  <Package className="w-4 h-4 text-[#2874f0]" /> My Orders
                </button>
                <button 
                  onClick={() => { setMobileMenuOpen(false); onOpenCart(); }}
                  className="w-full flex items-center justify-between px-3 py-2 text-xs text-gray-800 hover:bg-blue-50 rounded"
                >
                  <div className="flex items-center gap-3">
                    <ShoppingCart className="w-4 h-4 text-[#2874f0]" /> My Cart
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
                          <div className="flex items-center gap-2.5">
                            <img
                              src={cat.iconImage}
                              alt={cat.name}
                              className="w-6 h-6 rounded-full object-cover"
                            />
                            <span className="text-xs font-semibold text-gray-800">
                              {cat.name}
                            </span>
                          </div>

                          {hasColumns && (
                            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${
                              isExpanded ? 'rotate-180 text-blue-600' : ''
                            }`} />
                          )}
                        </div>

                        {/* Accordion Sub-departments (mobile mega view) */}
                        {isExpanded && cat.columns && (
                          <div className="bg-gray-50/80 p-3 pl-8 space-y-3 border-l-2 border-blue-500 ml-4 my-1">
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
                                            onSearch(item);
                                            onSelectCategory(cat.id);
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
