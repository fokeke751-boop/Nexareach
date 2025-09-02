const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Content Creator",
      company: "@sarahcreates",
      content: "NEXAREACH transformed my social media game completely. I went from spending 4 hours a day on social to just 30 minutes while growing my audience 5x faster.",
      avatar: "SC"
    },
    {
      name: "Marcus Rodriguez", 
      role: "Marketing Director",
      company: "TechFlow Inc",
      content: "The automation features are incredible. Our engagement rates increased by 300% and we're reaching audiences we never thought possible. Best investment we've made.",
      avatar: "MR"
    },
    {
      name: "Emma Thompson",
      role: "Agency Owner", 
      company: "Digital Boost Agency",
      content: "Managing 50+ client accounts used to be overwhelming. Now with NEXAREACH, our team can focus on strategy while the platform handles execution flawlessly.",
      avatar: "ET"
    }
  ];

  return (
    <section className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Loved by creators{" "}
            <span className="glow-text">worldwide</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of successful creators and businesses scaling their social presence
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.name}
              className="feature-card animate-float"
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              {/* Quote */}
              <div className="mb-6">
                <svg className="w-8 h-8 text-primary/30 mb-4" fill="currentColor" viewBox="0 0 32 32">
                  <path d="M10 8v8c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V8c0-4.4 3.6-8 8-8v4c-2.2 0-4 1.8-4 4h2c1.1 0 2 .9 2 2zm16 0v8c0 1.1-.9 2-2 2h-4c-1.1 0-2-.9-2-2V8c0-4.4 3.6-8 8-8v4c-2.2 0-4 1.8-4 4h2c1.1 0 2 .9 2 2z"/>
                </svg>
                <p className="text-foreground leading-relaxed">
                  "{testimonial.content}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-black font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                  <div className="text-sm text-primary">
                    {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold glow-text">10K+</div>
            <div className="text-sm text-muted-foreground">Active Users</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold glow-text">500M+</div>
            <div className="text-sm text-muted-foreground">Posts Automated</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold glow-text">300%</div>
            <div className="text-sm text-muted-foreground">Avg Growth Rate</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold glow-text">98%</div>
            <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;