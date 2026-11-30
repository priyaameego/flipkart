import React from 'react';
import { ShieldCheck, RotateCcw, Play, Apple } from 'lucide-react';

interface FooterProps {
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const popularSearches = [
    'Makeup', 'Dresses For Girls', 'T-Shirts', 'Sandals', 'Headphones', 
    'Blazers For Men', 'Handbags', 'Ladies Watches', 'Bags', 'Sport Shoes', 
    'Reebok Shoes', 'Puma Shoes', 'Boxers', 'Wallets', 'Tops', 'Earrings', 
    'Fastrack Watches', 'Kurtis', 'Nike', 'Smart Watches', 'Titan Watches', 
    'Designer Blouse', 'Gowns', 'Rings', 'Cricket Shoes', 'Lipstick', 
    'Saree', 'Watches', 'Dresses', 'Lehenga', 'Nike Shoes', 'iPhone 15', 
    'Samsung S24 Ultra', 'Inverter AC', 'Double Door Refrigerator'
  ];

  return (
    <footer className="bg-white text-gray-800 text-xs border-t border-gray-200 mt-12 select-none">
      
      {/* Main Multi-Column Section (Matching Reference Image 4) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-gray-200">
          
          {/* Column 1: ONLINE SHOPPING */}
          <div>
            <h4 className="text-gray-900 font-extrabold uppercase tracking-wider text-[11px] mb-4">
              ONLINE SHOPPING
            </h4>
            <ul className="space-y-2 text-gray-600 text-xs">
              <li><a href="#mobiles" className="hover:text-black hover:font-medium">Mobiles &amp; Tablets</a></li>
              <li><a href="#fashion" className="hover:text-black hover:font-medium">Men's Fashion</a></li>
              <li><a href="#fashion" className="hover:text-black hover:font-medium">Women's Ethnic &amp; Western</a></li>
              <li><a href="#electronics" className="hover:text-black hover:font-medium">Electronics &amp; Audio</a></li>
              <li><a href="#appliances" className="hover:text-black hover:font-medium">TVs &amp; Home Appliances</a></li>
              <li><a href="#home" className="hover:text-black hover:font-medium">Home &amp; Furniture</a></li>
              <li><a href="#beauty" className="hover:text-black hover:font-medium">Beauty &amp; Personal Care</a></li>
              <li><a href="#grocery" className="hover:text-black hover:font-medium">Grocery &amp; Daily Staples</a></li>
              <li><a href="#gift" className="hover:text-black hover:font-medium">TrendKart Gift Cards</a></li>
              {onOpenAdmin && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenAdmin}
                    className="text-[#2874f0] font-bold hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <span>Seller Hub / Add Products</span>
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Column 2: CUSTOMER POLICIES */}
          <div>
            <h4 className="text-gray-900 font-extrabold uppercase tracking-wider text-[11px] mb-4">
              CUSTOMER POLICIES
            </h4>
            <ul className="space-y-2 text-gray-600 text-xs">
              <li><a href="#contact" className="hover:text-black hover:font-medium">Contact Us</a></li>
              <li><a href="#faq" className="hover:text-black hover:font-medium">FAQ &amp; Help Center</a></li>
              <li><a href="#terms" className="hover:text-black hover:font-medium">Terms Of Use (T&amp;C)</a></li>
              <li><a href="#orders" className="hover:text-black hover:font-medium">Track Orders</a></li>
              <li><a href="#shipping" className="hover:text-black hover:font-medium">Shipping Policy</a></li>
              <li><a href="#returns" className="hover:text-black hover:font-medium">Cancellation &amp; Returns</a></li>
              <li><a href="#privacy" className="hover:text-black hover:font-medium">Privacy Policy</a></li>
              <li><a href="#grievance" className="hover:text-black hover:font-medium">Grievance Redressal</a></li>
            </ul>
          </div>

          {/* Column 3: EXPERIENCE APP ON MOBILE & SOCIAL */}
          <div>
            <h4 className="text-gray-900 font-extrabold uppercase tracking-wider text-[11px] mb-4">
              EXPERIENCE TRENDKART APP ON MOBILE
            </h4>
            <div className="flex flex-col sm:flex-row gap-2.5 mb-6">
              {/* Google Play Button */}
              <div className="bg-black text-white px-3 py-2 rounded flex items-center gap-2 cursor-pointer hover:bg-gray-800 transition-colors">
                <Play className="w-5 h-5 fill-white" />
                <div className="text-left leading-tight">
                  <div className="text-[9px] uppercase tracking-wider text-gray-300">GET IT ON</div>
                  <div className="text-xs font-bold font-sans">Google Play</div>
                </div>
              </div>

              {/* App Store Button */}
              <div className="bg-black text-white px-3 py-2 rounded flex items-center gap-2 cursor-pointer hover:bg-gray-800 transition-colors">
                <Apple className="w-5 h-5 fill-white" />
                <div className="text-left leading-tight">
                  <div className="text-[9px] uppercase tracking-wider text-gray-300">Download on the</div>
                  <div className="text-xs font-bold font-sans">App Store</div>
                </div>
              </div>
            </div>

            <h5 className="text-gray-900 font-extrabold uppercase tracking-wider text-[11px] mb-2">
              KEEP IN TOUCH
            </h5>
            <div className="flex gap-3 text-gray-600 font-bold text-xs">
              <a href="#fb" className="hover:text-blue-600">Facebook</a>
              <span>•</span>
              <a href="#tw" className="hover:text-blue-400">Twitter</a>
              <span>•</span>
              <a href="#yt" className="hover:text-red-600">YouTube</a>
              <span>•</span>
              <a href="#ig" className="hover:text-pink-600">Instagram</a>
            </div>
          </div>

          {/* Column 4: Guarantees (Matching Reference Image 4) */}
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded border border-gray-300 flex items-center justify-center flex-shrink-0 text-gray-800">
                <ShieldCheck className="w-6 h-6 text-gray-700" />
              </div>
              <div>
                <span className="font-extrabold text-gray-900 block text-xs">
                  100% ORIGINAL guarantee
                </span>
                <span className="text-[11px] text-gray-500">
                  for all products on TrendKart
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded border border-gray-300 flex items-center justify-center flex-shrink-0 text-gray-800">
                <RotateCcw className="w-6 h-6 text-gray-700" />
              </div>
              <div>
                <span className="font-extrabold text-gray-900 block text-xs">
                  Return within 14days
                </span>
                <span className="text-[11px] text-gray-500">
                  of receiving your order
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Popular Searches Inline Cloud (Matching Reference Image 4) */}
        <div className="py-6 border-b border-gray-200">
          <h4 className="text-gray-900 font-extrabold uppercase tracking-wider text-[11px] mb-3">
            POPULAR SEARCHES
          </h4>
          <p className="text-[11px] text-gray-500 leading-relaxed">
            {popularSearches.map((item, idx) => (
              <span key={item}>
                <a href={`#search-${item}`} className="hover:text-gray-900 hover:underline">
                  {item}
                </a>
                {idx < popularSearches.length - 1 && <span className="mx-1 text-gray-300">|</span>}
              </span>
            ))}
          </p>
        </div>

        {/* Bottom Copyright & Registered Office */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-gray-500">
          <div>
            In case of any concern, <a href="#contact" className="text-blue-600 font-bold hover:underline">Contact Us</a>
          </div>
          <div className="text-center">
            © 2026 TrendKart India Private Limited. All rights reserved.
          </div>
          <div>
            100% Original Products &amp; Secure Checkout
          </div>
        </div>

      </div>
    </footer>
  );
};
