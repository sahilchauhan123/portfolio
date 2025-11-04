import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar } from 'lucide-react';
import type { Post } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { format } from 'date-fns';

function getPlaceholder(id: string) {
  return PlaceHolderImages.find((p) => p.id === id);
}

type BlogPostCardProps = {
  post: Post;
  layout?: 'grid' | 'list';
};

export function BlogPostCard({ post, layout = 'grid' }: BlogPostCardProps) {
  const postImage = getPlaceholder(post.imageId);
  const authorAvatar = getPlaceholder(post.author.avatarId);

  if (layout === 'list') {
    return (
      <Card className="group transition-all duration-300 hover:border-primary/50">
        <Link href={`/blog/${post.slug}`}>
          <div className="grid md:grid-cols-3 gap-0 md:gap-6">
            {postImage && (
              <div className="overflow-hidden rounded-t-lg md:rounded-l-lg md:rounded-t-none">
                <Image
                  src={postImage.imageUrl}
                  alt={post.title}
                  width={800}
                  height={450}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={postImage.imageHint}
                />
              </div>
            )}
            <div className="md:col-span-2 p-6 flex flex-col justify-center">
              <h3 className="text-2xl font-headline font-semibold mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
              <p className="text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                <div className="flex items-center gap-2">
                  {authorAvatar && <Image src={authorAvatar.imageUrl} alt={post.author.name} width={24} height={24} className="rounded-full" data-ai-hint={authorAvatar.imageHint}/>}
                  <span>{post.author.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{format(new Date(post.date), 'MMMM d, yyyy')}</span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </Card>
    );
  }

  return (
    <Card className="group overflow-hidden flex flex-col h-full border-border/60 hover:border-primary/50 transition-all duration-300">
      <Link href={`/blog/${post.slug}`} className="block h-full flex flex-col">
        {postImage && (
          <div className="overflow-hidden">
            <Image
              src={postImage.imageUrl}
              alt={post.title}
              width={800}
              height={450}
              className="w-full h-auto aspect-video object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={postImage.imageHint}
            />
          </div>
        )}
        <CardContent className="p-6 flex-grow flex flex-col">
          <h2 className="text-xl font-headline font-semibold mb-2 group-hover:text-primary transition-colors flex-grow">{post.title}</h2>
          <p className="text-muted-foreground mb-4 line-clamp-3 ">{post.excerpt}</p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-auto pt-4 border-t">
            <div className="flex items-center gap-2">
              {authorAvatar && <Image src={authorAvatar.imageUrl} alt={post.author.name} width={24} height={24} className="rounded-full" data-ai-hint={authorAvatar.imageHint}/>}
              <span className="line-clamp-1">{post.author.name}</span>
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <Calendar className="h-4 w-4" />
              <span>{format(new Date(post.date), 'MMM d, yyyy')}</span>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
