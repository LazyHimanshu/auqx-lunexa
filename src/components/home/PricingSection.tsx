
import { Check } from "lucide-react";
import ScrollAnimate from "../ScrollAnimate";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for beginners exploring the crypto market",
    features: [
      "Limited AI market analysis",
      "Manual trading only",
      "Basic portfolio tracking",
      "Email support",
    ],
    buttonText: "Start Free",
    buttonLink: "#",
    recommended: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "per month",
    description: "For serious traders who want AI-powered advantages",
    features: [
      "Full AI market analysis",
      "Automated trading strategies",
      "Advanced portfolio tracking",
      "Priority support",
      "Custom alerts and notifications",
      "Trading across multiple exchanges",
      "Historical performance analysis",
    ],
    buttonText: "Get Pro",
    buttonLink: "#",
    recommended: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "pricing",
    description: "For teams and professional trading firms",
    features: [
      "Everything in Pro",
      "Unlimited trading bots",
      "Advanced API access",
      "Dedicated account manager",
      "Custom feature development",
      "White-label options",
      "Priority feature requests",
    ],
    buttonText: "Contact Us",
    buttonLink: "/contact",
    recommended: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24">
      <div className="container mx-auto px-4">
        <ScrollAnimate>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Simple, Transparent Pricing</h2>
            <p className="text-lg opacity-70 max-w-2xl mx-auto">
              Choose the plan that suits your trading needs. No hidden fees or commitments.
            </p>
          </div>
        </ScrollAnimate>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <ScrollAnimate key={plan.name} delay={index * 150}>
              <div className={`glassmorphic rounded-xl p-8 h-full flex flex-col ${plan.recommended ? "ring-2 ring-accent/50" : ""}`}>
                {plan.recommended && (
                  <div className="bg-accent/20 text-accent text-xs rounded-full px-4 py-1 w-fit mb-6">
                    Recommended
                  </div>
                )}
                <h3 className="text-2xl mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-3xl">{plan.price}</span>{" "}
                  <span className="text-foreground/60 text-sm">{plan.period}</span>
                </div>
                <p className="text-foreground/70 mb-6">{plan.description}</p>

                <div className="mb-6">
                  <p className="text-sm text-foreground/80 mb-4">What's included:</p>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <Check className="h-5 w-5 text-accent mr-3 flex-shrink-0" strokeWidth={1.5} />
                        <span className="text-sm text-foreground/70">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6">
                  <a
                    href={plan.buttonLink}
                    className={`block py-3 rounded-lg text-center transition-all ${
                      plan.recommended
                        ? "neuro-button"
                        : "border border-white/10 text-foreground/80 hover:bg-white/5"
                    }`}
                  >
                    {plan.buttonText}
                  </a>
                </div>
              </div>
            </ScrollAnimate>
          ))}
        </div>

        <ScrollAnimate delay={300}>
          <p className="text-center text-sm opacity-70 mt-10">
            All plans include our 14-day money-back guarantee. No questions asked.
          </p>
        </ScrollAnimate>
      </div>
    </section>
  );
};

export default PricingSection;
