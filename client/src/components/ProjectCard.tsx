import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play } from "lucide-react";
import { Link } from "wouter";
import type { Project } from "@shared/schema";

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const content = (
    <Card className="group overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-transform duration-300">
      <div className="relative aspect-video bg-muted overflow-hidden">
        <img
          src={project.thumbnailUrl}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-16 h-16 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center">
            <Play className="w-8 h-8 text-primary-foreground fill-primary-foreground" />
          </div>
        </div>
        {project.isSpecWork && (
          <Badge className="absolute top-3 right-3 bg-secondary/90 backdrop-blur-sm">
            Spec Work
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-heading font-semibold text-base leading-tight group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <Badge variant="outline" className="shrink-0 text-xs">
            {project.category}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {project.description}
        </p>
      </CardContent>
    </Card>
  );

  if (onClick) {
    return <div onClick={onClick} data-testid={`card-project-${project.id}`}>{content}</div>;
  }

  return (
    <Link href={`/case-study/${project.slug}`}>
      <div data-testid={`card-project-${project.id}`}>{content}</div>
    </Link>
  );
}
