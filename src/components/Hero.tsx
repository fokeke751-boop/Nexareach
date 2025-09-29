import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4">
      <div className="container mx-auto text-center">
        <div className="space-y-8 max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white">
            <span className="block">Scale Your</span>
            <span className="block glow-text animate-pulse-glow">
              Social Presence
            </span>
          </h1>
          
          {/* Tagline */}
          <div className="space-y-4">
            <p className="text-xl md:text-2xl text-white font-medium">
              Automate your social growth
            </p>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              NEXAREACH empowers individuals and businesses to automate online management tasks, 
              save time, and maximize engagement across all social platforms.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button size="lg" className="btn-hero text-lg px-12 py-6">
              Get Started Free
            </Button>
            <Button variant="outline" size="lg" className="btn-ghost text-lg px-12 py-6">
              Watch Demo
            </Button>
          </div>

          {/* Social Proof */}
          <div className="pt-16 space-y-4">
            <p className="text-sm text-white/70">
              Trusted by 10,000+ creators and businesses
            </p>
            <div className="flex items-center justify-center gap-8 text-white/60">
              <div className="text-sm font-medium">Instagram</div>
              <div className="text-sm font-medium">Twitter</div>
              <div className="text-sm font-medium">LinkedIn</div>
              <div className="text-sm font-medium">Facebook</div>
              <div className="text-sm font-medium">TikTok</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;