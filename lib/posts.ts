import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import { Post, PostMeta } from './types';

const postsDirectory = path.join(process.cwd(), 'content/posts');

export function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  return fs.readdirSync(postsDirectory).filter((file) => file.endsWith('.md'));
}

export function getPostBySlug(slug: string): Post | null {
  const realSlug = slug.replace(/\.md$/, '');
  const fullPath = path.join(postsDirectory, `${realSlug}.md`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  const stats = readingTime(content);

  return {
    slug: realSlug,
    title: data.title || '',
    excerpt: data.excerpt || '',
    content,
    date: data.date || new Date().toISOString(),
    author: data.author || 'ElectroUpdates Team',
    authorImage: data.authorImage,
    category: data.category || 'smartphones',
    image: data.image || '/images/default-post.jpg',
    readingTime: stats.text,
    featured: data.featured || false,
  };
}

export function getAllPosts(): PostMeta[] {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => post !== null)
    .map(({ content, ...meta }) => meta)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}

export function getPostsByCategory(category: string): PostMeta[] {
  return getAllPosts().filter(
    (post) => post.category.toLowerCase() === category.toLowerCase()
  );
}

export function getFeaturedPost(): PostMeta | null {
  const posts = getAllPosts();
  const featured = posts.find((post) => post.featured);
  return featured || posts[0] || null;
}

export function getRecentPosts(limit: number = 6): PostMeta[] {
  return getAllPosts().slice(0, limit);
}

export function getRelatedPosts(
  currentSlug: string,
  category: string,
  limit: number = 3
): PostMeta[] {
  return getAllPosts()
    .filter((post) => post.slug !== currentSlug && post.category === category)
    .slice(0, limit);
}
