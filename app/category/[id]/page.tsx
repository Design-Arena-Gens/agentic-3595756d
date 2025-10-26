'use client';

import { useParams, useRouter } from 'next/navigation';
import { getCategoryById } from '@/lib/categories';
import { ChevronRight, Home } from 'lucide-react';
import Link from 'next/link';

export default function CategoryPage() {
  const params = useParams();
  const router = useRouter();
  const categoryId = params.id as string;
  const category = getCategoryById(categoryId);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">دسته‌بندی یافت نشد</h1>
          <Link href="/" className="btn-primary">
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <Link href="/" className="hover:text-primary-600 flex items-center gap-1">
              <Home className="w-4 h-4" />
              خانه
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="font-medium text-gray-800">{category.name}</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">{category.name}</h1>
          <p className="text-gray-600 mt-1">{category.nameEn}</p>
        </div>
      </header>

      {/* Subcategories Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            زیردسته‌های {category.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {category.subcategories.map((subcategory) => (
              <Link
                key={subcategory.id}
                href={`/subcategory/${subcategory.id}`}
                className="group p-6 rounded-lg border-2 border-gray-200 hover:border-primary-500 hover:bg-primary-50 transition-all"
              >
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-primary-700 mb-2">
                  {subcategory.name}
                </h3>
                <p className="text-sm text-gray-500">{subcategory.nameEn}</p>
                <div className="mt-4 text-primary-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  مشاهده محصولات ←
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
