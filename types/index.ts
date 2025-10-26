export interface Product {
  id: string;
  title: string;
  price: number;
  images: string[];
  description: string;
  viewCount: number;
  salesCount: number;
  rating: number;
  reviewCount: number;
  brand: string;
  listingDate: string;
  category: string;
  subcategory: string;
  url: string;
  conversionRate?: number;
}

export interface Category {
  id: string;
  name: string;
  nameEn: string;
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  name: string;
  nameEn: string;
  categoryId: string;
}

export interface CategoryStats {
  totalProducts: number;
  averagePrice: number;
  topBrands: { brand: string; count: number }[];
  topTitles: { title: string; salesCount: number; viewCount: number }[];
  priceRanges: { range: string; count: number }[];
}

export interface TrendData {
  productId: string;
  title: string;
  trend: 'growing' | 'declining' | 'stable';
  changePercent: number;
}

export interface KeywordAnalysis {
  keyword: string;
  frequency: number;
  averageSales: number;
  averageViews: number;
}

export interface FilterOptions {
  priceMin?: number;
  priceMax?: number;
  brands?: string[];
  sortBy?: 'price' | 'views' | 'sales' | 'rating' | 'date';
  sortOrder?: 'asc' | 'desc';
  dateFrom?: string;
  dateTo?: string;
}
