import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ابزار تحلیل بازار ایران - Iranian Marketplace Analytics',
  description: 'Advanced analytical and web scraping tool for Iranian online marketplaces',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
