
import ScrollAnimate from "../ScrollAnimate";

const steps = [{
  icon: "https://img.freepik.com/free-vector/cryptocurrency-bitcoin-golden-coin-with-circuit-network-digital-banking_1017-33846.jpg",
  title: "Connect Your Wallet",
  description: "Securely connect your existing crypto wallets or exchanges to Lunexa with our advanced API integration system."
}, {
  icon: "https://img.freepik.com/free-vector/ai-technology-brain-background-vector-digital-transformation-concept_53876-117812.jpg",
  title: "Set Up Your AI Assistant",
  description: "Configure your AI assistant with your trading preferences, risk tolerance, and investment goals."
}, {
  icon: "https://img.freepik.com/free-vector/forex-trading-background_52683-41604.jpg",
  title: "Automate Your Trading",
  description: "Let Lunexa analyze market trends and execute trades on your behalf based on sophisticated AI algorithms."
}];

const HowItWorksSection = () => {
  return <section id="how-it-works" className="py-24">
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
          {steps.map((step, index) => <ScrollAnimate key={step.title} delay={index * 150}>
              <div className="glassmorphic rounded-xl p-8 h-full flex flex-col items-center text-center">
                <div className="w-24 h-24 mb-6 flex items-center justify-center rounded-full overflow-hidden bg-gradient-to-br from-accent/40 to-primary/20">
                  <img src={step.icon} alt={step.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl mb-4">{step.title}</h3>
                <p className="opacity-70">{step.description}</p>
              </div>
            </ScrollAnimate>)}
        </div>
      </div>
    </section>;
};

export default HowItWorksSection;
