import automationImage from "@/assets/automation-feature.jpg";
import analyticsImage from "@/assets/analytics-feature.jpg";
import schedulingImage from "@/assets/scheduling-feature.jpg";
import engagementImage from "@/assets/engagement-feature.jpg";

const Features = () => {
  const features = [
    {
      title: "Smart Automation",
      description: "Automate posting, engagement, and responses across all platforms",
      image: automationImage,
      color: "from-primary to-secondary"
    },
    {
      title: "Advanced Analytics",
      description: "Track performance, growth metrics, and audience insights",
      image: analyticsImage,
      color: "from-secondary to-accent"
    },
    {
      title: "Content Scheduling", 
      description: "Plan and schedule content across multiple social platforms",
      image: schedulingImage,
      color: "from-accent to-primary"
    },
    {
      title: "Engagement Tools",
      description: "Manage comments, messages, and community interactions",
      image: engagementImage,
      color: "from-brand-purple to-brand-cyan"
    }
  ];

  return (
    <section className="py-24 px-4 relative section-glow">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything you need to{" "}
            <span className="glow-text">dominate social media</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful features designed to automate your workflow and amplify your social presence
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="feature-card group animate-float"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
               {/* Phone Card Container */}
               <div className="phone-card animate-rotate-y mb-4 max-w-[180px] mx-auto" 
                    style={{ animationDelay: `${index * 2}s` }}>
                 {/* Phone Screen */}
                 <div className="relative bg-black rounded-[1.2rem] overflow-hidden aspect-[9/16]">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Screen Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-20 mix-blend-overlay`} />
                </div>
                
                {/* Phone Notch */}
                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-16 h-1.5 bg-zinc-600 rounded-full" />
              </div>

              {/* Feature Info */}
              <div className="text-center space-y-3">
                <h3 className="text-xl font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20">
          <p className="text-muted-foreground mb-6">
            Join thousands of creators already growing with NEXAREACH
          </p>
          <button className="btn-hero inline-flex items-center gap-2">
            Start Your Free Trial
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;