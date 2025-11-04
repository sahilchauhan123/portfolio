'use client';

import { notFound } from 'next/navigation';
import Image from 'next/image';
import { posts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { useEffect, useRef } from 'react';
import hljs from 'highlight.js';
import 'highlight.js/styles/github-dark.css';

type PostPageProps = {
  params: {
    slug: string;
  };
};

function getPlaceholder(id: string) {
  return PlaceHolderImages.find((p) => p.id === id);
}

// This can be uncommented if you need to generate static pages at build time
// export async function generateStaticParams() {
//   return posts.map((post) => ({
//     slug: post.slug,
//   }));
// }

export default function PostPage({ params }: PostPageProps) {
  const post = posts.find((p) => p.slug === params.slug);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      const blocks = contentRef.current.querySelectorAll('pre code');
      blocks.forEach((block) => {
        hljs.highlightElement(block as HTMLElement);
      });
    }
  }, [post]);

  if (!post) {
    notFound();
  }

  const postImage = getPlaceholder(post.imageId);
  const authorAvatar = getPlaceholder(post.author.avatarId);

  return (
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

      <div
        ref={contentRef}
        className="space-y-6 text-lg text-foreground/90 max-w-none [&_p]:leading-relaxed [&_h2]:text-3xl [&_h2]:font-headline [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-2xl [&_h3]:font-headline [&_h3]:font-bold [&_h3]:mt-8 [&_h3]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_a]:text-primary [&_a]:underline hover:[&_a]:text-primary/80 [&_pre]:bg-[#0d1117] [&_pre]:p-4 [&_pre]:rounded-md"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
