import { notFound } from 'next/navigation';
import Image from 'next/image';
import { posts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { PostContent } from '@/components/post-content';
import { Metadata } from 'next';
import { Post } from '@/lib/data';

type PostPageProps = {
  params: {
    slug: string;
  };
};

function getPlaceholder(id: string) {
  return PlaceHolderImages.find((p) => p.id === id);
}

function getPost(slug: string): Post | undefined {
    return posts.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const post = getPost(params.slug);

  if (!post) {
    return {};
  }

  const postImage = getPlaceholder(post.imageId);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const ogImageUrl = postImage ? postImage.imageUrl : `${siteUrl}/og-image.png`;

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: new Date(post.date).toISOString(),
      url: `${siteUrl}/blog/${post.slug}`,
      images: [
        {
          url: ogImageUrl,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [ogImageUrl],
    },
  };
}

export default function PostPage({ params }: PostPageProps) {
  const post = getPost(params.slug);

  if (!post) {
    notFound();
  }
  
  const postImage = getPlaceholder(post.imageId);
  const authorAvatar = getPlaceholder(post.author.avatarId);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    image: postImage ? postImage.imageUrl : `${siteUrl}/og-image.png`,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    author: [{
        '@type': 'Person',
        name: post.author.name,
        url: siteUrl,
      }],
    description: post.excerpt,
  };

  return (
    <>
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
    <article className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">{post.title}</h1>
        <div className="flex items-center justify-center gap-6 text-muted-foreground">
          <div className="flex items-center gap-2">
            {authorAvatar && <Image src={authorAvatar.imageUrl} alt={post.author.name} width={28} height={28} className="rounded-full" data-ai-hint={authorAvatar.imageHint}/>}
            <span>{post.author.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{format(new Date(post.date), 'MMMM d, yyyy')}</span>
          </div>
        </div>
      </header>
      
      {postImage && (
        <div className="mb-12 rounded-lg overflow-hidden shadow-lg">
            <Image
            src={postImage.imageUrl}
            alt={post.title}
            width={1200}
            height={600}
            className="w-full h-auto object-cover"
            data-ai-hint={postImage.imageHint}
            priority
            />
        </div>
      )}

      <PostContent content={post.content} />
    </article>
    </>
  );
}
