import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnimatedGradient } from "@/components/AnimatedGradient";
import { FeaturedWorkCarousel } from "@/components/FeaturedWorkCarousel";
import { SEOHead, organizationStructuredData } from "@/components/SEOHead";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ChevronRight, Film, Zap, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import type { Project, Service } from "@shared/schema";

export default function Home() {
  const { data: featuredProjects, isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects/featured"],
  });

  const { data: services, isLoading: servicesLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const iconMap: Record<string, any> = {
    Film,
    Zap,
    Sparkles,
  };

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Dinesh Singh - Video Editor & Motion Designer | Cinematic Ads & Social Content"
        description="Professional video editing and motion graphics services by Dinesh Singh. Specializing in cinematic ads, storytelling reels, product videos, and high-impact social content."
        canonicalUrl="https://dineshsingh.com/"
        structuredData={organizationStructuredData}
      />
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <AnimatedGradient />
        
        <div className="relative z-10 container mx-auto px-6 lg:px-8 py-24 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20" data-testid="badge-hero-label">
            Video Editing & Motion Graphics
          </Badge>
          
          <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight" data-testid="heading-hero">
            We turn messy footage <br />
            <span className="text-primary">into cinematic ads</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed" data-testid="text-hero-subtitle">
            Fast edits. Cinematic sound design. Motion graphics that convert.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/work">
              <Button size="lg" variant="default" className="text-lg px-8" data-testid="button-hero-see-work">
                See Work
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-lg px-8 backdrop-blur-sm bg-background/50" data-testid="button-hero-get-quote">
                Get a Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 container mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <p className="text-lg leading-relaxed text-foreground">
            Hi, I'm <span className="font-semibold text-primary">Dinesh Singh</span> — video editor & motion designer. 
            I help brands and coaches turn raw footage into scroll-stopping social videos and high-impact ads. 
            My strengths are <span className="font-medium">cinematic ads</span>, <span className="font-medium">storytelling reels</span>, 
            <span className="font-medium"> motion graphics</span>, and <span className="font-medium">product-focused edits</span> with 
            sound-driven pacing.
          </p>
        </div>

        <div className="mb-24">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center mb-12" data-testid="heading-services">
            What I Do Best
          </h2>
          
          {servicesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="p-8">
                  <div className="w-12 h-12 rounded-lg bg-muted animate-pulse mb-4" />
                  <div className="h-6 bg-muted rounded animate-pulse mb-2" />
                  <div className="h-20 bg-muted rounded animate-pulse" />
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services?.map((service) => {
                const Icon = iconMap[service.icon] || Film;
                return (
                  <Card key={service.id} className="p-8 hover-elevate transition-all duration-300" data-testid={`card-service-${service.id}`}>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-heading font-semibold text-xl mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </Card>
                );
              })}
            </div>
          )}
        </div>

        <div className="mb-24">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center mb-12" data-testid="heading-featured-work">
            Featured Work
          </h2>
          
          {projectsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <div className="aspect-video bg-muted animate-pulse" />
                  <CardContent className="p-4">
                    <div className="h-6 bg-muted rounded animate-pulse mb-2" />
                    <div className="h-4 bg-muted rounded animate-pulse" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : featuredProjects && featuredProjects.length > 0 ? (
            <>
              <FeaturedWorkCarousel projects={featuredProjects} />
              <div className="text-center mt-12">
                <Link href="/work">
                  <Button variant="outline" size="lg" data-testid="button-view-all-work">
                    View All Work
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No featured projects available.</p>
            </div>
          )}
        </div>

        <div className="mb-24">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-center mb-12" data-testid="heading-process">
            How I Work
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="font-heading font-bold text-2xl text-primary">1</span>
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Plan</h3>
              <p className="text-muted-foreground leading-relaxed">
                We discuss your goals, review your footage, and create a clear vision for the final edit.
              </p>
            </div>
            
            <div className="text-center" data-testid="process-step-edit">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="font-heading font-bold text-2xl text-primary">2</span>
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Edit</h3>
              <p className="text-muted-foreground leading-relaxed">
                I craft your story with cinematic pacing, professional color grading, and sound design.
              </p>
            </div>
            
            <div className="text-center" data-testid="process-step-deliver">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="font-heading font-bold text-2xl text-primary">3</span>
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Deliver</h3>
              <p className="text-muted-foreground leading-relaxed">
                You receive polished, platform-ready videos optimized for maximum engagement.
              </p>
            </div>
          </div>
        </div>

        <div>
          <Card className="p-12 bg-gradient-to-br from-card to-card/50 border-card-border">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6" data-testid="heading-credibility">
                Trusted by Brands and Creators
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                I've worked with businesses across India and internationally, delivering high-quality video content
                that drives results. From startups to established brands, my clients appreciate the attention
                to detail and creative problem-solving I bring to every project.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-xl mx-auto">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-highlight shrink-0 mt-0.5" />
                  <span className="text-foreground">Fast turnaround without compromising quality</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-highlight shrink-0 mt-0.5" />
                  <span className="text-foreground">Clear communication throughout the project</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-highlight shrink-0 mt-0.5" />
                  <span className="text-foreground">Professional-grade tools and techniques</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-highlight shrink-0 mt-0.5" />
                  <span className="text-foreground">Unlimited revisions until you're satisfied</span>
                </li>
              </ul>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
