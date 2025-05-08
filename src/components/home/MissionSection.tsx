import ScrollAnimate from "../ScrollAnimate";

const MissionSection = () => {
  return (
    <section id="mission" className="py-24 relative overflow-hidden bg-background">
      {/* Radial gradient background only */}
      <div className="absolute inset-0 bg-gradient-radial from-accent/10 via-background/80 to-background z-0"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <ScrollAnimate>
            <h2 className="text-4xl md:text-5xl font-light bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              We're on a mission to democratize AI-powered crypto trading, making it accessible and intuitive for everyone.
            </p>
          </ScrollAnimate>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollAnimate>
            <div className="glassmorphic rounded-xl p-8 shadow-lg border border-white/10 h-full flex flex-col justify-center">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center shadow-glow">
                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="4" />
                      <line x1="4" y1="12" x2="5" y2="12" />
                      <line x1="19" y1="12" x2="20" y2="12" />
                      <line x1="12" y1="4" x2="12" y2="5" />
                      <line x1="12" y1="19" x2="12" y2="20" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                      Democratizing Trading
                    </h3>
                    <p className="text-foreground/70">
                      We believe that everyone should have access to sophisticated crypto trading strategies, not just institutions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center shadow-glow">
                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2Z" />
                      <path d="M14 2v6h6" />
                      <line x1="12" y1="12" x2="12" y2="18" />
                      <polyline points="9 15 12 12 15 15" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                      Founded by Experts
                    </h3>
                    <p className="text-foreground/70">
                      Our team combines deep expertise in AI research and cryptocurrency markets to deliver powerful trading solutions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center shadow-glow">
                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.73Z" />
                      <polyline points="3.27 7 12 12 20.73 7" />
                      <line x1="12" y1="22" x2="12" y2="12" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                      Human-Centered Design
                    </h3>
                    <p className="text-foreground/70">
                      We've built our platform with an intuitive interface that combines powerful AI with exceptional user experience.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
