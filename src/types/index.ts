export interface Product {
  id: string;
  title: string;
  brand: string;
  category: string;
  subCategory?: string;
  tileId?: string;
  sizes?: string[];
  price: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  ratingCount: number;
  reviewCount: number;
  image: string;
  additionalImages?: string[];
  fAssured: boolean;
  freeDelivery: boolean;
  deliveryDate: string;
  specs: string[];
  bankOffer?: string;
  tag?: string;
  badge?: string;
  inStock: boolean;
  isCustomProduct?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface MegaMenuSection {
  heading: string;
  items: string[];
}

export interface MegaMenuColumn {
  sections: MegaMenuSection[];
}

export interface CategoryItem {
  id: string;
  name: string;
  iconImage: string;
  featuredTag?: string;
  columns?: MegaMenuColumn[];
  subcategories?: string[];
}

export interface TgifDeal {
  id: string;
  title: string;
  discount: string;
  image: string;
  brands: string[];
  category: string;
}

export interface ShopByCategoryTile {
  id: string;
  title: string;
  discount: string;
  image: string;
  category: string;
  subCategory?: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  discount: string;
  buttonText: string;
  category: string;
  bgColor: string;
  bgGradient: string;
  image: string;
  accentColor: string;
}

export interface DealRail {
  id: string;
  title: string;
  subtitle?: string;
  bannerBg: string;
  bannerImage: string;
  bannerTitle: string;
  bannerSubtitle: string;
  viewAllLink: string;
  products: Product[];
}
