import { Brain, Compass, ShieldCheck } from "lucide-react";
import ScrollAnimate from "../ScrollAnimate";

const missions = [
  {
    icon: <Brain className="h-8 w-8 text-accent" strokeWidth={1} />,
    title: "Empower Traders with AI",
    description:
      "Leverage cutting-edge artificial intelligence to give traders insights and automation for smarter decisions.",
  },
  {
    icon: <Compass className="h-8 w-8 text-accent" strokeWidth={1} />,
    title: "Simplify Trading Strategies",
    description:
      "Make crypto trading accessible by offering simplified, customizable, and automated strategy templates.",
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-accent" strokeWidth={1} />,
    title: "Prioritize Security & Trust",
    description:
      "Maintain top-tier security through encryption, multi-sig wallets, and biometric authentication for user protection.",
  },
];

const MissionSection = () => {
  return (
    <section id="mission" className="py-24">
      <div className="container mx-auto px-4">
        <ScrollAnimate>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Our Mission</h2>
            <p className="text-lg opacity-70 max-w-2xl mx-auto">
              At Lunexa, our mission is to democratize access to AI-powered trading by blending innovation, simplicity, and military-grade security.
            </p>
          </div>
        </ScrollAnimate>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {missions.map((mission, index) => (
            <ScrollAnimate key={mission.title} delay={index * 100} className="h-full">
              <div className="glassmorphic rounded-xl p-8 h-full">
                <div className="mb-6">{mission.icon}</div>
                <h3 className="text-xl mb-4">{mission.title}</h3>
                <p className="opacity-70">{mission.description}</p>
              </div>
            </ScrollAnimate>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
