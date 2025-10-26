'use client';

import { CategoryStats } from '@/types';
import { formatPrice, formatNumber } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface StatsSectionProps {
  stats: CategoryStats;
}

const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

export default function StatsSection({ stats }: StatsSectionProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">آمار و معیارها</h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <div className="text-sm opacity-90 mb-2">تعداد کل محصولات</div>
          <div className="text-3xl font-bold">{formatNumber(stats.totalProducts)}</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
          <div className="text-sm opacity-90 mb-2">میانگین قیمت</div>
          <div className="text-3xl font-bold">{formatPrice(stats.averagePrice)}</div>
        </div>
        <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg p-6 text-white">
          <div className="text-sm opacity-90 mb-2">برندهای فعال</div>
          <div className="text-3xl font-bold">{stats.topBrands.length}</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Price Ranges Chart */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">توزیع قیمت</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.priceRanges}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" style={{ fontSize: '12px' }} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Brands Chart */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">برندهای برتر</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stats.topBrands}
                dataKey="count"
                nameKey="brand"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={(entry) => entry.brand}
              >
                {stats.topBrands.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Titles Table */}
      <div className="mt-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">عناوین پرفروش</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-700">رتبه</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-700">عنوان</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-700">تعداد فروش</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-700">تعداد بازدید</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-700">نرخ تبدیل</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {stats.topTitles.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-700 font-bold">
                      {index + 1}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">{item.title}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{formatNumber(item.salesCount)}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{formatNumber(item.viewCount)}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                      {((item.salesCount / item.viewCount) * 100).toFixed(1)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
