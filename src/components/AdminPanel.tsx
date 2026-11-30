import React, { useState, useMemo } from 'react';
import type { Product } from '../types';
import { ProductCard } from './ProductCard';
import {
  Package,
  Plus,
  Trash2,
  Search,
  ArrowLeft,
  Check,
  Eye,
  Sparkles,
  Lock,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Layers
} from 'lucide-react';

interface AdminPanelProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onToggleStock: (productId: string) => void;
  onClose: () => void;
  onPreviewProduct: (product: Product) => void;
}

// Preset photo collections for quick testing
const PRESET_IMAGE_PACKS = [
  {
    name: 'Ethnic Silk Saree',
    category: 'fashion',
    subCategory: 'Sarees & Silk',
    tileId: 'sbc-1',
    brand: 'Virasat Weaves',
    title: 'Handloom Kanjivaram Zari Soft Silk Saree with Contrast Pallu',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80'
    ],
    price: 3299,
    originalPrice: 7999,
    sizes: ['Free Size']
  },
  {
    name: 'Men Oxford Shirt',
    category: 'fashion',
    subCategory: 'Casual Wear',
    tileId: 'sbc-2',
    brand: 'Urban Thread Co.',
    title: 'Pure Washed Linen Oxford Slim Fit Casual Shirt',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80'
    ],
    price: 1899,
    originalPrice: 4299,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    name: 'White Retro Sneakers',
    category: 'fashion',
    subCategory: "Men's Footwear",
    tileId: 'sbc-14',
    brand: 'KicksCraft',
    title: 'Retro Leather Low-Top Court Sneakers with Cushioned Insole',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80'
    ],
    price: 2499,
    originalPrice: 5999,
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10']
  },
  {
    name: 'Analog Watch',
    category: 'fashion',
    subCategory: 'Watches',
    tileId: 'sbc-10',
    brand: 'Aethelgard',
    title: 'Automatic Skeleton Movement Leather Strap Luxury Wristwatch',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80'
    ],
    price: 4999,
    originalPrice: 12999,
    sizes: ['Onesize']
  },
  {
    name: 'ANC Wireless Headphones',
    category: 'electronics',
    subCategory: 'Headphones & Audio',
    tileId: 'sbc-21',
    brand: 'SoundPulse',
    title: 'Studio Pro Active Noise Cancelling Over-Ear Headphones with 40h Battery',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80'
    ],
    price: 3999,
    originalPrice: 8999,
    sizes: ['Standard']
  },
  {
    name: 'Flagship 5G Smartphone',
    category: 'mobiles',
    subCategory: 'Smartphones',
    tileId: 'sbc-1',
    brand: 'Nexus Prime',
    title: 'Horizon 12 Pro 5G (12GB RAM, 256GB Storage, 120Hz AMOLED)',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80'
    ],
    price: 34999,
    originalPrice: 49999,
    sizes: ['256GB']
  }
];

export const AdminPanel: React.FC<AdminPanelProps> = ({
  products,
  onAddProduct,
  onDeleteProduct,
  onToggleStock,
  onClose,
  onPreviewProduct
}) => {
  // Simple seller authentication gate
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('trendkart_admin_auth') === 'true';
  });
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Active view tab: 'catalog' | 'add'
  const [activeTab, setActiveTab] = useState<'catalog' | 'add'>('catalog');
  const [tableSearch, setTableSearch] = useState('');
  const [tableFilter, setTableFilter] = useState<'all' | 'custom' | 'out_of_stock'>('all');

  // New Product Form State
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('fashion');
  const [subCategory, setSubCategory] = useState('Ethnic Wear');
  const [tileId, setTileId] = useState('sbc-1');
  const [price, setPrice] = useState<number>(1499);
  const [originalPrice, setOriginalPrice] = useState<number>(3999);
  const [image, setImage] = useState('https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80');
  const [additionalImages, setAdditionalImages] = useState<string>('https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80');
  const [selectedSizes, setSelectedSizes] = useState<string[]>(['S', 'M', 'L', 'XL']);
  const [fAssured, setFAssured] = useState(true);
  const [freeDelivery, setFreeDelivery] = useState(true);
  const [deliveryDate, setDeliveryDate] = useState('Tomorrow by 11 AM');
  const [bankOffer, setBankOffer] = useState('10% Instant Discount on HDFC Bank Cards');
  const [tag, setTag] = useState('Trending Seller');
  const [badge, setBadge] = useState('New Arrival');
  const [spec1, setSpec1] = useState('100% Premium Certified Craftsmanship');
  const [spec2, setSpec2] = useState('Breathable & Comfort-Engineered Fabric');
  const [spec3, setSpec3] = useState('Hassle-Free 7 Days Replacement Guarantee');

  // Compute discount percentage dynamically
  const discountPercentage = useMemo(() => {
    if (originalPrice <= 0 || price >= originalPrice) return 0;
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  }, [price, originalPrice]);

  // Handle Admin Login
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      (adminEmail === 'admin@trendkart.com' && adminPassword === 'admin123') ||
      adminPassword === 'admin'
    ) {
      setIsAdminAuthenticated(true);
      localStorage.setItem('trendkart_admin_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('Invalid credentials. Use demo: admin@trendkart.com / admin123');
    }
  };

  const handleQuickDemoLogin = () => {
    setIsAdminAuthenticated(true);
    localStorage.setItem('trendkart_admin_auth', 'true');
    setAuthError('');
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    localStorage.removeItem('trendkart_admin_auth');
  };

  // Populate from preset
  const handleApplyPreset = (preset: typeof PRESET_IMAGE_PACKS[0]) => {
    setTitle(preset.title);
    setBrand(preset.brand);
    setCategory(preset.category);
    setSubCategory(preset.subCategory);
    setTileId(preset.tileId);
    setPrice(preset.price);
    setOriginalPrice(preset.originalPrice);
    setImage(preset.image);
    setAdditionalImages(preset.additionalImages.join(', '));
    setSelectedSizes(preset.sizes);
  };

  // Toggle size chip
  const handleToggleSize = (size: string) => {
    setSelectedSizes((prev) => {
      if (prev.includes(size)) {
        return prev.filter((s) => s !== size);
      } else {
        return [...prev, size];
      }
    });
  };

  // Publish Product Submission
  const handleSubmitProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !brand.trim() || !image.trim() || price <= 0) {
      alert('Please fill out all required fields with valid pricing!');
      return;
    }

    const additionalImgsArray = additionalImages
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newProduct: Product = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      brand: brand.trim(),
      category,
      subCategory: subCategory.trim() || 'General',
      tileId: tileId || undefined,
      price: Number(price),
      originalPrice: Number(originalPrice) || Number(price),
      discountPercentage,
      rating: 4.5,
      ratingCount: 1,
      reviewCount: 0,
      image: image.trim(),
      additionalImages: additionalImgsArray.length > 0 ? additionalImgsArray : [image.trim()],
      sizes: selectedSizes.length > 0 ? selectedSizes : ['Free Size'],
      fAssured,
      freeDelivery,
      deliveryDate: deliveryDate.trim() || '2-3 Business Days',
      specs: [spec1, spec2, spec3].filter(Boolean),
      bankOffer: bankOffer.trim() || undefined,
      tag: tag.trim() || undefined,
      badge: badge.trim() || undefined,
      inStock: true,
      isCustomProduct: true
    };

    onAddProduct(newProduct);
    setActiveTab('catalog');
  };

  // Filter products for the management table
  const filteredTableProducts = useMemo(() => {
    return products.filter((p) => {
      if (tableFilter === 'custom' && !p.isCustomProduct && !p.id.startsWith('custom-')) {
        return false;
      }
      if (tableFilter === 'out_of_stock' && p.inStock) {
        return false;
      }
      if (tableSearch) {
        const query = tableSearch.toLowerCase();
        return (
          p.title.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          (p.subCategory && p.subCategory.toLowerCase().includes(query))
        );
      }
      return true;
    });
  }, [products, tableFilter, tableSearch]);

  const customProductsCount = products.filter(
    (p) => p.isCustomProduct || p.id.startsWith('custom-')
  ).length;

  // Real-time Preview Product instance
  const previewProduct: Product = useMemo(() => {
    const additionalImgsArray = additionalImages
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    return {
      id: 'preview-draft',
      title: title || 'Product Name Preview',
      brand: brand || 'BRAND NAME',
      category,
      subCategory: subCategory || 'Category',
      price: Number(price) || 999,
      originalPrice: Number(originalPrice) || 1999,
      discountPercentage,
      rating: 4.7,
      ratingCount: 1420,
      reviewCount: 180,
      image: image || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
      additionalImages: additionalImgsArray.length > 0 ? additionalImgsArray : [image],
      sizes: selectedSizes.length > 0 ? selectedSizes : ['Free Size'],
      fAssured,
      freeDelivery,
      deliveryDate: deliveryDate || 'Tomorrow by 11 AM',
      specs: [spec1, spec2, spec3].filter(Boolean),
      bankOffer: bankOffer || undefined,
      tag: tag || 'Trending',
      badge: badge || 'New',
      inStock: true
    };
  }, [
    title,
    brand,
    category,
    subCategory,
    price,
    originalPrice,
    discountPercentage,
    image,
    additionalImages,
    selectedSizes,
    fAssured,
    freeDelivery,
    deliveryDate,
    spec1,
    spec2,
    spec3,
    bankOffer,
    tag,
    badge
  ]);

  // LOGIN GATE VIEW
  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 text-gray-100 flex flex-col font-sans select-none">
        {/* Top Minimal Bar */}
        <div className="border-b border-slate-800 bg-slate-950/70 px-4 sm:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-[#2874f0] flex items-center justify-center text-white font-black italic text-base shadow-sm">
              T
            </div>
            <span className="font-bold text-white text-base">TrendKart Seller Central</span>
          </div>
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Store</span>
          </button>
        </div>

        {/* Center Login Card */}
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md bg-slate-800/90 border border-slate-700 rounded-xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
            <div className="w-12 h-12 bg-blue-600/20 border border-blue-500/30 text-blue-400 rounded-xl flex items-center justify-center mb-4">
              <Lock className="w-6 h-6" />
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Seller &amp; Admin Portal
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Sign in to manage inventory, publish new products, and track catalog performance.
            </p>

            {authError && (
              <div className="mt-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Seller Email
                </label>
                <input
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="admin@trendkart.com"
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="admin123"
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
              >
                Sign In to Dashboard
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-slate-700/60">
              <div className="text-center text-xs text-slate-400 mb-3">Or explore instantly:</div>
              <button
                onClick={handleQuickDemoLogin}
                className="w-full py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>1-Click Demo Seller Login</span>
              </button>
            </div>

            <div className="mt-4 text-center">
              <span className="text-[11px] text-slate-500">
                Demo Credentials: <strong className="text-slate-400">admin@trendkart.com</strong> / <strong className="text-slate-400">admin123</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // AUTHENTICATED ADMIN DASHBOARD VIEW
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans select-none">
      
      {/* 1. Header Bar */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-md bg-[#2874f0] flex items-center justify-center text-white font-black italic text-base shadow-sm">
                T
              </div>
              <div>
                <div className="font-extrabold text-sm sm:text-base text-white tracking-tight flex items-center gap-2">
                  <span>TrendKart Seller Central</span>
                  <span className="text-[10px] uppercase font-bold bg-blue-500/20 text-blue-400 border border-blue-400/30 px-1.5 py-0.2 rounded">
                    Admin
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 hidden sm:block">
                  Inventory &amp; Product Management Console
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
              <span>View Customer Store</span>
            </button>

            <button
              onClick={handleAdminLogout}
              className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-lg text-xs font-bold transition-colors cursor-pointer"
            >
              Logout
            </button>
          </div>

        </div>
      </header>

      {/* 2. Metrics & Tab Bar */}
      <div className="border-b border-slate-800 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl shadow-xs">
              <div className="text-xs font-medium text-slate-400 flex items-center justify-between">
                <span>Total Catalog</span>
                <Package className="w-4 h-4 text-blue-400" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-white mt-1">
                {products.length}
              </div>
              <div className="text-[11px] text-emerald-400 mt-0.5">Live on Store</div>
            </div>

            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl shadow-xs">
              <div className="text-xs font-medium text-slate-400 flex items-center justify-between">
                <span>Custom Added</span>
                <Sparkles className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-amber-400 mt-1">
                {customProductsCount}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">Saved in Local Storage</div>
            </div>

            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl shadow-xs">
              <div className="text-xs font-medium text-slate-400 flex items-center justify-between">
                <span>Departments</span>
                <Layers className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-white mt-1">9</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Fashion, Tech, Home...</div>
            </div>

            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl shadow-xs">
              <div className="text-xs font-medium text-slate-400 flex items-center justify-between">
                <span>Trend Assured</span>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-emerald-400 mt-1">
                {products.filter((p) => p.fAssured).length}
              </div>
              <div className="text-[11px] text-emerald-500 mt-0.5">Verified Quality</div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('catalog')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'catalog'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Products Catalog ({products.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('add')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'add'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>+ Add New Product</span>
            </button>
          </div>

        </div>
      </div>

      {/* 3. Main Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full">
        
        {/* VIEW A: PRODUCTS CATALOG TABLE */}
        {activeTab === 'catalog' && (
          <div className="space-y-4">
            
            {/* Table Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900 p-3 rounded-xl border border-slate-800">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  placeholder="Search products by title, brand, category..."
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setTableFilter('all')}
                  className={`px-3 py-1 rounded-md text-xs font-bold cursor-pointer transition-colors ${
                    tableFilter === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  All ({products.length})
                </button>
                <button
                  onClick={() => setTableFilter('custom')}
                  className={`px-3 py-1 rounded-md text-xs font-bold cursor-pointer transition-colors ${
                    tableFilter === 'custom'
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  My Custom ({customProductsCount})
                </button>
                <button
                  onClick={() => setTableFilter('out_of_stock')}
                  className={`px-3 py-1 rounded-md text-xs font-bold cursor-pointer transition-colors ${
                    tableFilter === 'out_of_stock'
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Out of Stock ({products.filter((p) => !p.inStock).length})
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                    <tr>
                      <th className="py-3 px-4">Product</th>
                      <th className="py-3 px-3">Brand &amp; Dept</th>
                      <th className="py-3 px-3">Price / MRP</th>
                      <th className="py-3 px-3">Discount</th>
                      <th className="py-3 px-3">Stock Status</th>
                      <th className="py-3 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filteredTableProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.image}
                              alt={p.title}
                              className="w-11 h-13 object-cover rounded bg-slate-800 flex-shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="font-bold text-white truncate max-w-xs sm:max-w-sm">
                                {p.title}
                              </div>
                              <div className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                                <span>ID: {p.id}</span>
                                {p.isCustomProduct && (
                                  <span className="text-[9px] bg-amber-500/20 text-amber-300 border border-amber-400/30 px-1 rounded font-bold">
                                    CUSTOM
                                  </span>
                                )}
                                {p.fAssured && (
                                  <span className="text-[9px] bg-blue-500/20 text-blue-400 px-1 rounded font-bold">
                                    ✓ ASSURED
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <div className="font-semibold text-white uppercase">{p.brand}</div>
                          <div className="text-[11px] text-slate-400 capitalize">
                            {p.category} {p.subCategory ? `• ${p.subCategory}` : ''}
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <div className="font-bold text-white">
                            ₹{p.price.toLocaleString('en-IN')}
                          </div>
                          <div className="text-[11px] text-slate-500 line-through">
                            ₹{p.originalPrice.toLocaleString('en-IN')}
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <span className="text-emerald-400 font-bold">
                            {p.discountPercentage}% OFF
                          </span>
                        </td>

                        <td className="py-3 px-3">
                          <button
                            onClick={() => onToggleStock(p.id)}
                            className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider cursor-pointer ${
                              p.inStock
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            }`}
                          >
                            {p.inStock ? 'In Stock' : 'Out of Stock'}
                          </button>
                        </td>

                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => onPreviewProduct(p)}
                              title="Preview product in store view"
                              className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-blue-400 hover:text-white transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm(`Delete "${p.title}" from store?`)) {
                                  onDeleteProduct(p.id);
                                }
                              }}
                              title="Delete product"
                              className="p-1.5 rounded bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredTableProducts.length === 0 && (
                <div className="py-12 text-center text-slate-400 text-xs">
                  No products found matching your search criteria.
                </div>
              )}
            </div>

          </div>
        )}

        {/* VIEW B: ADD NEW PRODUCT FORM + LIVE CARD PREVIEW */}
        {activeTab === 'add' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Form: 8 cols */}
            <form 
              onSubmit={handleSubmitProduct}
              className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-7 shadow-xl space-y-6"
            >
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                  <Plus className="w-5 h-5 text-blue-400" />
                  <span>Publish New Product to Marketplace</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Your product will immediately become searchable and appear in department rails.
                </p>
              </div>

              {/* Quick Presets Picker */}
              <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-lg">
                <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Quick Autofill Sample Templates:</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_IMAGE_PACKS.map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => handleApplyPreset(preset)}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white rounded text-[11px] font-semibold transition-colors cursor-pointer"
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* 1. Basic Details */}
              <div className="space-y-4">
                <div className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b border-slate-800 pb-1">
                  1. Title &amp; Classification
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Pure Zari Banarasi Soft Silk Saree with Blouse Piece"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Brand Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      placeholder="e.g. Manyavar, Biba, Nike..."
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Department / Category *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
                    >
                      <option value="fashion">Fashion</option>
                      <option value="mobiles">Mobiles &amp; Tablets</option>
                      <option value="electronics">Electronics &amp; Audio</option>
                      <option value="appliances">TV &amp; Appliances</option>
                      <option value="home">Home &amp; Furniture</option>
                      <option value="beauty">Beauty &amp; Grooming</option>
                      <option value="grocery">Grocery &amp; Staples</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      SubCategory Tag
                    </label>
                    <input
                      type="text"
                      value={subCategory}
                      onChange={(e) => setSubCategory(e.target.value)}
                      placeholder="e.g. Ethnic Wear, Sarees & Silk..."
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Target Category Tile (Optional - Links to Shop By Category)
                  </label>
                  <select
                    value={tileId}
                    onChange={(e) => setTileId(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
                  >
                    <option value="sbc-1">Ethnic Wear (Tile #1)</option>
                    <option value="sbc-2">Casual Wear (Tile #2)</option>
                    <option value="sbc-3">Men's Activewear (Tile #3)</option>
                    <option value="sbc-4">Women's Activewear (Tile #4)</option>
                    <option value="sbc-5">Western Wear (Tile #5)</option>
                    <option value="sbc-6">Sportswear (Tile #6)</option>
                    <option value="sbc-10">Watches (Tile #10)</option>
                    <option value="sbc-12">Beauty &amp; Makeup (Tile #12)</option>
                    <option value="sbc-14">Men's Footwear (Tile #14)</option>
                    <option value="sbc-15">Women's Footwear (Tile #15)</option>
                    <option value="sbc-21">Headphones &amp; Audio (Tile #21)</option>
                  </select>
                </div>
              </div>

              {/* 2. Pricing */}
              <div className="space-y-4">
                <div className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b border-slate-800 pb-1">
                  2. Pricing &amp; Discounts
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Selling Price (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={price}
                      onChange={(e) => setPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm font-bold text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Original MRP (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={originalPrice}
                      onChange={(e) => setOriginalPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Discount Auto-Computed
                    </label>
                    <div className="px-3 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-sm font-black text-emerald-400">
                      {discountPercentage}% OFF
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Media & Photography */}
              <div className="space-y-4">
                <div className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b border-slate-800 pb-1">
                  3. Studio Photography (Multi-Angle Slider)
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Primary Image URL *
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      required
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Additional Angles (Comma Separated for Hover Auto-Slider)
                  </label>
                  <input
                    type="text"
                    value={additionalImages}
                    onChange={(e) => setAdditionalImages(e.target.value)}
                    placeholder="url1, url2..."
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* 4. Sizes & Assurances */}
              <div className="space-y-4">
                <div className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b border-slate-800 pb-1">
                  4. Available Sizes &amp; Assurances
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    Select Available Sizes:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Free Size', 'Onesize', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'UK 7', 'UK 8', 'UK 9', 'UK 10', '128GB', '256GB'].map(
                      (sz) => {
                        const isSelected = selectedSizes.includes(sz);
                        return (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => handleToggleSize(sz)}
                            className={`px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-blue-600 text-white shadow-xs'
                                : 'bg-slate-800 text-slate-400 hover:text-white'
                            }`}
                          >
                            {sz}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={fAssured}
                      onChange={(e) => setFAssured(e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="text-xs text-slate-200 font-semibold">
                      Enable Trend Assured (Verified Quality Badge)
                    </span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={freeDelivery}
                      onChange={(e) => setFreeDelivery(e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="text-xs text-slate-200 font-semibold">
                      Free Express Delivery Available
                    </span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Delivery Window
                    </label>
                    <input
                      type="text"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      placeholder="Tomorrow by 11 AM"
                      className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Marketing Tag
                    </label>
                    <input
                      type="text"
                      value={tag}
                      onChange={(e) => setTag(e.target.value)}
                      placeholder="e.g. Festive Bestseller"
                      className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Card Badge
                    </label>
                    <input
                      type="text"
                      value={badge}
                      onChange={(e) => setBadge(e.target.value)}
                      placeholder="e.g. Trending"
                      className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Bank Offer Text (Optional)
                  </label>
                  <input
                    type="text"
                    value={bankOffer}
                    onChange={(e) => setBankOffer(e.target.value)}
                    placeholder="e.g. 10% Instant Discount on HDFC Bank Cards"
                    className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Highlights */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Key Highlights (Bullet Points for Detail View)
                  </label>
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      value={spec1}
                      onChange={(e) => setSpec1(e.target.value)}
                      placeholder="Bullet 1"
                      className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                    />
                    <input
                      type="text"
                      value={spec2}
                      onChange={(e) => setSpec2(e.target.value)}
                      placeholder="Bullet 2"
                      className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                    />
                    <input
                      type="text"
                      value={spec3}
                      onChange={(e) => setSpec3(e.target.value)}
                      placeholder="Bullet 3"
                      className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('catalog')}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold uppercase tracking-wider shadow-lg shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Publish Product Live</span>
                </button>
              </div>
            </form>

            {/* Right Side: 4 cols Live Real-Time Interactive Card Preview */}
            <div className="lg:col-span-4 sticky top-24 space-y-4">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <div className="text-xs font-bold text-white uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>Live Store Card Preview</span>
                  <span className="text-[10px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded font-mono">
                    Real-time
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mb-4">
                  Hover over the preview below to test the multi-angle auto-slider, wishlist button, and sizes pill!
                </p>

                {/* Card preview wrapper with white background matching actual store */}
                <div className="bg-white p-3 rounded-lg shadow-md max-w-[280px] mx-auto">
                  <ProductCard
                    product={previewProduct}
                    isWishlisted={false}
                    onToggleWishlist={() => {}}
                    onAddToCart={() => {}}
                    onOpenQuickView={() => {}}
                  />
                </div>
              </div>

              <div className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-xl text-xs text-slate-400 space-y-2">
                <div className="font-bold text-slate-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Instant Persistence</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  Every product you publish is instantly added to the live catalog and saved in your browser's <code className="text-blue-400 font-mono">localStorage</code>. It survives page refreshes and server restarts!
                </p>
              </div>
            </div>

          </div>
        )}

      </main>

    </div>
  );
};
