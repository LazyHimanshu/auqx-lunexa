
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import ScrollAnimate from "../ScrollAnimate";

const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <div 
          className={`transition-all duration-700 transform ${
            loaded ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs tracking-wider bg-accent/20 text-accent mb-6">
            NEXT GENERATION OF CRYPTO TRADING
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-6 bg-gradient-to-r from-white to-white/70 bg-clip-text">
            Trade Smarter with <span className="text-accent">AI-Powered</span> Crypto Insights
          </h1>
          <p className="text-lg md:text-xl opacity-80 max-w-3xl mx-auto mb-10">
            Lunexa combines artificial intelligence with cutting-edge trading strategies to help you maximize your crypto investments with precision and ease.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
            <a href="/#pricing" className="neuro-button group">
              Get Started <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={16} />
            </a>
            <a href="/#how-it-works" className="flex items-center text-sm text-foreground/70 hover:text-foreground transition-colors">
              Learn how it works <ArrowRight className="inline-block ml-1" size={14} />
            </a>
          </div>
        </div>

        <ScrollAnimate threshold={0.1}>
          <div className="mt-16 md:mt-20 relative max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-gradient-radial from-accent/20 to-transparent opacity-70 blur-3xl rounded-full"></div>
            <img 
              src="/lovable-uploads/fd535f1b-0dbb-4cec-8b57-1ab07c8e6791.png" 
              alt="Lunexa Dashboard" 
              className="relative z-10 rounded-lg border border-white/10 shadow-2xl"
            />
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
};

export default HeroSection;
