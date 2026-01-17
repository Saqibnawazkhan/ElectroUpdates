import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'ElectroUpdates - Your Daily Tech News Source',
  description:
    'Stay updated with the latest in smartphones, smartwatches, tablets, cameras, and more. ElectroUpdates brings you daily tech news, reviews, and insights.',
  keywords: [
    'tech news',
    'smartphones',
    'smartwatches',
    'tablets',
    'cameras',
    'electronics',
    'gadgets',
    'reviews',
  ],
  authors: [{ name: 'ElectroUpdates Team' }],
  openGraph: {
    title: 'ElectroUpdates - Your Daily Tech News Source',
    description:
      'Stay updated with the latest in smartphones, smartwatches, tablets, cameras, and more.',
    url: 'https://electroupdates.com',
    siteName: 'ElectroUpdates',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ElectroUpdates - Your Daily Tech News Source',
    description:
      'Stay updated with the latest in smartphones, smartwatches, tablets, cameras, and more.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors">
          <Header />
          <main className="flex-1 pt-16 md:pt-20">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
