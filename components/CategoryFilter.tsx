'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Smartphone,
  Watch,
  Tablet,
  Camera,
  Laptop,
  Headphones,
  Gamepad2,
  Cable,
  LayoutGrid,
} from 'lucide-react';
import { CATEGORIES } from '@/lib/types';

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

interface CategoryFilterProps {
  activeCategory?: string;
}

export default function CategoryFilter({ activeCategory }: CategoryFilterProps) {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <div className="w-full overflow-x-auto scrollbar-hide">
      <div className="flex items-center space-x-2 py-4 min-w-max">
        {/* All Categories Button */}
        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all ${
              isHome && !activeCategory
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>All</span>
          </motion.button>
        </Link>

        {/* Category Buttons */}
        {CATEGORIES.map((category) => {
          const Icon = iconMap[category.icon];
          const isActive = activeCategory === category.id;

          return (
            <Link key={category.id} href={`/category/${category.id}`}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{category.label}</span>
              </motion.button>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
