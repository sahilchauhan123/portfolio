import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import type { Project } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function getPlaceholder(id: string) {
  return PlaceHolderImages.find((p) => p.id === id);
}

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const projectImage = getPlaceholder(project.imageId);
  return (
    <Card className="flex flex-col overflow-hidden group h-full border-border/60 hover:border-primary/50 transition-all duration-300">
      {projectImage && (
        <div className="overflow-hidden">
          <Image
            src={projectImage.imageUrl}
            alt={project.title}
            width={600}
            height={400}
            className="w-full h-auto aspect-[3/2] object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={projectImage.imageHint}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
        </div>
      </CardContent>
      {project.link && (
        <CardFooter>
          <Button asChild variant="outline" className="w-full">
            <Link href={project.link} target="_blank" rel="noopener noreferrer">
              View Project
              <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
