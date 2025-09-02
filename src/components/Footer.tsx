import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="py-20 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        {/* Main CTA Section */}
        <div className="text-center mb-16 p-12 bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl border border-primary/20">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to{" "}
            <span className="glow-text">automate your social growth</span>?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of creators and businesses who've transformed their social media presence with NEXAREACH
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="btn-hero text-lg px-12 py-6">
              Start Free Trial
            </Button>
            <Button variant="outline" size="lg" className="btn-ghost text-lg px-12 py-6">
              Schedule Demo
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            14-day free trial • No credit card required • Setup in 5 minutes
          </p>
        </div>

        {/* Footer Links */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="text-2xl font-bold glow-text">
              NEXAREACH
            </div>
            <p className="text-muted-foreground text-sm">
              Automate your social growth and scale your online presence with intelligent automation.
            </p>
          </div>

          {/* Product */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Product</h4>
            <div className="space-y-2 text-sm">
              <a href="#features" className="block text-muted-foreground hover:text-primary transition-colors">Features</a>
              <a href="#pricing" className="block text-muted-foreground hover:text-primary transition-colors">Pricing</a>
              <a href="#integrations" className="block text-muted-foreground hover:text-primary transition-colors">Integrations</a>
              <a href="#api" className="block text-muted-foreground hover:text-primary transition-colors">API</a>
            </div>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Company</h4>
            <div className="space-y-2 text-sm">
              <a href="#about" className="block text-muted-foreground hover:text-primary transition-colors">About Us</a>
              <a href="#blog" className="block text-muted-foreground hover:text-primary transition-colors">Blog</a>
              <a href="#careers" className="block text-muted-foreground hover:text-primary transition-colors">Careers</a>
              <a href="#contact" className="block text-muted-foreground hover:text-primary transition-colors">Contact</a>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Support</h4>
            <div className="space-y-2 text-sm">
              <a href="#help" className="block text-muted-foreground hover:text-primary transition-colors">Help Center</a>
              <a href="#community" className="block text-muted-foreground hover:text-primary transition-colors">Community</a>
              <a href="#status" className="block text-muted-foreground hover:text-primary transition-colors">Status</a>
              <a href="#privacy" className="block text-muted-foreground hover:text-primary transition-colors">Privacy</a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            © 2024 NEXAREACH. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#twitter" className="text-muted-foreground hover:text-primary transition-colors">
              <span className="sr-only">Twitter</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="#linkedin" className="text-muted-foreground hover:text-primary transition-colors">
              <span className="sr-only">LinkedIn</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="#instagram" className="text-muted-foreground hover:text-primary transition-colors">
              <span className="sr-only">Instagram</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C8.396 0 7.751.011 6.608.054 2.608.204.204 2.608.054 6.608.011 7.751 0 8.396 0 12.017s.011 4.267.054 5.408c.15 4-.756 7.396 4.244 7.544C5.751 23.989 6.396 24 10.017 24s4.267-.011 5.408-.054c4-.15 7.396-.756 7.544-4.244C23.989 18.267 24 17.622 24 14.017s-.011-4.267-.054-5.408C23.796 4.608 21.392 2.204 17.392 2.054 16.251.011 15.606 0 12.017 0zm0 2.158c3.555 0 3.975.014 5.38.054 3.675.166 5.133 1.624 5.299 5.299.04 1.405.054 1.825.054 5.38s-.014 3.975-.054 5.38c-.166 3.675-1.624 5.133-5.299 5.299-1.405.04-1.825.054-5.38.054s-3.975-.014-5.38-.054c-3.675-.166-5.133-1.624-5.299-5.299-.04-1.405-.054-1.825-.054-5.38s.014-3.975.054-5.38c.166-3.675 1.624-5.133 5.299-5.299 1.405-.04 1.825-.054 5.38-.054zM12.017 5.838a6.179 6.179 0 100 12.358 6.179 6.179 0 000-12.358zm0 10.18a4.001 4.001 0 110-8.003 4.001 4.001 0 010 8.003zm7.846-10.405a1.441 1.441 0 11-2.883 0 1.441 1.441 0 012.883 0z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;