import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Instagram, Linkedin, Youtube, Mail } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Thanks for subscribing!",
      description: "You'll receive updates about new projects and editing tips.",
    });
    setEmail("");
  };

  return (
    <footer className="bg-card border-t border-card-border mt-24">
      <div className="container mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Dinesh Singh</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Professional video editor and motion designer specializing in cinematic ads and
              high-impact social content.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" data-testid="link-social-instagram">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="link-social-youtube">
                <Youtube className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="link-social-linkedin">
                <Linkedin className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/work">
                  <Button variant="link" className="h-auto p-0 text-muted-foreground" data-testid="link-footer-work">
                    Portfolio
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <Button variant="link" className="h-auto p-0 text-muted-foreground" data-testid="link-footer-about">
                    About Studio
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <Button variant="link" className="h-auto p-0 text-muted-foreground" data-testid="link-footer-contact">
                    Get in Touch
                  </Button>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Cinematic Ads</li>
              <li>Social Media Reels</li>
              <li>Motion Graphics</li>
              <li>Product Videos</li>
              <li>Real Estate Tours</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Stay Updated</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Get editing tips and project updates delivered to your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2">
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="input-newsletter-email"
              />
              <Button type="submit" variant="secondary" data-testid="button-newsletter-submit">
                <Mail className="w-4 h-4 mr-2" />
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Dinesh Singh. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Based in India • Working Worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
