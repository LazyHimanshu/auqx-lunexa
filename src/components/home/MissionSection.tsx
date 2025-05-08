
import ScrollAnimate from "../ScrollAnimate";

const MissionSection = () => {
  return (
    <section id="mission" className="py-24 relative overflow-hidden bg-background">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-accent/10 via-background/80 to-background z-0"></div>
      
      {/* Abstract pattern background */}
      <div className="absolute inset-0 opacity-10 z-0">
        <div className="absolute inset-0" style={{
          backgroundImage: "url('https://img.freepik.com/free-vector/abstract-technology-particle-background_52683-25766.jpg?w=1380&t=st=1715199223~exp=1715199823~hmac=a942c45f0c0b4f172c28955e70b29a1c8a5feb362092388c59b5c1f8547f662e')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mixBlendMode: 'overlay'
        }}></div>
      </div>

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
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center shadow-glow flex-shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M3 12H4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M20 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 3V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 20V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">Democratizing Trading</h3>
                    <p className="text-foreground/70">
                      We believe that everyone should have access to sophisticated crypto trading strategies, not just institutions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center shadow-glow flex-shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.5 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V7.5L14.5 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 18V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M9 15L12 12L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">Founded by Experts</h3>
                    <p className="text-foreground/70">
                      Our team combines deep expertise in AI research and cryptocurrency markets to deliver powerful trading solutions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center shadow-glow flex-shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 16V8C20.9996 7.64928 20.9071 7.30481 20.7315 7.00116C20.556 6.69752 20.3037 6.44536 20 6.27L13 2.27C12.696 2.09446 12.3511 2.00205 12 2.00205C11.6489 2.00205 11.304 2.09446 11 2.27L4 6.27C3.69626 6.44536 3.44398 6.69752 3.26846 7.00116C3.09294 7.30481 3.00036 7.64928 3 8V16C3.00036 16.3507 3.09294 16.6952 3.26846 16.9988C3.44398 17.3025 3.69626 17.5546 4 17.73L11 21.73C11.304 21.9055 11.6489 21.998 12 21.998C12.3511 21.998 12.696 21.9055 13 21.73L20 17.73C20.3037 17.5546 20.556 17.3025 20.7315 16.9988C20.9071 16.6952 20.9996 16.3507 21 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M3.27 7L12 12L20.73 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">Human-Centered Design</h3>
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
