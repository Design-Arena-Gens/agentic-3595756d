import { Product } from '@/types';

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('fa-IR').format(num);
}

export function exportToCSV(products: Product[], filename: string = 'products.csv') {
  const headers = ['عنوان', 'قیمت', 'برند', 'تعداد بازدید', 'تعداد فروش', 'امتیاز', 'لینک'];
  const rows = products.map(p => [
    p.title,
    p.price,
    p.brand,
    p.viewCount,
    p.salesCount,
    p.rating,
    p.url,
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n');

  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

export function exportToJSON(products: Product[], filename: string = 'products.json') {
  const jsonContent = JSON.stringify(products, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}

export function copyProductInfo(product: Product): string {
  return `
عنوان: ${product.title}
قیمت: ${formatPrice(product.price)}
برند: ${product.brand}
تعداد بازدید: ${formatNumber(product.viewCount)}
تعداد فروش: ${formatNumber(product.salesCount)}
امتیاز: ${product.rating} از 5
لینک: ${product.url}
  `.trim();
}

export function downloadImage(url: string, filename: string) {
  fetch(url)
    .then(response => response.blob())
    .then(blob => {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      link.click();
    })
    .catch(err => console.error('Error downloading image:', err));
}

export function downloadAllImages(products: Product[]) {
  products.forEach((product, index) => {
    product.images.forEach((img, imgIndex) => {
      setTimeout(() => {
        downloadImage(img, `product-${index + 1}-image-${imgIndex + 1}.jpg`);
      }, index * 200);
    });
  });
}
