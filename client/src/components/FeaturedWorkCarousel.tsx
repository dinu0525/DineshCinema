import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Play } from "lucide-react";
import { Link } from "wouter";
import type { Project } from "@shared/schema";

interface FeaturedWorkCarouselProps {
  projects: Project[];
}

export function FeaturedWorkCarousel({ projects }: FeaturedWorkCarouselProps) {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: false,
      }}
      className="w-full"
    >
      <CarouselContent>
        {projects.map((project) => (
          <CarouselItem key={project.id} className="md:basis-1/2 lg:basis-1/3">
              <Link href={`/case-study/${project.slug}`}>
                <Card
                  className="group overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-transform duration-300"
                  data-testid={`card-featured-project-${project.id}`}
                >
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
                      <Badge className="absolute top-3 right-3 bg-secondary/90 backdrop-blur-sm" data-testid={`badge-spec-${project.id}`}>
                        Spec Work
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-heading font-semibold text-base leading-tight group-hover:text-primary transition-colors" data-testid={`text-project-title-${project.id}`}>
                        {project.title}
                      </h3>
                      <Badge variant="outline" className="shrink-0 text-xs" data-testid={`badge-category-${project.id}`}>
                        {project.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`text-project-desc-${project.id}`}>
                      {project.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious data-testid="button-carousel-prev" />
      <CarouselNext data-testid="button-carousel-next" />
    </Carousel>
  );
}
