'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getSubcategoryById } from '@/lib/categories';
import { scrapeProducts, calculateCategoryStats, analyzeKeywords, analyzeTrends } from '@/lib/scraper';
import { useStore } from '@/lib/store';
import { Product, CategoryStats, KeywordAnalysis } from '@/types';
import Link from 'next/link';
import { ChevronRight, Home, Download, Copy, Image as ImageIcon, Filter, Loader2 } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import StatsSection from '@/components/StatsSection';
import KeywordSection from '@/components/KeywordSection';
import TrendSection from '@/components/TrendSection';
import FilterPanel from '@/components/FilterPanel';
import { exportToCSV, exportToJSON } from '@/lib/utils';

export default function SubcategoryPage() {
  const params = useParams();
  const subcategoryId = params.id as string;
  const subcategoryData = getSubcategoryById(subcategoryId);

  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<CategoryStats | null>(null);
  const [keywords, setKeywords] = useState<KeywordAnalysis[]>([]);
  const [trends, setTrends] = useState<any[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const { filteredProducts, setProducts } = useStore();

  useEffect(() => {
    if (subcategoryData) {
      loadData();
    }
  }, [subcategoryId]);

  const loadData = async () => {
    setLoading(true);
    try {
      const products = await scrapeProducts(subcategoryId, subcategoryData!.category.id);
      setProducts(products);
      setStats(calculateCategoryStats(products));
      setKeywords(analyzeKeywords(products));
      setTrends(analyzeTrends(products));
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!subcategoryData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">زیردسته یافت نشد</h1>
          <Link href="/" className="btn-primary">
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    );
  }

  const { category, subcategory } = subcategoryData;

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <Link href="/" className="hover:text-primary-600 flex items-center gap-1">
              <Home className="w-4 h-4" />
              خانه
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href={`/category/${category.id}`} className="hover:text-primary-600">
              {category.name}
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="font-medium text-gray-800">{subcategory.name}</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{subcategory.name}</h1>
              <p className="text-gray-600 mt-1">{subcategory.nameEn}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn-secondary flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                فیلترها
              </button>
              <button
                onClick={() => exportToCSV(filteredProducts)}
                className="btn-secondary flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                CSV
              </button>
              <button
                onClick={() => exportToJSON(filteredProducts)}
                className="btn-secondary flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                JSON
              </button>
            </div>
          </div>
        </div>
      </header>

      {loading ? (
        <div className="container mx-auto px-4 py-20 text-center">
          <Loader2 className="w-12 h-12 text-white animate-spin mx-auto mb-4" />
          <p className="text-white text-xl">در حال بارگذاری داده‌ها...</p>
        </div>
      ) : (
        <div className="container mx-auto px-4 py-8">
          {/* Filter Panel */}
          {showFilters && <FilterPanel products={filteredProducts} />}

          {/* Statistics Section */}
          {stats && <StatsSection stats={stats} />}

          {/* Keyword Analysis */}
          {keywords.length > 0 && <KeywordSection keywords={keywords} />}

          {/* Trend Analysis */}
          {trends.length > 0 && <TrendSection trends={trends} />}

          {/* Products Grid */}
          <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                محصولات ({filteredProducts.length})
              </h2>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                هیچ محصولی یافت نشد
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
