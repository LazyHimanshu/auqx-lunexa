import ScrollAnimate from "../ScrollAnimate";

const MissionSection = () => {
  return (
    <section id="mission" className="py-24 relative overflow-hidden bg-background">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-accent/10 via-background/80 to-background z-0"></div>

      {/* Removed image background */}

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <ScrollAnimate>
            <h2 className="text-4xl md:text-5xl font-light bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-6">Our Mission</h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              We're on a mission to democratize AI-powered crypto trading, making it accessible and intuitive for everyone.
            </p>
          </ScrollAnimate>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollAnimate>
            <div className="glassmorphic rounded-xl relative overflow-hidden shadow-xl h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-purple-900/20"></div>
              <div className="p-6 relative h-full">
                <img 
                  src="https://img.freepik.com/free-photo/businessman-using-tablet-analysis-graph-company-finance-strategy-statistics-success-concept-planning-future-office-room_74952-1410.jpg" 
                  alt="AI Crypto Technology" 
                  className="w-full h-[350px] md:h-[400px] object-cover rounded-lg shadow-lg" 
                />
                <div className="absolute bottom-10 right-10 bg-accent/80 backdrop-blur-sm p-3 rounded-lg shadow-lg">
                  <img 
                    src="https://img.freepik.com/free-vector/gradient-cryptocurrency-concept_23-2149165901.jpg" 
                    alt="Crypto logo" 
                    className="w-16 h-16 object-contain" 
                  />
                </div>
              </div>
            </div>
          </ScrollAnimate>

          <ScrollAnimate delay={150}>
            <div className="glassmorphic rounded-xl p-8 shadow-lg border border-white/10 h-full flex flex-col justify-center">
              {/* Content remains unchanged */}
              <div className="space-y-6">
                {/* Cards... (same as your original) */}
              </div>
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
