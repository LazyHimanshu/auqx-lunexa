
import ScrollAnimate from "../ScrollAnimate";

const steps = [
  {
    icon: "/lovable-uploads/f4fa6368-d031-460a-9085-7d5cf1aad90e.png",
    title: "Connect Your Wallet",
    description:
      "Securely connect your existing crypto wallets or exchanges to Lunexa with our advanced API integration system.",
  },
  {
    icon: "/lovable-uploads/e736f922-4cf8-4d83-a73b-b3380189d840.png",
    title: "Set Up Your AI Assistant",
    description:
      "Configure your AI assistant with your trading preferences, risk tolerance, and investment goals.",
  },
  {
    icon: "/lovable-uploads/b719a9b6-6bcb-4808-9436-ffd60e068677.png",
    title: "Automate Your Trading",
    description:
      "Let Lunexa analyze market trends and execute trades on your behalf based on sophisticated AI algorithms.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24">
      <div className="container mx-auto px-4">
        <ScrollAnimate>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">How It Works</h2>
            <p className="text-lg opacity-70 max-w-2xl mx-auto">
              Getting started with Lunexa is easy. Follow these simple steps to begin your AI-powered crypto trading journey.
            </p>
          </div>
        </ScrollAnimate>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <ScrollAnimate key={step.title} delay={index * 150}>
              <div className="glassmorphic rounded-xl p-8 h-full flex flex-col items-center text-center">
                <div className="w-16 h-16 mb-6 flex items-center justify-center rounded-full bg-accent/20">
                  <img src={step.icon} alt={step.title} className="w-8 h-8" />
                </div>
                <h3 className="text-xl mb-4">{step.title}</h3>
                <p className="opacity-70">{step.description}</p>
              </div>
            </ScrollAnimate>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
