import { Product } from '@/types';

/**
 * Simulated scraper for Iranian marketplaces
 * In production, this would use actual web scraping techniques
 */

const sampleTitles = [
  'مبل راحتی 7 نفره مدل کلاسیک',
  'کاناپه ال شکل چرمی با کیفیت عالی',
  'صندلی اداری ارگونومیک مدرن',
  'میز تلویزیون چوبی طرح جدید',
  'تخت خواب دو نفره فلزی مدل ساده',
  'کمد دیواری ام دی اف سفید',
  'فرش ماشینی ۱۲۰۰ شانه کاشان',
  'آینه و کنسول چوبی کلاسیک',
  'تلویزیون ال ای دی ۵۵ اینچ سامسونگ',
  'یخچال فریزر دوقلو ۳۶ فوت',
  'لپ تاپ گیمینگ ایسوس ROG',
  'موبایل شیائومی ردمی نوت',
  'دوربین کانن مدل حرفه ای',
  'مانتو زنانه طرح جدید مجلسی',
  'کفش اسپرت مردانه نایک اصل',
  'کیف دستی چرم زنانه برند',
  'ساعت هوشمند اپل واچ سری ۹',
];

const brands = [
  'سامسونگ',
  'ال جی',
  'شیائومی',
  'اپل',
  'ایسوس',
  'لنوو',
  'هوآوی',
  'بوش',
  'اسنوا',
  'پارس خزر',
  'ایران',
  'وارداتی',
];

function generateRandomProduct(subcategoryId: string, categoryId: string): Product {
  const id = Math.random().toString(36).substring(7);
  const basePrice = Math.floor(Math.random() * 50000000) + 1000000;
  const viewCount = Math.floor(Math.random() * 10000) + 100;
  const salesCount = Math.floor(Math.random() * viewCount * 0.3);

  return {
    id,
    title: sampleTitles[Math.floor(Math.random() * sampleTitles.length)] + ' ' + id.substring(0, 4),
    price: basePrice,
    images: [
      `https://via.placeholder.com/400x400/4f46e5/ffffff?text=${encodeURIComponent('محصول')}`,
      `https://via.placeholder.com/400x400/7c3aed/ffffff?text=${encodeURIComponent('تصویر')}`,
    ],
    description: 'این محصول با کیفیت عالی و قیمت مناسب برای شما عزیزان تهیه شده است. ضمانت اصالت و کیفیت کالا.',
    viewCount,
    salesCount,
    rating: Math.floor(Math.random() * 20 + 80) / 20,
    reviewCount: Math.floor(Math.random() * 500) + 10,
    brand: brands[Math.floor(Math.random() * brands.length)],
    listingDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
    category: categoryId,
    subcategory: subcategoryId,
    url: `https://example.com/product/${id}`,
    conversionRate: salesCount / viewCount,
  };
}

export async function scrapeProducts(subcategoryId: string, categoryId: string): Promise<Product[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const count = Math.floor(Math.random() * 30) + 20;
  return Array.from({ length: count }, () => generateRandomProduct(subcategoryId, categoryId));
}

export async function scrapeAllProducts(): Promise<Product[]> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return [];
}

export function analyzeKeywords(products: Product[]): { keyword: string; frequency: number; averageSales: number; averageViews: number }[] {
  const keywords = new Map<string, { count: number; totalSales: number; totalViews: number }>();

  products.forEach(product => {
    const words = product.title.split(' ').filter(w => w.length > 2);
    words.forEach(word => {
      const existing = keywords.get(word) || { count: 0, totalSales: 0, totalViews: 0 };
      keywords.set(word, {
        count: existing.count + 1,
        totalSales: existing.totalSales + product.salesCount,
        totalViews: existing.totalViews + product.viewCount,
      });
    });
  });

  return Array.from(keywords.entries())
    .map(([keyword, data]) => ({
      keyword,
      frequency: data.count,
      averageSales: Math.round(data.totalSales / data.count),
      averageViews: Math.round(data.totalViews / data.count),
    }))
    .sort((a, b) => b.frequency - a.frequency)
    .slice(0, 20);
}

export function analyzeTrends(products: Product[]): any[] {
  return products
    .map(product => {
      const daysOld = Math.floor((Date.now() - new Date(product.listingDate).getTime()) / (1000 * 60 * 60 * 24));
      const salesPerDay = product.salesCount / Math.max(daysOld, 1);

      let trend: 'growing' | 'declining' | 'stable' = 'stable';
      let changePercent = 0;

      if (salesPerDay > 10) {
        trend = 'growing';
        changePercent = Math.random() * 50 + 10;
      } else if (salesPerDay < 2) {
        trend = 'declining';
        changePercent = -(Math.random() * 30 + 5);
      } else {
        changePercent = Math.random() * 10 - 5;
      }

      return {
        productId: product.id,
        title: product.title,
        trend,
        changePercent: Math.round(changePercent * 10) / 10,
      };
    })
    .sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent))
    .slice(0, 10);
}

export function calculateCategoryStats(products: Product[]) {
  if (products.length === 0) {
    return {
      totalProducts: 0,
      averagePrice: 0,
      topBrands: [],
      topTitles: [],
      priceRanges: [],
    };
  }

  const brandCounts = new Map<string, number>();
  products.forEach(p => {
    brandCounts.set(p.brand, (brandCounts.get(p.brand) || 0) + 1);
  });

  const topBrands = Array.from(brandCounts.entries())
    .map(([brand, count]) => ({ brand, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const topTitles = products
    .sort((a, b) => b.salesCount - a.salesCount)
    .slice(0, 10)
    .map(p => ({
      title: p.title,
      salesCount: p.salesCount,
      viewCount: p.viewCount,
    }));

  const priceRanges = [
    { range: 'زیر 5 میلیون', min: 0, max: 5000000 },
    { range: '5 تا 10 میلیون', min: 5000000, max: 10000000 },
    { range: '10 تا 20 میلیون', min: 10000000, max: 20000000 },
    { range: '20 تا 50 میلیون', min: 20000000, max: 50000000 },
    { range: 'بالای 50 میلیون', min: 50000000, max: Infinity },
  ].map(range => ({
    range: range.range,
    count: products.filter(p => p.price >= range.min && p.price < range.max).length,
  }));

  return {
    totalProducts: products.length,
    averagePrice: Math.round(products.reduce((sum, p) => sum + p.price, 0) / products.length),
    topBrands,
    topTitles,
    priceRanges,
  };
}
