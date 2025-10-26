'use client';

import { KeywordAnalysis } from '@/types';
import { formatNumber } from '@/lib/utils';
import { TrendingUp, Eye, ShoppingCart } from 'lucide-react';

interface KeywordSectionProps {
  keywords: KeywordAnalysis[];
}

export default function KeywordSection({ keywords }: KeywordSectionProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp className="w-6 h-6 text-primary-600" />
        <h2 className="text-2xl font-bold text-gray-800">تحلیل کلمات کلیدی</h2>
      </div>

      <p className="text-gray-600 mb-6">
        کلمات کلیدی پرتکرار در عناوین محصولات و عملکرد آن‌ها
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {keywords.map((keyword, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-lg font-bold text-gray-800">{keyword.keyword}</span>
              <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                #{index + 1}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>تکرار:</span>
                </div>
                <span className="font-medium">{keyword.frequency}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Eye className="w-4 h-4" />
                  <span>میانگین بازدید:</span>
                </div>
                <span className="font-medium">{formatNumber(keyword.averageViews)}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <ShoppingCart className="w-4 h-4" />
                  <span>میانگین فروش:</span>
                </div>
                <span className="font-medium">{formatNumber(keyword.averageSales)}</span>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t">
              <div className="text-xs text-gray-500">نرخ تبدیل تقریبی</div>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{
                      width: `${Math.min(
                        (keyword.averageSales / keyword.averageViews) * 100,
                        100
                      )}%`,
                    }}
                  />
                </div>
                <span className="text-sm font-medium">
                  {((keyword.averageSales / keyword.averageViews) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
