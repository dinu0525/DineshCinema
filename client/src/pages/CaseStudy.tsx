import { useRoute, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SEOHead, createVideoStructuredData } from "@/components/SEOHead";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { CaseStudy } from "@shared/schema";

export default function CaseStudyPage() {
  const [, params] = useRoute("/case-study/:slug");
  const slug = params?.slug;

  const { data: caseStudy, isLoading } = useQuery<CaseStudy>({
    queryKey: ["/api/case-studies", slug],
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="h-10 bg-muted rounded animate-pulse mb-8" />
            <div className="aspect-video bg-muted rounded-lg animate-pulse mb-12" />
            <div className="space-y-4">
              <div className="h-6 bg-muted rounded animate-pulse" />
              <div className="h-6 bg-muted rounded animate-pulse" />
              <div className="h-6 bg-muted rounded animate-pulse w-2/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!caseStudy) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading font-bold text-3xl mb-4" data-testid="heading-not-found">Case Study Not Found</h1>
          <Link href="/work">
            <Button variant="outline" data-testid="button-back-to-portfolio">Back to Portfolio</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <SEOHead
        title={`${caseStudy.title} - Video Editing Case Study by Dinesh Singh`}
        description={caseStudy.problem.slice(0, 155)}
        canonicalUrl={`https://dineshsingh.com/case-study/${caseStudy.slug}`}
        ogImage={caseStudy.thumbnailUrl}
        structuredData={createVideoStructuredData(caseStudy.title, caseStudy.problem, caseStudy.thumbnailUrl)}
      />
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/work">
            <Button variant="ghost" className="mb-8" data-testid="button-back-to-work">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Portfolio
            </Button>
          </Link>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Badge variant="outline" data-testid="badge-case-study-category">{caseStudy.category}</Badge>
              {caseStudy.isSpecWork && (
                <Badge variant="secondary" data-testid="badge-case-study-spec">Spec Work / Demo</Badge>
              )}
            </div>
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-4" data-testid="heading-case-study-title">
              {caseStudy.title}
            </h1>
            {caseStudy.client && (
              <p className="text-xl text-muted-foreground">
                Client: {caseStudy.client}
              </p>
            )}
          </div>

          {caseStudy.videoUrl && (
            <div className="aspect-video bg-muted rounded-lg mb-16 overflow-hidden">
              <div className="w-full h-full flex items-center justify-center">
                <img
                  src={caseStudy.thumbnailUrl}
                  alt={caseStudy.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          <div className="space-y-20">
            <section>
              <h2 className="font-heading font-bold text-3xl mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary font-bold">
                  1
                </span>
                The Problem
              </h2>
              <Card className="p-8">
                <p className="text-lg leading-relaxed text-foreground whitespace-pre-line">
                  {caseStudy.problem}
                </p>
              </Card>
            </section>

            <section>
              <h2 className="font-heading font-bold text-3xl mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary font-bold">
                  2
                </span>
                The Approach
              </h2>
              <Card className="p-8">
                <p className="text-lg leading-relaxed text-foreground whitespace-pre-line">
                  {caseStudy.approach}
                </p>
              </Card>
            </section>

            <section>
              <h2 className="font-heading font-bold text-3xl mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary font-bold">
                  3
                </span>
                The Execution
              </h2>
              <Card className="p-8">
                <p className="text-lg leading-relaxed text-foreground whitespace-pre-line">
                  {caseStudy.execution}
                </p>
              </Card>
            </section>

            <section>
              <h2 className="font-heading font-bold text-3xl mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary font-bold">
                  4
                </span>
                Deliverables
              </h2>
              <Card className="p-8">
                <p className="text-lg leading-relaxed text-foreground whitespace-pre-line">
                  {caseStudy.deliverables}
                </p>
              </Card>
            </section>

            <section>
              <h2 className="font-heading font-bold text-3xl mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary font-bold">
                  5
                </span>
                The Outcome
              </h2>
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-emerald-highlight/5 border-primary/20">
                <p className="text-lg leading-relaxed text-foreground whitespace-pre-line">
                  {caseStudy.outcome}
                </p>
              </Card>
            </section>

            <section>
              <h2 className="font-heading font-bold text-3xl mb-6" data-testid="heading-tools">Tools Used</h2>
              <div className="flex flex-wrap gap-2">
                {caseStudy.tools.map((tool) => (
                  <Badge key={tool} variant="secondary" className="text-sm px-4 py-2" data-testid={`badge-tool-${tool.toLowerCase().replace(/\s+/g, '-')}`}>
                    {tool}
                  </Badge>
                ))}
              </div>
            </section>
          </div>

          <Card className="mt-20 p-12 bg-gradient-to-br from-primary/10 to-emerald-highlight/5 border-primary/20 text-center">
            <h2 className="font-heading font-bold text-3xl mb-4">
              Need Similar Work?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              I can help you create compelling video content that drives results. Let's discuss
              your project and bring your vision to life.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="default" data-testid="button-casestudy-get-quote">
                Get a Quote
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
