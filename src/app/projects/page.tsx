import { projects } from '@/lib/data';
import { ProjectCard } from '@/components/cards/project-card';

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">My Work</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">A collection of my projects, experiments, and professional work where I blend code with creative design.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
