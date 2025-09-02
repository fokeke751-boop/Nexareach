const HowItWorks = () => {
  const steps = [
    {
      step: "01",
      title: "Connect Your Accounts",
      description: "Link all your social media platforms in seconds with our secure integration system.",
      icon: "🔗"
    },
    {
      step: "02", 
      title: "Set Your Strategy",
      description: "Configure automation rules, posting schedules, and engagement preferences tailored to your goals.",
      icon: "⚙️"
    },
    {
      step: "03",
      title: "Watch It Grow",
      description: "Sit back and watch your social presence expand while our AI handles the heavy lifting.",
      icon: "📈"
    }
  ];

  return (
    <section className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get started in{" "}
            <span className="glow-text">3 simple steps</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our streamlined onboarding process gets you from setup to social media success in minutes
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={step.step} className="text-center group">
              {/* Step Number & Icon */}
              <div className="relative mb-8">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center border border-primary/30 group-hover:border-primary/60 transition-all duration-300">
                  <span className="text-3xl">{step.icon}</span>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-black text-sm font-bold">
                  {step.step}
                </div>
              </div>

              {/* Step Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent transform -translate-x-1/2 -translate-y-1/2" />
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20 p-8 bg-card rounded-2xl border border-border">
          <h3 className="text-2xl font-bold mb-4 glow-text">
            Ready to transform your social media game?
          </h3>
          <p className="text-muted-foreground mb-6">
            Join the automation revolution and scale your presence like never before
          </p>
          <button className="btn-hero">
            Get Started Now - It's Free
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;