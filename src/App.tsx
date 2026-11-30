import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { TgifDeals } from './components/TgifDeals';
import { ShopByCategorySection } from './components/ShopByCategorySection';
import { CategoryPage } from './components/CategoryPage';
import { BankTicker } from './components/BankTicker';
import { DealRail } from './components/DealRail';
import { ProductGridSection } from './components/ProductGridSection';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { CheckoutPage } from './components/CheckoutPage';
import { LoginPage } from './components/LoginPage';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import type { ToastMessage } from './components/Toast';
import { MobileNav } from './components/MobileNav';
import { PRODUCTS, DEAL_RAILS } from './data/mockData';
import type { Product, CartItem, ShopByCategoryTile, TgifDeal } from './types';

export function App() {
  // Master Products Catalog state (Includes default products + any custom products saved in localStorage)
  const [productsList, setProductsList] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('trendkart_custom_products');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return [...parsed, ...PRODUCTS];
        }
      }
    } catch (e) {
      console.error('Error loading custom products:', e);
    }
    return PRODUCTS;
  });

  // Admin / Seller Panel state
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Cart state: start with 1 item (Sony Headphones) for realistic initial preview
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: PRODUCTS[4], quantity: 1 }
  ]);

  // Wishlist state: start with iPhone 15 favorited
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(new Set(['mob-2']));

  // Filtering & Search
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCategoryTitle, setSelectedCategoryTitle] = useState<string>('');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('');
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Location / Pincode
  const [selectedPincode, setSelectedPincode] = useState('560001');

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Dedicated Checkout Page state
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState<CartItem[]>([]);

  // Admin Product Catalog Handlers
  const handleAddProduct = (newProduct: Product) => {
    setProductsList((prev) => {
      const next = [newProduct, ...prev];
      const customOnly = next.filter((p) => p.isCustomProduct || p.id.startsWith('custom-'));
      localStorage.setItem('trendkart_custom_products', JSON.stringify(customOnly));
      return next;
    });
    addToast('info', 'Product Published!', `"${newProduct.title.slice(0, 30)}..." is now live in store`);
  };

  const handleDeleteProduct = (productId: string) => {
    setProductsList((prev) => {
      const next = prev.filter((p) => p.id !== productId);
      const customOnly = next.filter((p) => p.isCustomProduct || p.id.startsWith('custom-'));
      localStorage.setItem('trendkart_custom_products', JSON.stringify(customOnly));
      return next;
    });
    addToast('info', 'Product Removed', 'Item was deleted from store catalog');
  };

  const handleToggleStock = (productId: string) => {
    setProductsList((prev) => {
      const next = prev.map((p) => (p.id === productId ? { ...p, inStock: !p.inStock } : p));
      const customOnly = next.filter((p) => p.isCustomProduct || p.id.startsWith('custom-'));
      localStorage.setItem('trendkart_custom_products', JSON.stringify(customOnly));
      return next;
    });
  };

  // User Authentication State (Default false so the authentic login page appears first as requested)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; phone: string } | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'cart' | 'wishlist' | 'info', title: string, description?: string) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, type, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });

    addToast('cart', 'Added to Bag', `${product.title.slice(0, 32)}...`);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    addToast('info', 'Item Removed from Bag');
  };

  // Wishlist toggle
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      const next = new Set(prev);
      if (next.has(product.id)) {
        next.delete(product.id);
        addToast('wishlist', 'Removed from Wishlist', product.title.slice(0, 32));
      } else {
        next.add(product.id);
        addToast('wishlist', 'Saved to Wishlist', product.title.slice(0, 32));
      }
      return next;
    });
  };

  // Buy Now -> Opens dedicated Checkout Page
  const handleBuyNow = (product: Product) => {
    setCheckoutItems([{ product, quantity: 1 }]);
    setQuickViewProduct(null);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Checkout from CartDrawer -> Opens dedicated Checkout Page
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      addToast('info', 'Your Bag is Empty');
      return;
    }
    setCheckoutItems([...cartItems]);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateCheckoutQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCheckoutItem(productId);
      return;
    }
    setCheckoutItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
    setCartItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveCheckoutItem = (productId: string) => {
    setCheckoutItems((prev) => prev.filter((item) => item.product.id !== productId));
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    addToast('info', 'Item Removed from Checkout');
  };

  const handleOrderSuccess = (orderId: string) => {
    setCartItems([]);
    addToast('info', 'Order Confirmed', `Order #${orderId} is being processed`);
  };

  const handleSelectCategoryTile = (tile: ShopByCategoryTile) => {
    setSelectedCategory(tile.category);
    setSelectedCategoryTitle(tile.title);
    setSelectedSubCategory(tile.subCategory || '');
    setSelectedTileId(tile.id);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTgifDeal = (deal: TgifDeal) => {
    setSelectedCategory(deal.category);
    setSelectedCategoryTitle(deal.title);
    setSelectedSubCategory('');
    setSelectedTileId(null);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetToHome = () => {
    setSelectedCategory(null);
    setSelectedCategoryTitle('');
    setSelectedSubCategory('');
    setSelectedTileId(null);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // If Seller / Admin Panel is active: render full Admin Dashboard
  if (isAdminOpen) {
    return (
      <div className="min-h-screen bg-slate-950 w-full max-w-full overflow-x-hidden font-sans">
        <AdminPanel
          products={productsList}
          onAddProduct={handleAddProduct}
          onDeleteProduct={handleDeleteProduct}
          onToggleStock={handleToggleStock}
          onClose={() => setIsAdminOpen(false)}
          onPreviewProduct={(product) => {
            setQuickViewProduct(product);
            setIsAdminOpen(false);
          }}
        />
        <Toast toasts={toasts} onDismiss={handleDismissToast} />
      </div>
    );
  }

  // If Checkout Page is active: render full TrendKart Checkout experience
  if (isCheckoutOpen) {
    return (
      <div className="min-h-screen bg-[#f1f2f4] w-full max-w-full overflow-x-hidden font-sans">
        <CheckoutPage
          items={checkoutItems}
          selectedPincode={selectedPincode}
          onUpdateQuantity={handleUpdateCheckoutQuantity}
          onRemoveItem={handleRemoveCheckoutItem}
          onBackToShopping={() => setIsCheckoutOpen(false)}
          onOrderSuccess={handleOrderSuccess}
        />
        <Toast toasts={toasts} onDismiss={handleDismissToast} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f1f2f4] pb-14 md:pb-0 font-sans text-gray-800 w-full max-w-full overflow-x-hidden">
      {/* 1. Integrated Premium Navbar with Text Categories & Mega Menu (Unified across all pages including Login) */}
      <Navbar
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.size}
        onOpenCart={() => setIsCartOpen(true)}
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(selectedCategory === cat ? null : cat);
          setSelectedCategoryTitle('');
          setSelectedSubCategory('');
          setSelectedTileId(null);
          setSearchQuery('');
          if (!isAuthenticated) setIsAuthenticated(true);
        }}
        onSelectSubItem={(item, catId) => {
          setSelectedCategory(catId);
          setSelectedCategoryTitle(item);
          setSelectedSubCategory('');
          setSelectedTileId(null);
          setSearchQuery('');
          if (!isAuthenticated) setIsAuthenticated(true);
          addToast('info', `Showing ${item}`, `in ${catId.toUpperCase()}`);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        searchQuery={searchQuery}
        onSearch={(query) => {
          setSearchQuery(query);
          if (query) {
            setSelectedCategory(null);
            if (!isAuthenticated) setIsAuthenticated(true);
          }
        }}
        selectedPincode={selectedPincode}
        onChangePincode={(pin) => {
          setSelectedPincode(pin);
          addToast('info', 'Delivery Location Updated', `Pincode set to ${pin}`);
        }}
        products={productsList}
        onOpenProduct={(prod) => setQuickViewProduct(prod)}
        userName={currentUser ? currentUser.name : 'Guest'}
        isLoggedIn={!!currentUser}
        onLogout={() => {
          setCurrentUser(null);
          setIsAuthenticated(false);
          addToast('info', 'Logged Out', 'You have returned to the login screen');
        }}
        onOpenLogin={() => {
          setIsAuthenticated(false);
          setSelectedCategory(null);
          setSelectedCategoryTitle('');
          setSelectedSubCategory('');
          setSelectedTileId(null);
          setSearchQuery('');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* VIEW 0: Dedicated Login / Signup Card with the Exact Same Top Navbar */}
        {!isAuthenticated ? (
          <div className="bg-[#fdf0f2] min-h-[calc(100vh-140px)] flex flex-col justify-center">
            <LoginPage
              onLoginSuccess={(userData) => {
                setCurrentUser(userData);
                setIsAuthenticated(true);
                addToast('info', `Welcome, ${userData.name}!`, 'Logged in successfully');
              }}
              onContinueAsGuest={() => {
                setCurrentUser(null);
                setIsAuthenticated(true);
                addToast('info', 'Browsing as Guest', 'Welcome to TrendKart Premium store');
              }}
              cartCount={totalCartCount}
              wishlistCount={wishlistIds.size}
              hideHeader={true}
            />
          </div>
        ) : selectedCategory ? (
          <CategoryPage
            categoryId={selectedCategory}
            categoryTitle={selectedCategoryTitle}
            subCategory={selectedSubCategory}
            tileId={selectedTileId}
            products={productsList}
            onBackToHome={handleResetToHome}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onOpenQuickView={(p) => setQuickViewProduct(p)}
            onBuyNow={handleBuyNow}
          />
        ) : (
          /* VIEW 2: Complete Homepage & Search Results */
          <>
            {/* When not searching: Show rich campaign homepage sections */}
            {!searchQuery && (
              <>
                {/* 2. Hero Promotional Carousel */}
                <HeroCarousel
                  onSelectBannerCategory={(cat) => {
                    setSelectedCategory(cat);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />

                {/* 3. TGIF Deals Section (Matching Reference Image 1) */}
                <TgifDeals onSelectDeal={handleSelectTgifDeal} />

                {/* 4. SHOP BY CATEGORY 6-Column Grid (Matching Reference Images 2 & 3) */}
                <ShopByCategorySection onSelectCategoryTile={handleSelectCategoryTile} />

                {/* 5. Bank Offers & Assurance Ticker */}
                <BankTicker />

                {/* 6. Horizontal Product Deal Rail 1: Best of Electronics */}
                <DealRail
                  dealRail={DEAL_RAILS[0]}
                  wishlistIds={wishlistIds}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                  onOpenQuickView={(p) => setQuickViewProduct(p)}
                  onBuyNow={handleBuyNow}
                  onViewAll={() => setSelectedCategory('electronics')}
                />

                {/* 7. Promotional 3-Card Spotlight Grid */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Promo Card 1 */}
                    <div 
                      onClick={() => setSelectedCategory('mobiles')}
                      className="bg-gradient-to-r from-blue-700 to-indigo-900 rounded p-4 text-white flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-yellow-400 text-gray-900 px-1.5 py-0.5 rounded">
                          HOT LAUNCH
                        </span>
                        <h3 className="text-base font-bold mt-1">Galaxy AI Smartphones</h3>
                        <p className="text-xs text-blue-100 mt-0.5">Extra ₹10,000 Off on Exchange</p>
                      </div>
                      <img
                        src="https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=150&q=80"
                        alt="Phone"
                        className="w-16 h-16 object-contain rounded"
                      />
                    </div>

                    {/* Promo Card 2 */}
                    <div 
                      onClick={() => setSelectedCategory('fashion')}
                      className="bg-gradient-to-r from-purple-800 to-pink-900 rounded p-4 text-white flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-pink-300 text-gray-900 px-1.5 py-0.5 rounded">
                          FASHION CARNIVAL
                        </span>
                        <h3 className="text-base font-bold mt-1">Footwear &amp; Casuals</h3>
                        <p className="text-xs text-purple-100 mt-0.5">Min. 50% - 80% Off</p>
                      </div>
                      <img
                        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=150&q=80"
                        alt="Shoes"
                        className="w-16 h-16 object-contain rounded"
                      />
                    </div>

                    {/* Promo Card 3 */}
                    <div 
                      onClick={() => setSelectedCategory('appliances')}
                      className="bg-gradient-to-r from-teal-800 to-emerald-950 rounded p-4 text-white flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-300 text-gray-900 px-1.5 py-0.5 rounded">
                          SUMMER BLOWOUT
                        </span>
                        <h3 className="text-base font-bold mt-1">5-Star Inverter ACs</h3>
                        <p className="text-xs text-teal-100 mt-0.5">Free Installation worth ₹1,499</p>
                      </div>
                      <img
                        src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=150&q=80"
                        alt="AC"
                        className="w-16 h-16 object-contain rounded"
                      />
                    </div>
                  </div>
                </div>

                {/* 8. Deal Rail 2: Beauty, Food & Daily Staples */}
                <DealRail
                  dealRail={DEAL_RAILS[1]}
                  wishlistIds={wishlistIds}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                  onOpenQuickView={(p) => setQuickViewProduct(p)}
                  onBuyNow={handleBuyNow}
                  onViewAll={() => setSelectedCategory('grocery')}
                />
              </>
            )}

            {/* Active Search Filter Pill */}
            {searchQuery && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
                <div className="bg-white rounded p-3 shadow-xs border border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 font-medium">Filtering by:</span>
                    <span className="bg-amber-50 text-amber-800 border border-amber-200 text-xs px-2.5 py-1 rounded font-semibold">
                      Keyword: "{searchQuery}"
                    </span>
                  </div>
                  <button
                    onClick={handleResetToHome}
                    className="text-xs font-bold text-red-600 hover:underline"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            )}

            {/* 9. Product Grid Section (Deals of the Day, Filters, Sorters) */}
            <ProductGridSection
              products={productsList}
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => setSelectedCategory(cat || null)}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={handleAddToCart}
              onOpenQuickView={(p) => setQuickViewProduct(p)}
              onBuyNow={handleBuyNow}
              searchQuery={searchQuery}
            />

            {/* 10. Deal Rail 3: Home & Kitchen Bonanza */}
            {!searchQuery && (
              <DealRail
                dealRail={DEAL_RAILS[2]}
                wishlistIds={wishlistIds}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onOpenQuickView={(p) => setQuickViewProduct(p)}
                onBuyNow={handleBuyNow}
                onViewAll={() => setSelectedCategory('appliances')}
              />
            )}
          </>
        )}
      </main>

      {/* 11. Clean Modern White Footer (Matching Reference Image 4) */}
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* 12. Mobile Bottom Navigation Bar (Home, Categories, Wishlist, Profile, Bag) */}
      <MobileNav
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.size}
        onOpenCart={() => setIsCartOpen(true)}
        onHomeClick={handleResetToHome}
        onCategoryClick={() => {
          setSelectedCategory('fashion');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onWishlistClick={() => {
          setSearchQuery('iPhone');
          addToast('wishlist', 'Wishlist Items', 'Showing your saved items');
        }}
        onProfileClick={() => {
          if (!currentUser) {
            setIsAuthenticated(false);
          } else {
            addToast('info', `Signed in as ${currentUser.name}`, `+91 ${currentUser.phone}`);
          }
        }}
      />

      {/* 13. Cart Slide-over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        selectedPincode={selectedPincode}
        onCheckout={handleCheckout}
        onOpenQuickView={(p) => {
          setIsCartOpen(false);
          setQuickViewProduct(p);
        }}
      />

      {/* 14. Product Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        isWishlisted={quickViewProduct ? wishlistIds.has(quickViewProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        selectedPincode={selectedPincode}
      />

      {/* 15. Toast Notifications */}
      <Toast toasts={toasts} onDismiss={handleDismissToast} />

    </div>
  );
}

export default App;
