'use client';

import { useState } from 'react';
import { categories } from '@/lib/categories';
import CategoryCard from '@/components/CategoryCard';
import { TrendingUp, BarChart3, Package, Target } from 'lucide-react';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const features = [
    {
      icon: <Package className="w-8 h-8" />,
      title: 'استخراج داده',
      description: 'استخراج خودکار اطلاعات محصولات از بازارهای آنلاین ایران',
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'تحلیل پیشرفته',
      description: 'تحلیل رفتار خرید، روندها و کلمات کلیدی پرفروش',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'ردیابی روندها',
      description: 'شناسایی محصولات در حال رشد و نزولی با نمودارهای تحلیلی',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'رتبه‌بندی هوشمند',
      description: 'رتبه‌بندی عناوین بر اساس عملکرد و نرخ تبدیل',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                ابزار تحلیل بازار ایران
              </h1>
              <p className="text-gray-600 mt-1">
                تحلیل پیشرفته و استخراج داده از بازارهای آنلاین
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">نسخه 1.0.0</span>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow"
            >
              <div className="text-primary-600 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Categories Section */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            دسته‌بندی‌های محصولات
          </h2>
          <p className="text-gray-600 mb-8">
            یک دسته را انتخاب کنید تا محصولات و تحلیل‌های آن را مشاهده کنید
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                isSelected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
            <div className="text-4xl font-bold mb-2">8+</div>
            <div className="text-blue-100">دسته‌بندی اصلی</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <div className="text-4xl font-bold mb-2">40+</div>
            <div className="text-purple-100">زیردسته محصول</div>
          </div>
          <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl shadow-lg p-6 text-white">
            <div className="text-4xl font-bold mb-2">∞</div>
            <div className="text-pink-100">امکانات تحلیلی</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>ساخته شده با ❤️ برای تحلیلگران بازار ایران</p>
        </div>
      </footer>
    </div>
  );
}
