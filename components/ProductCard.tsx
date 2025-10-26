'use client';

import { Product } from '@/types';
import { formatPrice, formatNumber, copyProductInfo, copyToClipboard, downloadImage } from '@/lib/utils';
import { Copy, Download, ExternalLink, Star, Eye, ShoppingCart, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = copyProductInfo(product);
    await copyToClipboard(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadImage = () => {
    if (product.images.length > 0) {
      downloadImage(product.images[0], `${product.id}.jpg`);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow group">
      {/* Image */}
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
        <div className="absolute top-2 left-2 bg-primary-600 text-white text-xs px-2 py-1 rounded-full">
          {product.brand}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-gray-800 mb-2 line-clamp-2 min-h-[3rem]">
          {product.title}
        </h3>

        <div className="flex items-center gap-1 mb-3">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
          <span className="text-xs text-gray-500">({formatNumber(product.reviewCount)})</span>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1 text-gray-600">
              <Eye className="w-4 h-4" />
              <span>بازدید:</span>
            </div>
            <span className="font-medium">{formatNumber(product.viewCount)}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1 text-gray-600">
              <ShoppingCart className="w-4 h-4" />
              <span>فروش:</span>
            </div>
            <span className="font-medium">{formatNumber(product.salesCount)}</span>
          </div>
        </div>

        <div className="border-t pt-3 mb-4">
          <div className="text-2xl font-bold text-primary-600">
            {formatPrice(product.price)}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors ${
              copied
                ? 'bg-green-100 text-green-700'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
            title="کپی اطلاعات"
          >
            {copied ? (
              <>
                <CheckCircle className="w-4 h-4" />
                کپی شد
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                کپی
              </>
            )}
          </button>
          <button
            onClick={handleDownloadImage}
            className="flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            title="دانلود تصویر"
          >
            <Download className="w-4 h-4" />
          </button>
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-3 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
            title="مشاهده محصول"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
