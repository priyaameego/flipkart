import React from 'react';
import type { CartItem, Product } from '../types';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShieldCheck, 
  ArrowRight, 
  ShoppingBag, 
  MapPin, 
  Tag
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  selectedPincode: string;
  onCheckout: () => void;
  onOpenQuickView: (product: Product) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  selectedPincode,
  onCheckout,
  onOpenQuickView
}) => {
  if (!isOpen) return null;

  // Calculate totals
  const totalOriginalPrice = cartItems.reduce(
    (sum, item) => sum + item.product.originalPrice * item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const totalDiscount = totalOriginalPrice - totalPrice;
  const packagingFee = cartItems.length > 0 ? 49 : 0;
  const finalAmount = totalPrice + packagingFee;
  const totalItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-fadeIn">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/60 transition-opacity"
      />

      {/* Drawer Container */}
      <div className="relative w-full max-w-lg bg-[#f1f2f4] h-full shadow-2xl flex flex-col z-10 overflow-hidden">
        
        {/* Header */}
        <div className="bg-[#2874f0] text-white px-4 py-3 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-yellow-300" />
            <h2 className="font-bold text-base tracking-tight">
              My Cart ({totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'})
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full hover:bg-blue-600 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Delivery Address Pill */}
        <div className="bg-white px-4 py-2 border-b border-gray-200 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-gray-700">
            <MapPin className="w-3.5 h-3.5 text-[#2874f0] flex-shrink-0" />
            <span>Deliver to <span className="font-semibold text-gray-900">Priya, {selectedPincode}</span></span>
          </div>
          <span className="text-[#2874f0] font-bold text-[11px] cursor-pointer hover:underline">
            Express
          </span>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {cartItems.length > 0 ? (
            <>
              {/* Product List */}
              <div className="bg-white rounded shadow-xs border border-gray-200 divide-y divide-gray-100">
                {cartItems.map(({ product, quantity }) => (
                  <div key={product.id} className="p-3 sm:p-4">
                    <div className="flex gap-3">
                      {/* Product Thumbnail */}
                      <div 
                        onClick={() => onOpenQuickView(product)}
                        className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 cursor-pointer flex items-center justify-center p-1 border border-gray-100 rounded"
                      >
                        <img
                          src={product.image}
                          alt={product.title}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <h4 
                            onClick={() => onOpenQuickView(product)}
                            className="text-xs sm:text-sm font-medium text-gray-900 hover:text-[#2874f0] cursor-pointer line-clamp-2 leading-tight"
                          >
                            {product.title}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(product.id)}
                            className="text-gray-400 hover:text-red-500 p-1 flex-shrink-0"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {product.fAssured && (
                          <div className="mt-1 flex items-center gap-0.5 text-[10px] font-bold text-[#2874f0]">
                            <span className="italic">f</span>
                            <span className="text-amber-500">Assured</span>
                          </div>
                        )}

                        <div className="flex items-baseline gap-2 mt-1.5">
                          <span className="text-sm font-bold text-gray-900">
                            ₹{(product.price * quantity).toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs text-gray-400 line-through">
                            ₹{(product.originalPrice * quantity).toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs font-bold text-[#388e3c]">
                            {product.discountPercentage}% off
                          </span>
                        </div>

                        <div className="text-[11px] text-gray-500 mt-1">
                          Delivery: <span className="font-semibold text-gray-700">{product.deliveryDate}</span> | <span className="text-[#388e3c] font-semibold">Free</span>
                        </div>
                      </div>
                    </div>

                    {/* Quantity Controls & Remove */}
                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-50">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Qty:</span>
                        <div className="flex items-center border border-gray-200 rounded">
                          <button
                            onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                            className="p-1 hover:bg-gray-100 text-gray-700 disabled:opacity-30"
                            disabled={quantity <= 1}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-gray-900">
                            {quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                            className="p-1 hover:bg-gray-100 text-gray-700"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex gap-3 text-xs font-semibold">
                        <button 
                          onClick={() => onRemoveItem(product.id)}
                          className="text-gray-600 hover:text-red-600"
                        >
                          REMOVE
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Details Breakdown */}
              <div className="bg-white rounded shadow-xs border border-gray-200 p-4">
                <div className="text-xs font-extrabold text-gray-500 uppercase tracking-wider pb-2 border-b border-gray-100">
                  Price Details
                </div>

                <div className="py-3 space-y-2 text-xs">
                  <div className="flex justify-between text-gray-700">
                    <span>Price ({totalItemsCount} items)</span>
                    <span>₹{totalOriginalPrice.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between text-gray-700">
                    <span>Discount</span>
                    <span className="text-[#388e3c] font-bold">
                      -₹{totalDiscount.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-700">
                    <span>Delivery Charges</span>
                    <div className="flex items-center gap-1">
                      <span className="line-through text-gray-400">₹40</span>
                      <span className="text-[#388e3c] font-bold">FREE</span>
                    </div>
                  </div>

                  <div className="flex justify-between text-gray-700">
                    <span>Secured Packaging Fee</span>
                    <span>₹{packagingFee}</span>
                  </div>

                  <div className="border-t border-dashed border-gray-200 pt-2 flex justify-between text-sm font-bold text-gray-900">
                    <span>Total Amount</span>
                    <span>₹{finalAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Savings Pill */}
                <div className="bg-emerald-50 border border-emerald-200 text-[#388e3c] p-2.5 rounded text-xs font-bold flex items-center gap-2">
                  <Tag className="w-4 h-4 flex-shrink-0" />
                  <span>You will save ₹{totalDiscount.toLocaleString('en-IN')} on this order</span>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500 py-2">
                <ShieldCheck className="w-4 h-4 text-gray-400" />
                <span>Safe and Secure Payments • 100% Authentic Products</span>
              </div>
            </>
          ) : (
            /* Empty Cart View */
            <div className="bg-white rounded p-8 text-center shadow-xs border border-gray-200 my-auto">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-blue-50 flex items-center justify-center text-[#2874f0]">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <h3 className="text-base font-bold text-gray-800 mb-1">Your Cart is empty!</h3>
              <p className="text-xs text-gray-500 mb-5">
                Explore our best deals and add items to your cart.
              </p>
              <button
                onClick={onClose}
                className="bg-[#2874f0] hover:bg-blue-700 text-white font-bold text-xs px-6 py-2.5 rounded shadow transition-colors"
              >
                Start Shopping Now
              </button>
            </div>
          )}
        </div>

        {/* Sticky Drawer Footer with PLACE ORDER CTA */}
        {cartItems.length > 0 && (
          <div className="bg-white border-t border-gray-200 p-3 sm:p-4 shadow-lg flex items-center justify-between">
            <div>
              <div className="text-[11px] text-gray-500">Total Payable:</div>
              <div className="text-base sm:text-lg font-black text-gray-900 leading-tight">
                ₹{finalAmount.toLocaleString('en-IN')}
              </div>
            </div>

            <button
              onClick={onCheckout}
              className="bg-[#fb641b] hover:bg-[#e05615] text-white font-bold text-xs sm:text-sm px-6 py-2.5 sm:py-3 rounded shadow uppercase tracking-wide flex items-center gap-2 active:scale-95 transition-all"
            >
              <span>PLACE ORDER</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
