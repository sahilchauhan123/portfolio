import { posts } from '@/lib/data';
import { BlogPostCard } from '@/components/cards/blog-post-card';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts on technology, design, and everything in between. Here are my latest articles and tutorials.',
};

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">From the Desk of a Coder</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">{metadata.description}</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <BlogPostCard key={post.id} post={post} layout="grid" />
        ))}
      </div>
    </div>
  );
}
