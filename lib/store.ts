import { create } from 'zustand';
import { Product, FilterOptions } from '@/types';

interface AppState {
  products: Product[];
  filteredProducts: Product[];
  selectedCategory: string | null;
  selectedSubcategory: string | null;
  filters: FilterOptions;
  loading: boolean;
  setProducts: (products: Product[]) => void;
  setSelectedCategory: (categoryId: string | null) => void;
  setSelectedSubcategory: (subcategoryId: string | null) => void;
  setFilters: (filters: FilterOptions) => void;
  setLoading: (loading: boolean) => void;
  applyFilters: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  products: [],
  filteredProducts: [],
  selectedCategory: null,
  selectedSubcategory: null,
  filters: {},
  loading: false,

  setProducts: (products) => {
    set({ products, filteredProducts: products });
    get().applyFilters();
  },

  setSelectedCategory: (categoryId) => set({ selectedCategory: categoryId }),

  setSelectedSubcategory: (subcategoryId) => set({ selectedSubcategory: subcategoryId }),

  setFilters: (filters) => {
    set({ filters });
    get().applyFilters();
  },

  setLoading: (loading) => set({ loading }),

  applyFilters: () => {
    const { products, filters } = get();
    let filtered = [...products];

    if (filters.priceMin !== undefined) {
      filtered = filtered.filter(p => p.price >= filters.priceMin!);
    }

    if (filters.priceMax !== undefined) {
      filtered = filtered.filter(p => p.price <= filters.priceMax!);
    }

    if (filters.brands && filters.brands.length > 0) {
      filtered = filtered.filter(p => filters.brands!.includes(p.brand));
    }

    if (filters.dateFrom) {
      filtered = filtered.filter(p => new Date(p.listingDate) >= new Date(filters.dateFrom!));
    }

    if (filters.dateTo) {
      filtered = filtered.filter(p => new Date(p.listingDate) <= new Date(filters.dateTo!));
    }

    if (filters.sortBy) {
      const order = filters.sortOrder === 'desc' ? -1 : 1;
      filtered.sort((a, b) => {
        switch (filters.sortBy) {
          case 'price':
            return (a.price - b.price) * order;
          case 'views':
            return (a.viewCount - b.viewCount) * order;
          case 'sales':
            return (a.salesCount - b.salesCount) * order;
          case 'rating':
            return (a.rating - b.rating) * order;
          case 'date':
            return (new Date(a.listingDate).getTime() - new Date(b.listingDate).getTime()) * order;
          default:
            return 0;
        }
      });
    }

    set({ filteredProducts: filtered });
  },
}));
