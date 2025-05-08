import ScrollAnimate from "../ScrollAnimate";

const MissionSection = () => {
  return (
    <section id="mission" className="relative z-10 py-24 bg-background overflow-hidden">
      {/* Radial gradient background (same as others) */}
      <div className="absolute inset-0 bg-gradient-radial from-[#2e026d]/20 via-background to-background z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <ScrollAnimate>
            <h2 className="text-4xl md:text-5xl font-light bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              We’re committed to making AI-driven crypto trading accessible, secure, and intuitive for everyone.
            </p>
          </ScrollAnimate>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <ScrollAnimate>
            <div className="bg-background/50 backdrop-blur-md border border-white/10 rounded-xl p-6 md:p-8 shadow-glow">
              <h3 className="text-xl font-semibold text-white mb-2">
                Democratizing Trading
              </h3>
              <p className="text-foreground/70">
                We believe advanced trading tools should be available to all, not just institutions.
              </p>
            </div>
          </ScrollAnimate>

          {/* Card 2 */}
          <ScrollAnimate>
            <div className="bg-background/50 backdrop-blur-md border border-white/10 rounded-xl p-6 md:p-8 shadow-glow">
              <h3 className="text-xl font-semibold text-white mb-2">
                AI & Crypto Experts
              </h3>
              <p className="text-foreground/70">
                Our team blends deep AI research experience with real-world crypto trading knowledge.
              </p>
            </div>
          </ScrollAnimate>

          {/* Card 3 */}
          <ScrollAnimate>
            <div className="bg-background/50 backdrop-blur-md border border-white/10 rounded-xl p-6 md:p-8 shadow-glow">
              <h3 className="text-xl font-semibold text-white mb-2">
                Human-Centered Design
              </h3>
              <p className="text-foreground/70">
                Our platform is built for users — intuitive, sleek, and optimized for seamless experience.
              </p>
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
