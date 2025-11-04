import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { projects, posts } from '@/lib/data';
import { ProjectCard } from '@/components/cards/project-card';
import { BlogPostCard } from '@/components/cards/blog-post-card';

export default function Home() {
  const featuredProjects = projects.slice(0, 2);
  const recentPosts = posts.slice(0, 2);

  return (
    <div className="space-y-20 md:space-y-32">
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter mb-4">
            Code, Design, Create.
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8">
            Welcome to my digital space. I'm a developer and designer passionate about building clean, efficient, and beautiful applications.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/projects">View Projects</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/blog">Read Blog</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold font-headline">Featured Projects</h2>
            <Button variant="link" asChild className="text-primary">
                <Link href="/projects">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-20 md:pb-32">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold font-headline">Recent Posts</h2>
            <Button variant="link" asChild className="text-primary">
                <Link href="/blog">Read All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>
        <div className="space-y-8">
          {recentPosts.map((post) => (
            <BlogPostCard key={post.id} post={post} layout="list" />
          ))}
        </div>
      </section>
    </div>
  );
}
