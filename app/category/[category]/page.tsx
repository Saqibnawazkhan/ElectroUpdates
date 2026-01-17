import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPostsByCategory } from '@/lib/posts';
import { CATEGORIES, Category } from '@/lib/types';
import PostCard from '@/components/PostCard';
import CategoryFilter from '@/components/CategoryFilter';
import Newsletter from '@/components/Newsletter';
import {
  Smartphone,
  Watch,
  Tablet,
  Camera,
  Laptop,
  Headphones,
  Gamepad2,
  Cable,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Smartphone,
  Watch,
  Tablet,
  Camera,
  Laptop,
  Headphones,
  Gamepad2,
  Cable,
};

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category: category.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const categoryInfo = CATEGORIES.find((c) => c.id === category);

  if (!categoryInfo) {
    return { title: 'Category Not Found' };
  }

  return {
    title: `${categoryInfo.label} News & Reviews | ElectroUpdates`,
    description: `Stay updated with the latest ${categoryInfo.label.toLowerCase()} news, reviews, and insights from ElectroUpdates.`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const categoryInfo = CATEGORIES.find((c) => c.id === category);

  if (!categoryInfo) {
    notFound();
  }

  const posts = getPostsByCategory(category);
  const Icon = iconMap[categoryInfo.icon];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 py-20 px-4">
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          {/* Category Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl mb-6">
            <Icon className="w-10 h-10 text-white" />
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {categoryInfo.label}
          </h1>

          {/* Description */}
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Explore the latest news, reviews, and insights about{' '}
            {categoryInfo.label.toLowerCase()}.
          </p>

          {/* Post Count */}
          <div className="mt-6 inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white">
            <span className="font-semibold">{posts.length}</span>
            <span className="ml-2 text-gray-300">
              {posts.length === 1 ? 'article' : 'articles'}
            </span>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CategoryFilter activeCategory={category as Category} />
      </section>

      {/* Posts Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <PostCard key={post.slug} post={post} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full mb-6">
              <Icon className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              No articles yet
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              We&apos;re working on bringing you the latest {categoryInfo.label.toLowerCase()}{' '}
              content. Check back soon!
            </p>
          </div>
        )}
      </section>

      {/* Newsletter */}
      <Newsletter />
    </div>
  );
}
