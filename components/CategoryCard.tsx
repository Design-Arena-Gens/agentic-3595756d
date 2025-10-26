'use client';

import { Category } from '@/types';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

interface CategoryCardProps {
  category: Category;
  isSelected: boolean;
  onClick: () => void;
}

export default function CategoryCard({ category, isSelected, onClick }: CategoryCardProps) {
  return (
    <Link
      href={`/category/${category.id}`}
      className={`
        block p-6 rounded-xl border-2 transition-all cursor-pointer
        ${isSelected
          ? 'border-primary-500 bg-primary-50 shadow-lg'
          : 'border-gray-200 bg-white hover:border-primary-300 hover:shadow-md'
        }
      `}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xl font-bold text-gray-800">{category.name}</h3>
        <ChevronLeft className="w-5 h-5 text-gray-400" />
      </div>
      <p className="text-sm text-gray-500 mb-3">{category.nameEn}</p>
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600">
          {category.subcategories.length} زیردسته
        </span>
        <span className="text-primary-600 font-medium">مشاهده</span>
      </div>
    </Link>
  );
}
