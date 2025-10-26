import { Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'home-appliances',
    name: 'لوازم خانه',
    nameEn: 'Home Appliances',
    subcategories: [
      { id: 'furniture', name: 'مبلمان', nameEn: 'Furniture', categoryId: 'home-appliances' },
      { id: 'sofa', name: 'مبل و کاناپه', nameEn: 'Sofa & Couch', categoryId: 'home-appliances' },
      { id: 'chair', name: 'صندلی', nameEn: 'Chair', categoryId: 'home-appliances' },
      { id: 'table', name: 'میز', nameEn: 'Table', categoryId: 'home-appliances' },
      { id: 'bedroom', name: 'سرویس خواب', nameEn: 'Bedroom Sets', categoryId: 'home-appliances' },
      { id: 'bed', name: 'تخت خواب', nameEn: 'Bed', categoryId: 'home-appliances' },
      { id: 'wardrobe', name: 'کمد', nameEn: 'Wardrobe', categoryId: 'home-appliances' },
      { id: 'carpet', name: 'فرش و گلیم', nameEn: 'Carpet & Rug', categoryId: 'home-appliances' },
      { id: 'decoration', name: 'دکوراسیون', nameEn: 'Decoration', categoryId: 'home-appliances' },
      { id: 'kitchen', name: 'آشپزخانه', nameEn: 'Kitchen', categoryId: 'home-appliances' },
    ],
  },
  {
    id: 'electronics',
    name: 'الکترونیک',
    nameEn: 'Electronics',
    subcategories: [
      { id: 'tv', name: 'تلویزیون', nameEn: 'Television', categoryId: 'electronics' },
      { id: 'refrigerator', name: 'یخچال و فریزر', nameEn: 'Refrigerator', categoryId: 'electronics' },
      { id: 'audio-video', name: 'صوت و تصویر', nameEn: 'Audio & Video', categoryId: 'electronics' },
      { id: 'computer', name: 'کامپیوتر و لپتاپ', nameEn: 'Computer & Laptop', categoryId: 'electronics' },
      { id: 'mobile', name: 'موبایل و تبلت', nameEn: 'Mobile & Tablet', categoryId: 'electronics' },
      { id: 'camera', name: 'دوربین', nameEn: 'Camera', categoryId: 'electronics' },
      { id: 'console', name: 'کنسول بازی', nameEn: 'Gaming Console', categoryId: 'electronics' },
    ],
  },
  {
    id: 'fashion',
    name: 'پوشاک',
    nameEn: 'Fashion',
    subcategories: [
      { id: 'women-clothing', name: 'پوشاک زنانه', nameEn: 'Women\'s Clothing', categoryId: 'fashion' },
      { id: 'men-clothing', name: 'پوشاک مردانه', nameEn: 'Men\'s Clothing', categoryId: 'fashion' },
      { id: 'children-clothing', name: 'پوشاک بچگانه', nameEn: 'Children\'s Clothing', categoryId: 'fashion' },
      { id: 'shoes', name: 'کفش', nameEn: 'Shoes', categoryId: 'fashion' },
      { id: 'accessories', name: 'اکسسوری', nameEn: 'Accessories', categoryId: 'fashion' },
      { id: 'bags', name: 'کیف', nameEn: 'Bags', categoryId: 'fashion' },
    ],
  },
  {
    id: 'beauty',
    name: 'زیبایی و سلامت',
    nameEn: 'Beauty & Health',
    subcategories: [
      { id: 'skincare', name: 'مراقبت پوست', nameEn: 'Skincare', categoryId: 'beauty' },
      { id: 'makeup', name: 'آرایش', nameEn: 'Makeup', categoryId: 'beauty' },
      { id: 'perfume', name: 'عطر', nameEn: 'Perfume', categoryId: 'beauty' },
      { id: 'healthcare', name: 'مراقبت سلامت', nameEn: 'Healthcare', categoryId: 'beauty' },
    ],
  },
  {
    id: 'sports',
    name: 'ورزش و سفر',
    nameEn: 'Sports & Travel',
    subcategories: [
      { id: 'sports-equipment', name: 'تجهیزات ورزشی', nameEn: 'Sports Equipment', categoryId: 'sports' },
      { id: 'sportswear', name: 'پوشاک ورزشی', nameEn: 'Sportswear', categoryId: 'sports' },
      { id: 'travel', name: 'سفر', nameEn: 'Travel', categoryId: 'sports' },
      { id: 'camping', name: 'کمپینگ', nameEn: 'Camping', categoryId: 'sports' },
    ],
  },
  {
    id: 'books',
    name: 'کتاب و لوازم تحریر',
    nameEn: 'Books & Stationery',
    subcategories: [
      { id: 'books', name: 'کتاب', nameEn: 'Books', categoryId: 'books' },
      { id: 'stationery', name: 'لوازم تحریر', nameEn: 'Stationery', categoryId: 'books' },
      { id: 'art-supplies', name: 'لوازم هنری', nameEn: 'Art Supplies', categoryId: 'books' },
    ],
  },
  {
    id: 'toys',
    name: 'اسباب بازی',
    nameEn: 'Toys',
    subcategories: [
      { id: 'baby-toys', name: 'اسباب بازی نوزاد', nameEn: 'Baby Toys', categoryId: 'toys' },
      { id: 'educational', name: 'آموزشی', nameEn: 'Educational', categoryId: 'toys' },
      { id: 'dolls', name: 'عروسک', nameEn: 'Dolls', categoryId: 'toys' },
      { id: 'building-toys', name: 'ساختنی', nameEn: 'Building Toys', categoryId: 'toys' },
    ],
  },
  {
    id: 'automotive',
    name: 'خودرو',
    nameEn: 'Automotive',
    subcategories: [
      { id: 'car-parts', name: 'قطعات خودرو', nameEn: 'Car Parts', categoryId: 'automotive' },
      { id: 'car-accessories', name: 'لوازم جانبی خودرو', nameEn: 'Car Accessories', categoryId: 'automotive' },
      { id: 'car-care', name: 'نگهداری خودرو', nameEn: 'Car Care', categoryId: 'automotive' },
    ],
  },
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find(cat => cat.id === id);
}

export function getSubcategoryById(subcategoryId: string): { category: Category; subcategory: any } | undefined {
  for (const category of categories) {
    const subcategory = category.subcategories.find(sub => sub.id === subcategoryId);
    if (subcategory) {
      return { category, subcategory };
    }
  }
  return undefined;
}
