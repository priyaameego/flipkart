import React, { useState, useEffect } from 'react';
import { BANK_TICKER_ITEMS } from '../data/mockData';
import { ShieldCheck, Truck, RotateCcw, CreditCard } from 'lucide-react';

export const BankTicker: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % BANK_TICKER_ITEMS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 my-2">
      {/* Desktop Assurance & Offer Grid */}
      <div className="hidden lg:grid grid-cols-4 gap-3 bg-white p-3 rounded shadow-xs border border-gray-200 text-xs">
        <div className="flex items-center gap-2.5 px-2 text-gray-700">
          <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
            <CreditCard className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-gray-900">10% Instant Bank Offer</div>
            <div className="text-[11px] text-gray-500">On HDFC, SBI & ICICI Cards</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-2 text-gray-700 border-l border-gray-100">
          <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
            <Truck className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-gray-900">Free Express Delivery</div>
            <div className="text-[11px] text-gray-500">On TrendKart Assured orders</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-2 text-gray-700 border-l border-gray-100">
          <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
            <RotateCcw className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-gray-900">7 Days Easy Return</div>
            <div className="text-[11px] text-gray-500">Hassle-free replacement</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-2 text-gray-700 border-l border-gray-100">
          <div className="w-8 h-8 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-gray-900">100% Authentic Guarantee</div>
            <div className="text-[11px] text-gray-500">Directly from certified brands</div>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Ticker Bar */}
      <div className="lg:hidden bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 border border-blue-200/60 rounded px-3 py-2 flex items-center justify-between text-xs text-blue-900">
        <div className="truncate font-medium text-[11px] sm:text-xs">
          {BANK_TICKER_ITEMS[currentIdx]}
        </div>
        <div className="flex gap-1 ml-2 flex-shrink-0">
          {BANK_TICKER_ITEMS.map((_, i) => (
            <span
              key={i}
              className={`w-1.5 h-1.5 rounded-full ${
                i === currentIdx ? 'bg-blue-600' : 'bg-blue-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
