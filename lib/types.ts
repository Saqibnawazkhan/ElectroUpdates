export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  authorImage?: string;
  category: string;
  image: string;
  readingTime: string;
  featured?: boolean;
}

export interface PostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  authorImage?: string;
  category: string;
  image: string;
  readingTime: string;
  featured?: boolean;
}

export type Category =
  | 'smartphones'
  | 'smartwatches'
  | 'tablets'
  | 'cameras'
  | 'laptops'
  | 'audio'
  | 'gaming'
  | 'accessories';

export const CATEGORIES: { id: Category; label: string; icon: string }[] = [
  { id: 'smartphones', label: 'Smartphones', icon: 'Smartphone' },
  { id: 'smartwatches', label: 'Smartwatches', icon: 'Watch' },
  { id: 'tablets', label: 'Tablets', icon: 'Tablet' },
  { id: 'cameras', label: 'Cameras', icon: 'Camera' },
  { id: 'laptops', label: 'Laptops', icon: 'Laptop' },
  { id: 'audio', label: 'Audio', icon: 'Headphones' },
  { id: 'gaming', label: 'Gaming', icon: 'Gamepad2' },
  { id: 'accessories', label: 'Accessories', icon: 'Cable' },
];
