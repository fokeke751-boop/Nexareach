import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "$19",
      period: "/month",
      description: "Perfect for individuals and content creators",
      features: [
        "3 social media accounts",
        "50 scheduled posts/month", 
        "Basic analytics dashboard",
        "Community support",
        "Mobile app access"
      ],
      popular: false
    },
    {
      name: "Professional", 
      price: "$49",
      period: "/month",
      description: "Ideal for growing businesses and agencies",
      features: [
        "10 social media accounts",
        "Unlimited scheduled posts",
        "Advanced analytics & reporting",
        "AI-powered content suggestions",
        "Priority support",
        "Team collaboration tools",
        "Custom branding"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "$99", 
      period: "/month",
      description: "For large teams and enterprise-level needs",
      features: [
        "Unlimited social accounts",
        "Unlimited everything", 
        "Advanced AI automation",
        "Custom integrations",
        "Dedicated account manager", 
        "White-label solutions",
        "Advanced security features",
        "Custom onboarding"
      ],
      popular: false
    }
  ];

  return (
    <section className="py-24 px-4 relative section-glow">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Simple, transparent{" "}
            <span className="glow-text">pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan to accelerate your social media growth. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div 
              key={plan.name}
              className={`
                feature-card relative
                ${plan.popular ? 'border-2 border-primary scale-105 shadow-[var(--glow-primary)]' : ''}
              `}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-primary to-secondary text-black px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold glow-text">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-muted-foreground text-sm">
                  {plan.description}
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button 
                className={`
                  w-full py-6 text-base font-semibold
                  ${plan.popular ? 'btn-hero' : 'btn-ghost'}
                `}
              >
                {plan.popular ? 'Start Free Trial' : 'Get Started'}
              </Button>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-16 space-y-4">
          <p className="text-muted-foreground">
            All plans include a 14-day free trial • No credit card required • Cancel anytime
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <span>💳 Secure payments</span>
            <span>🔒 Enterprise security</span>
            <span>🛡️ GDPR compliant</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;