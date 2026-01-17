import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostBySlug, getAllPosts, getRelatedPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import ShareButtons from '@/components/ShareButtons';
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: 'Post Not Found' };
  }

  return {
    title: `${post.title} | ElectroUpdates`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: post.image }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.slug, post.category);
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const shareUrl = `https://electroupdates.com/posts/${post.slug}`;

  return (
    <article className="min-h-screen">
      {/* Hero Image */}
      <div className="relative h-[400px] md:h-[500px] w-full">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        {/* Back Button */}
        <div className="absolute top-6 left-6">
          <Link
            href="/"
            className="flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>
        </div>

        {/* Post Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="max-w-4xl mx-auto">
            {/* Category Badge */}
            <Link
              href={`/category/${post.category}`}
              className="inline-block px-4 py-1 bg-blue-600 text-white text-sm font-semibold rounded-full uppercase tracking-wide mb-4 hover:bg-blue-700 transition-colors"
            >
              {post.category}
            </Link>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              {post.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-gray-300">
              <span className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </span>
              <span className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{formattedDate}</span>
              </span>
              <span className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>{post.readingTime}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Share Buttons */}
        <ShareButtons url={shareUrl} title={post.title} />

        {/* Article Content */}
        <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
          {post.content.split('\n').map((paragraph, index) => {
            const trimmed = paragraph.trim();

            if (!trimmed) return null;

            if (trimmed.startsWith('# ')) {
              return (
                <h1 key={index} className="text-gray-900 dark:text-white">
                  {trimmed.replace('# ', '')}
                </h1>
              );
            }

            if (trimmed.startsWith('## ')) {
              return (
                <h2 key={index} className="text-gray-900 dark:text-white">
                  {trimmed.replace('## ', '')}
                </h2>
              );
            }

            if (trimmed.startsWith('### ')) {
              return (
                <h3 key={index} className="text-gray-900 dark:text-white">
                  {trimmed.replace('### ', '')}
                </h3>
              );
            }

            if (trimmed.startsWith('- ')) {
              return (
                <li key={index} className="ml-4">
                  {trimmed.replace('- ', '')}
                </li>
              );
            }

            if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
              return (
                <p key={index}>
                  <strong>{trimmed.replace(/\*\*/g, '')}</strong>
                </p>
              );
            }

            if (trimmed.startsWith('---')) {
              return <hr key={index} />;
            }

            if (trimmed.startsWith('|')) {
              return null;
            }

            return <p key={index}>{trimmed}</p>;
          })}
        </div>

        {/* Author Box */}
        <div className="mt-12 p-6 bg-gray-100 dark:bg-gray-800 rounded-2xl">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {post.author.charAt(0)}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {post.author}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Tech writer and enthusiast at ElectroUpdates. Passionate about bringing
                you the latest in consumer electronics.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-gray-100 dark:bg-gray-800 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost, index) => (
                <PostCard key={relatedPost.slug} post={relatedPost} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
