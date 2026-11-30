import React from 'react';
import { Home, Grid, Heart, User, ShoppingBag } from 'lucide-react';

interface MobileNavProps {
  cartCount: number;
  wishlistCount?: number;
  onOpenCart: () => void;
  onHomeClick: () => void;
  onCategoryClick: () => void;
  onWishlistClick?: () => void;
  onProfileClick?: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  cartCount,
  wishlistCount = 0,
  onOpenCart,
  onHomeClick,
  onCategoryClick,
  onWishlistClick,
  onProfileClick
}) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg flex items-center justify-around h-14">
      <button
        onClick={onHomeClick}
        className="flex flex-col items-center justify-center flex-1 h-full text-[#2874f0]"
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px] font-bold mt-0.5">Home</span>
      </button>

      <button
        onClick={onCategoryClick}
        className="flex flex-col items-center justify-center flex-1 h-full text-gray-600 hover:text-[#2874f0]"
      >
        <Grid className="w-5 h-5" />
        <span className="text-[10px] font-bold mt-0.5">Categories</span>
      </button>

      <button
        onClick={onWishlistClick || onHomeClick}
        className="relative flex flex-col items-center justify-center flex-1 h-full text-gray-600 hover:text-rose-600"
      >
        <div className="relative">
          <Heart className="w-5 h-5" />
          {wishlistCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-rose-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {wishlistCount}
            </span>
          )}
        </div>
        <span className="text-[10px] font-bold mt-0.5">Wishlist</span>
      </button>

      <button
        onClick={onProfileClick || onHomeClick}
        className="flex flex-col items-center justify-center flex-1 h-full text-gray-600 hover:text-[#2874f0]"
      >
        <User className="w-5 h-5" />
        <span className="text-[10px] font-bold mt-0.5">Profile</span>
      </button>

      <button
        onClick={onOpenCart}
        className="relative flex flex-col items-center justify-center flex-1 h-full text-gray-600 hover:text-[#2874f0]"
      >
        <div className="relative">
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-rose-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
        <span className="text-[10px] font-bold mt-0.5">Bag</span>
      </button>
    </nav>
  );
};
