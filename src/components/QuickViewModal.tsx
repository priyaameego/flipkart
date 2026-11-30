import React, { useState } from 'react';
import type { Product } from '../types';
import { 
  X, 
  Star, 
  Heart, 
  ShoppingBag, 
  ArrowRight, 
  ShieldCheck, 
  MapPin, 
  Tag, 
  CheckCircle2, 
  RotateCcw
} from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  selectedPincode: string;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  selectedPincode
}) => {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [pincodeInput, setPincodeInput] = useState(selectedPincode);
  const [deliveryConfirmed, setDeliveryConfirmed] = useState(true);

  const images = product.additionalImages && product.additionalImages.length > 0
    ? [product.image, ...product.additionalImages]
    : [product.image];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fadeIn">
      {/* Backdrop */}
      <div 
        onClick={onClose} 
        className="fixed inset-0 bg-black/60 transition-opacity" 
      />

      {/* Modal Dialog */}
      <div className="relative bg-white rounded-md shadow-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto z-10 flex flex-col md:flex-row">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 z-20 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Media & CTAs */}
        <div className="md:w-1/2 p-5 sm:p-6 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col justify-between">
          <div className="relative">
            {/* Wishlist Button */}
            <button
              onClick={() => onToggleWishlist(product)}
              className={`absolute top-0 right-0 p-2 rounded-full border shadow-xs transition-transform active:scale-125 z-10 ${
                isWishlisted 
                  ? 'bg-rose-50 border-rose-200 text-rose-600' 
                  : 'bg-white border-gray-200 text-gray-400 hover:text-rose-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500' : ''}`} />
            </button>

            {/* Main Image */}
            <div className="w-full h-64 sm:h-72 flex items-center justify-center p-4">
              <img
                src={selectedImage}
                alt={product.title}
                className="max-h-full max-w-full object-contain transition-all duration-300"
              />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-2 justify-center mt-3">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-12 h-12 p-1 border rounded cursor-pointer transition-all ${
                      selectedImage === img ? 'border-blue-600 ring-1 ring-blue-600' : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Action CTAs */}
          <div className="grid grid-cols-2 gap-3 mt-6">
            <button
              onClick={() => {
                onAddToCart(product);
              }}
              className="py-3 px-4 bg-[#ff9f00] hover:bg-[#e68e00] text-white font-bold text-xs sm:text-sm rounded shadow flex items-center justify-center gap-2 uppercase tracking-wider active:scale-95 transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>

            <button
              onClick={() => {
                onBuyNow(product);
              }}
              className="py-3 px-4 bg-[#fb641b] hover:bg-[#e05615] text-white font-bold text-xs sm:text-sm rounded shadow flex items-center justify-center gap-2 uppercase tracking-wider active:scale-95 transition-all"
            >
              <ArrowRight className="w-4 h-4" />
              <span>Buy Now</span>
            </button>
          </div>
        </div>

        {/* Right Column: Information & Details */}
        <div className="md:w-1/2 p-5 sm:p-6 flex flex-col justify-between overflow-y-auto">
          <div>
            {/* Breadcrumb */}
            <div className="text-[11px] text-gray-500 mb-1 flex items-center gap-1 capitalize">
              <span>Home</span> &gt; <span>{product.category}</span> &gt; <span>{product.brand}</span>
            </div>

            {/* Title */}
            <h2 className="text-base sm:text-lg font-bold text-gray-900 leading-snug mb-2">
              {product.title}
            </h2>

            {/* Ratings & TrendKart Assured */}
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center gap-1 bg-[#388e3c] text-white px-2 py-0.5 rounded text-xs font-bold">
                <span>{product.rating}</span>
                <Star className="w-3 h-3 fill-white" />
              </div>
              <span className="text-xs text-gray-500 font-semibold">
                {product.ratingCount.toLocaleString('en-IN')} Ratings &amp; {product.reviewCount.toLocaleString('en-IN')} Reviews
              </span>

              {product.fAssured && (
                <div className="flex items-center gap-0.5 bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded text-xs font-bold text-[#2874f0]">
                  <span>✓</span>
                  <span className="text-amber-500 ml-0.5">Assured</span>
                </div>
              )}
            </div>

            {/* Special Price Tag */}
            <div className="text-xs text-[#388e3c] font-bold mb-1">
              Special Price
            </div>

            {/* Price Row */}
            <div className="flex items-baseline gap-3 mb-3">
              <span className="text-2xl font-black text-gray-900">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-sm text-gray-400 line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-sm font-extrabold text-[#388e3c]">
                {product.discountPercentage}% off
              </span>
            </div>

            {/* Available Bank Offers */}
            <div className="border-t border-b border-gray-100 py-3 my-3">
              <div className="text-xs font-bold text-gray-800 mb-2 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-blue-600" />
                <span>Available Offers</span>
              </div>
              <ul className="space-y-1.5 text-xs text-gray-700">
                <li className="flex items-start gap-1.5">
                  <span className="text-[#388e3c] font-bold">Bank Offer:</span>
                  <span>10% Instant Discount on HDFC Bank Credit Card, up to ₹1,500</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-[#388e3c] font-bold">Special Price:</span>
                  <span>Get extra 12% off on orders above ₹2,000 (included in price)</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-[#388e3c] font-bold">Partner Offer:</span>
                  <span>Sign-up for TrendKart Pay Later &amp; get free ₹500 shopping voucher</span>
                </li>
              </ul>
            </div>

            {/* Delivery Pincode Checker */}
            <div className="mb-4">
              <div className="text-xs font-bold text-gray-700 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-gray-500" />
                <span>Delivery & Services</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincodeInput}
                  onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, ''))}
                  className="border border-gray-300 rounded px-2.5 py-1 text-xs w-32 focus:border-blue-500 focus:outline-none"
                  placeholder="Enter Pincode"
                />
                <button
                  type="button"
                  onClick={() => setDeliveryConfirmed(pincodeInput.length === 6)}
                  className="text-xs font-bold text-[#2874f0] hover:text-blue-700 hover:underline"
                >
                  Check
                </button>
              </div>

              {deliveryConfirmed && (
                <div className="mt-2 text-xs text-gray-600 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#388e3c]" />
                  <span>
                    Delivery by <strong className="text-gray-900">{product.deliveryDate}</strong> |{' '}
                    <span className="text-[#388e3c] font-bold">Free</span>
                  </span>
                </div>
              )}
            </div>

            {/* Specifications Highlights */}
            {product.specs && product.specs.length > 0 && (
              <div className="mb-4">
                <div className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Highlights
                </div>
                <ul className="list-disc pl-4 space-y-1 text-xs text-gray-700">
                  {product.specs.map((spec, i) => (
                    <li key={i}>{spec}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* TrendKart Trust Guarantees */}
          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-100 text-[11px] text-gray-500">
            <div className="flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5 text-blue-600" />
              <span>7 Days Replacement Policy</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>100% Genuine Brand Warranty</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
