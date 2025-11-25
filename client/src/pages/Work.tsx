import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/ProjectCard";
import { Badge } from "@/components/ui/badge";
import { SEOHead } from "@/components/SEOHead";
import type { Project, ProjectCategory } from "@shared/schema";
import { projectCategories } from "@shared/schema";

export default function Work() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "All">("All");
  
  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const filteredProjects = projects?.filter(
    (project) => selectedCategory === "All" || project.category === selectedCategory
  );

  return (
    <div className="min-h-screen pt-24 pb-16">
      <SEOHead
        title="Portfolio - Video Editing Work by Dinesh Singh"
        description="Browse my portfolio of cinematic ads, social media reels, motion graphics, and video editing projects across various industries."
        canonicalUrl="https://dineshsingh.com/work"
      />
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-4">
            Portfolio
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse through my recent work across various categories. Each project showcases
            my commitment to cinematic storytelling and professional quality.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-12">
          <Button
            variant={selectedCategory === "All" ? "default" : "outline"}
            onClick={() => setSelectedCategory("All")}
            data-testid="filter-all"
          >
            All Work
          </Button>
          {projectCategories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              data-testid={`filter-${category.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {category}
            </Button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-video bg-card rounded-lg animate-pulse" />
            ))}
          </div>
        ) : filteredProjects && filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16" data-testid="empty-state-projects">
            <p className="text-muted-foreground text-lg">
              No projects found in this category.
            </p>
          </div>
        )}

        <div className="mt-16 text-center">
          <Badge variant="outline" className="text-sm" data-testid="text-project-count">
            {filteredProjects?.length || 0} {filteredProjects?.length === 1 ? "Project" : "Projects"}
          </Badge>
        </div>
      </div>
    </div>
  );
}
