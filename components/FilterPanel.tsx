'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/types';
import { useStore } from '@/lib/store';
import { X } from 'lucide-react';

interface FilterPanelProps {
  products: Product[];
}

export default function FilterPanel({ products }: FilterPanelProps) {
  const { filters, setFilters } = useStore();
  const [localFilters, setLocalFilters] = useState(filters);

  const brands = Array.from(new Set(products.map(p => p.brand))).sort();

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleApply = () => {
    setFilters(localFilters);
  };

  const handleReset = () => {
    const emptyFilters = {};
    setLocalFilters(emptyFilters);
    setFilters(emptyFilters);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">فیلترها</h3>
        <button
          onClick={handleReset}
          className="text-sm text-gray-600 hover:text-gray-800 flex items-center gap-1"
        >
          <X className="w-4 h-4" />
          پاک کردن همه
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            حداقل قیمت (تومان)
          </label>
          <input
            type="number"
            className="input w-full"
            value={localFilters.priceMin || ''}
            onChange={(e) =>
              setLocalFilters({
                ...localFilters,
                priceMin: e.target.value ? Number(e.target.value) : undefined,
              })
            }
            placeholder="0"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            حداکثر قیمت (تومان)
          </label>
          <input
            type="number"
            className="input w-full"
            value={localFilters.priceMax || ''}
            onChange={(e) =>
              setLocalFilters({
                ...localFilters,
                priceMax: e.target.value ? Number(e.target.value) : undefined,
              })
            }
            placeholder="∞"
          />
        </div>

        {/* Sort By */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            مرتب‌سازی بر اساس
          </label>
          <select
            className="input w-full"
            value={localFilters.sortBy || ''}
            onChange={(e) =>
              setLocalFilters({
                ...localFilters,
                sortBy: e.target.value as any,
              })
            }
          >
            <option value="">پیش‌فرض</option>
            <option value="price">قیمت</option>
            <option value="views">تعداد بازدید</option>
            <option value="sales">تعداد فروش</option>
            <option value="rating">امتیاز</option>
            <option value="date">تاریخ</option>
          </select>
        </div>

        {/* Sort Order */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ترتیب
          </label>
          <select
            className="input w-full"
            value={localFilters.sortOrder || 'desc'}
            onChange={(e) =>
              setLocalFilters({
                ...localFilters,
                sortOrder: e.target.value as any,
              })
            }
          >
            <option value="desc">نزولی</option>
            <option value="asc">صعودی</option>
          </select>
        </div>
      </div>

      {/* Brands */}
      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          برندها
        </label>
        <div className="flex flex-wrap gap-2">
          {brands.map((brand) => {
            const isSelected = localFilters.brands?.includes(brand);
            return (
              <button
                key={brand}
                onClick={() => {
                  const currentBrands = localFilters.brands || [];
                  const newBrands = isSelected
                    ? currentBrands.filter(b => b !== brand)
                    : [...currentBrands, brand];
                  setLocalFilters({
                    ...localFilters,
                    brands: newBrands.length > 0 ? newBrands : undefined,
                  });
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isSelected
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {brand}
              </button>
            );
          })}
        </div>
      </div>

      {/* Apply Button */}
      <div className="mt-6 flex justify-end gap-3">
        <button onClick={handleReset} className="btn-secondary">
          پاک کردن
        </button>
        <button onClick={handleApply} className="btn-primary">
          اعمال فیلترها
        </button>
      </div>
    </div>
  );
}
