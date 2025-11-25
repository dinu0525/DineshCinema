import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { CheckCircle2, ArrowLeft, Mail, Calendar } from "lucide-react";

export default function ThankYou() {
  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-emerald-highlight/10 flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-12 h-12 text-emerald-highlight" />
          </div>

          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6">
            Thanks for Reaching Out!
          </h1>
          
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            I've received your inquiry and will get back to you within 24 hours. 
            Looking forward to discussing your project!
          </p>

          <Card className="p-8 mb-8 text-left">
            <h2 className="font-heading font-semibold text-2xl mb-6 text-center">
              What Happens Next?
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <span className="font-heading font-bold text-primary">1</span>
                </div>
                <div>
                  <h3 className="font-heading font-semibold mb-1">Review Your Inquiry</h3>
                  <p className="text-muted-foreground">
                    I'll carefully review your project details and any footage you've shared.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <span className="font-heading font-bold text-primary">2</span>
                </div>
                <div>
                  <h3 className="font-heading font-semibold mb-1">Initial Response</h3>
                  <p className="text-muted-foreground">
                    You'll receive an email within 24 hours with my initial thoughts and availability.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <span className="font-heading font-bold text-primary">3</span>
                </div>
                <div>
                  <h3 className="font-heading font-semibold mb-1">Discovery Call</h3>
                  <p className="text-muted-foreground">
                    We'll schedule a quick call to discuss your vision, timeline, and budget in detail.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <span className="font-heading font-bold text-primary">4</span>
                </div>
                <div>
                  <h3 className="font-heading font-semibold mb-1">Proposal & Start</h3>
                  <p className="text-muted-foreground">
                    I'll send you a detailed proposal, and once approved, we'll kick off your project!
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link href="/">
              <Button variant="outline" size="lg" data-testid="button-thankyou-home">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <Link href="/work">
              <Button variant="secondary" size="lg" data-testid="button-thankyou-work">
                Browse More Work
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
            <Card className="p-6">
              <Mail className="w-6 h-6 text-primary mb-2 mx-auto" />
              <p className="text-sm text-muted-foreground">
                Check your inbox for a confirmation email
              </p>
            </Card>
            <Card className="p-6">
              <Calendar className="w-6 h-6 text-primary mb-2 mx-auto" />
              <p className="text-sm text-muted-foreground">
                Typical response time: 12-24 hours
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
