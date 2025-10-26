'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface TrendSectionProps {
  trends: any[];
}

export default function TrendSection({ trends }: TrendSectionProps) {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'growing':
        return <TrendingUp className="w-5 h-5 text-green-600" />;
      case 'declining':
        return <TrendingDown className="w-5 h-5 text-red-600" />;
      default:
        return <Minus className="w-5 h-5 text-gray-600" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'growing':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'declining':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getTrendLabel = (trend: string) => {
    switch (trend) {
      case 'growing':
        return 'در حال رشد';
      case 'declining':
        return 'در حال کاهش';
      default:
        return 'ثابت';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">تحلیل روند محصولات</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {trends.map((trend, index) => (
          <div
            key={index}
            className={`border-2 rounded-lg p-4 ${getTrendColor(trend.trend)}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 mb-1 line-clamp-2">
                  {trend.title}
                </h3>
              </div>
              {getTrendIcon(trend.trend)}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">
                {getTrendLabel(trend.trend)}
              </span>
              <span className="text-lg font-bold">
                {trend.changePercent > 0 ? '+' : ''}
                {trend.changePercent}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-start gap-3">
          <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-800">
            <strong>نکته:</strong> روندها بر اساس نرخ فروش روزانه و مقایسه با میانگین دسته محاسبه شده‌اند.
            محصولاتی که نرخ فروش بالاتری دارند به عنوان "در حال رشد" و محصولاتی با نرخ فروش پایین‌تر به عنوان "در حال کاهش" شناسایی می‌شوند.
          </div>
        </div>
      </div>
    </div>
  );
}
