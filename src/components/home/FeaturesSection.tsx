
import { ChartLineUp, Gauge, LockKeyhole, Sliders } from "lucide-react";
import ScrollAnimate from "../ScrollAnimate";

const features = [
  {
    icon: <ChartLineUp className="h-8 w-8 text-accent" strokeWidth={1} />,
    title: "Advanced AI Analysis",
    description:
      "Our sophisticated AI algorithms analyze market trends, news, and social sentiment in real-time to identify profitable trading opportunities.",
  },
  {
    icon: <Sliders className="h-8 w-8 text-accent" strokeWidth={1} />,
    title: "Customizable Trading Strategies",
    description:
      "Customize your trading bot with predefined strategies or create your own based on technical indicators, market conditions, and risk tolerance.",
  },
  {
    icon: <Gauge className="h-8 w-8 text-accent" strokeWidth={1} />,
    title: "Real-Time Performance Tracking",
    description:
      "Monitor your portfolio performance, trade history, and profitability metrics with our intuitive real-time dashboard.",
  },
  {
    icon: <LockKeyhole className="h-8 w-8 text-accent" strokeWidth={1} />,
    title: "Bank-Grade Security",
    description:
      "Your assets are protected with military-grade encryption, multi-signature wallets, and biometric authentication.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24">
      <div className="container mx-auto px-4">
        <ScrollAnimate>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Advanced Trading Features</h2>
            <p className="text-lg opacity-70 max-w-2xl mx-auto">
              Lunexa combines cutting-edge AI technology with intuitive design to give you a powerful yet user-friendly trading experience.
            </p>
          </div>
        </ScrollAnimate>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <ScrollAnimate key={feature.title} delay={index * 100} className="h-full">
              <div className="glassmorphic rounded-xl p-8 h-full feature-card">
                <div className="mb-6">{feature.icon}</div>
                <h3 className="text-xl mb-4">{feature.title}</h3>
                <p className="opacity-70">{feature.description}</p>
              </div>
            </ScrollAnimate>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
