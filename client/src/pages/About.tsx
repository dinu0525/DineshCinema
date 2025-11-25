import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SEOHead } from "@/components/SEOHead";
import { Link } from "wouter";
import { Calendar, Users, Award, ArrowRight } from "lucide-react";

export default function About() {
  const equipment = [
    { category: "Editing", items: "Adobe Premiere Pro, Final Cut Pro" },
    { category: "Motion Graphics", items: "Adobe After Effects, Cinema 4D" },
    { category: "Color Grading", items: "DaVinci Resolve" },
    { category: "Audio", items: "Adobe Audition, Logic Pro" },
    { category: "Design", items: "Adobe Photoshop, Illustrator" },
  ];

  const milestones = [
    { year: "2019", event: "Started editing PUBG montages as a hobby" },
    { year: "2020", event: "First paid client project - gaming content" },
    { year: "2021", event: "Transitioned to professional commercial work" },
    { year: "2022", event: "Expanded to international clients and agencies" },
    { year: "2023", event: "Specialized in cinematic ads and motion graphics" },
    { year: "2024", event: "Built full-service video editing studio" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <SEOHead
        title="About Dinesh Singh - Professional Video Editor from India"
        description="Learn about Dinesh Singh's journey from PUBG montages to professional video editing. Specializing in cinematic ads, motion graphics, and content creation for global clients."
        canonicalUrl="https://dineshsingh.com/about"
      />
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-6" data-testid="heading-about">
              About the Studio
            </h1>
            <p className="text-xl text-muted-foreground">
              The journey from gaming montages to professional video production
            </p>
          </div>

          <div className="mb-16">
            <div className="w-full aspect-[4/3] rounded-lg bg-gradient-to-br from-primary/20 via-background to-emerald-highlight/10 flex items-center justify-center mb-8">
              <div className="text-center">
                <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="font-heading font-bold text-5xl text-primary">DS</span>
                </div>
                <p className="text-muted-foreground">Professional Photo Coming Soon</p>
              </div>
            </div>
          </div>

          <div className="prose prose-lg prose-invert max-w-none mb-16">
            <h2 className="font-heading font-bold text-3xl mb-6">My Story</h2>
            <p className="text-foreground leading-relaxed mb-4">
              I'm Dinesh Singh, a video editor and motion designer based in India. My journey into 
              professional video editing started in an unexpected place — creating PUBG gaming montages 
              in 2019. What began as a creative outlet quickly became a passion for visual storytelling.
            </p>
            <p className="text-foreground leading-relaxed mb-4">
              As I honed my skills, I realized the same principles that made gaming content engaging — 
              pacing, music sync, and visual impact — could transform commercial content. I gradually 
              transitioned from gaming edits to professional work, taking on projects for local businesses 
              and content creators.
            </p>
            <p className="text-foreground leading-relaxed mb-4">
              Today, I work with both Indian and international clients, specializing in cinematic ads, 
              storytelling reels, motion graphics, and product-focused edits. My approach combines 
              technical expertise with creative problem-solving. I don't just edit footage — I help 
              clients structure their stories, plan their shoots, and maximize the impact of every frame.
            </p>
            <p className="text-foreground leading-relaxed">
              What sets my work apart is attention to sound design, color grading, and pacing. I believe 
              great editing is invisible — it should feel effortless while guiding the viewer through 
              an emotional journey. Whether it's a 15-second Instagram Reel or a 3-minute brand film, 
              my goal is always the same: turn raw footage into content that stops the scroll and 
              drives results.
            </p>
          </div>

          <div className="mb-16">
            <h2 className="font-heading font-bold text-3xl mb-8">My Journey</h2>
            <div className="space-y-4">
              {milestones.map((milestone, index) => (
                <Card key={index} className="p-6 hover-elevate transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-20 shrink-0">
                      <Badge variant="outline" className="font-bold">
                        {milestone.year}
                      </Badge>
                    </div>
                    <p className="text-foreground leading-relaxed">{milestone.event}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <h2 className="font-heading font-bold text-3xl mb-8">Tools & Software</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {equipment.map((item, index) => (
                <Card key={index} className="p-6">
                  <h3 className="font-heading font-semibold text-lg mb-2">{item.category}</h3>
                  <p className="text-muted-foreground">{item.items}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <h2 className="font-heading font-bold text-3xl mb-8">What Makes Me Different</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold mb-2">Fast Turnaround</h3>
                <p className="text-sm text-muted-foreground">
                  Quick delivery without sacrificing quality
                </p>
              </Card>
              
              <Card className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold mb-2">Pre-Production Help</h3>
                <p className="text-sm text-muted-foreground">
                  Guidance on shooting and story structure
                </p>
              </Card>
              
              <Card className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold mb-2">Proven Results</h3>
                <p className="text-sm text-muted-foreground">
                  Edits that drive engagement and conversions
                </p>
              </Card>
            </div>
          </div>

          <Card className="p-12 bg-gradient-to-br from-primary/10 to-emerald-highlight/5 border-primary/20 text-center">
            <h2 className="font-heading font-bold text-3xl mb-4">
              Ready to Work Together?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Let's turn your raw footage into scroll-stopping content that drives real results.
              Whether you need a single ad or ongoing content creation, I'm here to help.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="default" data-testid="button-about-start-project">
                Start Your Project
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
