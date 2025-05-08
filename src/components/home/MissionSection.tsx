
import ScrollAnimate from "../ScrollAnimate";

const MissionSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-700/20 to-blue-900/30 z-0"></div>
      
      {/* Abstract pattern background */}
      <div className="absolute inset-0 opacity-20 z-0">
        <img 
          src="https://img.freepik.com/free-vector/gradient-network-connection-background_23-2148865392.jpg" 
          alt="Background pattern" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollAnimate>
            <div className="glassmorphic rounded-xl p-6 relative overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-purple-900/20"></div>
              <div className="relative">
                <img 
                  src="https://img.freepik.com/free-photo/businessman-using-tablet-analysis-graph-company-finance-strategy-statistics-success-concept-planning-future-office-room_74952-1410.jpg" 
                  alt="AI Crypto Technology" 
                  className="w-full h-full object-cover rounded-lg shadow-lg"
                />
                <div className="absolute bottom-4 right-4 bg-accent/80 backdrop-blur-sm p-3 rounded-lg shadow-lg">
                  <img 
                    src="https://img.freepik.com/free-vector/gradient-cryptocurrency-concept_23-2149165901.jpg" 
                    alt="Crypto logo" 
                    className="w-12 h-12 object-contain"
                  />
                </div>
              </div>
            </div>
          </ScrollAnimate>

          <ScrollAnimate delay={150}>
            <div className="bg-card/40 backdrop-blur-md rounded-xl p-8 shadow-lg border border-white/10">
              <h2 className="text-3xl md:text-4xl mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Our Mission</h2>
              <p className="text-lg opacity-80 mb-6">
                At Lunexa, our mission is to democratize access to sophisticated crypto trading strategies through cutting-edge artificial intelligence.
              </p>
              <p className="text-lg opacity-80 mb-6">
                We believe that everyone should have access to the tools and insights traditionally reserved for institutional investors and trading firms. By harnessing the power of AI, we're leveling the playing field and empowering individual traders to achieve their financial goals.
              </p>
              <p className="text-lg opacity-80 mb-8">
                Founded by a team of AI researchers and crypto enthusiasts, Lunexa was born from the desire to create a platform that combines deep technical analysis with an intuitive user experience.
              </p>

              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-accent/30 to-primary/30 flex items-center justify-center shadow-md">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 8C21 14 12 20 12 20C12 20 3 14 3 8C3 4.13401 7.02944 1 12 1C16.9706 1 21 4.13401 21 8Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 11C13.6569 11 15 9.65685 15 8C15 6.34315 13.6569 5 12 5C10.3431 5 9 6.34315 9 8C9 9.65685 10.3431 11 12 11Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="text-sm opacity-80">Cutting-edge research</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-accent/30 to-primary/30 flex items-center justify-center shadow-md">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19 14C20.1046 14 21 13.1046 21 12C21 10.8954 20.1046 10 19 10C17.8954 10 17 10.8954 17 12C17 13.1046 17.8954 14 19 14Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 7C13.1046 7 14 6.10457 14 5C14 3.89543 13.1046 3 12 3C10.8954 3 10 3.89543 10 5C10 6.10457 10.8954 7 12 7Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M5 14C6.10457 14 7 13.1046 7 12C7 10.8954 6.10457 10 5 10C3.89543 10 3 10.8954 3 12C3 13.1046 3.89543 14 5 14Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 21C13.1046 21 14 20.1046 14 19C14 17.8954 13.1046 17 12 17C10.8954 17 10 17.8954 10 19C10 20.1046 10.8954 21 12 21Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 7V17" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M7 12H17" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M5 14L19 10" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M19 14L5 10" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="text-sm opacity-80">Human-centered design</span>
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
