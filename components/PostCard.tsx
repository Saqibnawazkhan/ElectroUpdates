'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { PostMeta } from '@/lib/types';

interface PostCardProps {
  post: PostMeta;
  index?: number;
}

export default function PostCard({ post, index = 0 }: PostCardProps) {
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/posts/${post.slug}`}>
        <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg shadow-indigo-500/5 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 transform hover:-translate-y-2 border border-slate-100 dark:border-slate-700/50">
          {/* Image Container */}
          <div className="relative h-48 sm:h-56 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-teal-500/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Category Badge */}
            <div className="absolute top-4 left-4 z-20">
              <span className="px-3 py-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-semibold rounded-full uppercase tracking-wide shadow-lg shadow-indigo-500/30">
                {post.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Meta Info */}
            <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-400 mb-3">
              <span className="flex items-center space-x-1.5">
                <Calendar className="w-4 h-4 text-indigo-500" />
                <span>{formattedDate}</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-teal-500" />
                <span>{post.readingTime}</span>
              </span>
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-2 leading-relaxed">
              {post.excerpt}
            </p>

            {/* Read More */}
            <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-medium">
              <span>Read More</span>
              <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-2" />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
