import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollAnimate from "@/components/ScrollAnimate";
const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return <div className="min-h-screen">
      <Navigation />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          <ScrollAnimate>
            <h1 className="text-4xl md:text-5xl mb-6">About Lunexa</h1>
            <p className="text-lg opacity-70 max-w-3xl mb-12">
              The story of how we're revolutionizing crypto trading with advanced AI technology
            </p>
          </ScrollAnimate>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <ScrollAnimate>
              <div className="glassmorphic h-full rounded-xl p-6 overflow-hidden relative">
                <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-radial from-accent/20 to-transparent"></div>
                <div className="relative z-10 h-full flex flex-col justify-center">
                  <h2 className="text-3xl mb-6">Our Story</h2>
                  <p className="opacity-70 mb-4">
                    Lunexa began in 2020 when a group of AI researchers and crypto enthusiasts came together with a shared vision: to make sophisticated trading algorithms accessible to individual investors.
                  </p>
                  <p className="opacity-70">
                    After witnessing the disparity between retail traders and institutional investors in the crypto market, our founders decided to bridge this gap by leveraging the power of artificial intelligence.
                  </p>
                </div>
              </div>
            </ScrollAnimate>

            <ScrollAnimate delay={200}>
              <div className="glassmorphic h-full rounded-xl overflow-hidden  aspect-[4/3] max-w-[70vh]">
                <img src="https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2048&q=80" alt="Team collaboration" className="w-full h-full object-cover" />
              </div>
            </ScrollAnimate>
          </div>

          <ScrollAnimate>
            <div className="max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl mb-6">Our Vision</h2>
              <p className="text-lg opacity-70 mb-6">
                We envision a future where the sophisticated trading tools and insights traditionally reserved for institutional investors are available to everyone, regardless of their experience or capital.
              </p>
              <p className="text-lg opacity-70">
                Our platform is designed to level the playing field in the crypto market, empowering individual traders to make smarter decisions backed by advanced AI technology and real-time market analysis.
              </p>
            </div>
          </ScrollAnimate>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <ScrollAnimate>
              <div className="glassmorphic rounded-xl p-8 h-full">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-accent">
                    <path d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12.0001 4C7.5889 4 4.00012 7.58172 4.00012 12C4.00012 16.4183 7.5889 20 12.0001 20C16.4114 20 20.0001 16.4183 20.0001 12C20.0001 7.58172 16.4114 4 12.0001 4Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 2V4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 20V22" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M4.9282 4.92871L6.3425 6.34292" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M17.6577 17.6569L19.0719 19.0711" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M2 12H4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M20 12H22" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M4.9282 19.0711L6.3425 17.6569" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M17.6577 6.34292L19.0719 4.92871" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-xl mb-4">Innovation</h3>
                <p className="opacity-70">
                  We are constantly pushing the boundaries of what's possible with AI and blockchain technology to create cutting-edge trading solutions.
                </p>
              </div>
            </ScrollAnimate>

            <ScrollAnimate delay={150}>
              <div className="glassmorphic rounded-xl p-8 h-full">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-accent">
                    <path d="M20.91 11.12C20.91 16.01 17.36 20.59 12.51 21.93C12.18 22.02 11.82 22.02 11.49 21.93C6.64 20.59 3.09 16.01 3.09 11.12V6.73C3.09 5.91 3.64 4.98 4.4 4.67L10.93 2.11C11.59 1.87 12.43 1.87 13.08 2.11L19.61 4.67C20.36 4.98 20.92 5.91 20.92 6.73V11.12H20.91Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 12.5C13.1046 12.5 14 11.6046 14 10.5C14 9.39543 13.1046 8.5 12 8.5C10.8954 8.5 10 9.39543 10 10.5C10 11.6046 10.8954 12.5 12 12.5Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 12.5V15.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-xl mb-4">Security</h3>
                <p className="opacity-70">
                  We prioritize the security of your assets and data with bank-level encryption and multi-layered security protocols.
                </p>
              </div>
            </ScrollAnimate>

            <ScrollAnimate delay={300}>
              <div className="glassmorphic rounded-xl p-8 h-full">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-accent">
                    <path d="M8 12H16" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 16V8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-xl mb-4">Accessibility</h3>
                <p className="opacity-70">
                  We design our platform with user experience in mind, making sophisticated trading tools accessible to traders of all skill levels.
                </p>
              </div>
            </ScrollAnimate>
          </div>

          <ScrollAnimate>
            <div className="glassmorphic rounded-xl p-8 md:p-12 mb-20">
              <h2 className="text-3xl mb-6">Our Team</h2>
              <p className="text-lg opacity-70 mb-10">
                Lunexa brings together experts from diverse fields including artificial intelligence, blockchain technology, financial markets, and user experience design.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                    <img alt="David Chen" className="w-full h-full object-cover" src="https://img.freepik.com/free-photo/waist-up-portrait-handsome-serious-unshaven-male-keeps-hands-together-dressed-dark-blue-shirt-has-talk-with-interlocutor-stands-against-white-wall-self-confident-man-freelancer_273609-16320.jpg?ga=GA1.1.2132331690.1745845823&w=740" />
                  </div>
                  <h3 className="text-xl mb-1">David Chen</h3>
                  <p className="text-accent mb-3">CEO & Co-founder</p>
                  <p className="text-sm opacity-70">
                    Former AI researcher at Google with 10+ years of experience in machine learning
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                    <img alt="Elena Rodriguez" className="w-full h-full object-cover" src="https://img.freepik.com/free-photo/confident-man-standing-smiling_53876-13976.jpg?ga=GA1.1.2132331690.1745845823&w=740" />
                  </div>
                  <h3 className="text-xl mb-1">Elena Rodriguez</h3>
                  <p className="text-accent mb-3">CTO & Co-founder</p>
                  <p className="text-sm opacity-70">
                    Blockchain developer with experience at Ethereum Foundation and Consensys
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                    <img alt="James Wilson" className="w-full h-full object-cover" src="https://img.freepik.com/free-photo/portrait-man-foding-his-hands_171337-15873.jpg?ga=GA1.1.2132331690.1745845823&w=740" />
                  </div>
                  <h3 className="text-xl mb-1">James Wilson</h3>
                  <p className="text-accent mb-3">Head of Trading</p>
                  <p className="text-sm opacity-70">
                    Former quantitative analyst with 15 years of experience in traditional and crypto markets
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                    <img alt="Sophia Kim" className="w-full h-full object-cover" src="https://img.freepik.com/free-photo/confident-man-standing-smiling_53876-13976.jpg?ga=GA1.1.2132331690.1745845823&w=740" />
                  </div>
                  <h3 className="text-xl mb-1">Sophia Kim</h3>
                  <p className="text-accent mb-3">Head of Product</p>
                  <p className="text-sm opacity-70">
                    UX specialist with previous roles at Coinbase and Robinhood
                  </p>
                </div>
              </div>
            </div>
          </ScrollAnimate>

          <ScrollAnimate>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl mb-6">Join Us on Our Journey</h2>
              <p className="text-lg opacity-70 mb-8">
                We're just getting started on our mission to democratize crypto trading. Whether you're an experienced trader or just beginning your crypto journey, we invite you to join us.
              </p>
              <a href="/#pricing" className="neuro-button inline-block">
                Get Started Today
              </a>
            </div>
          </ScrollAnimate>
        </div>
      </main>
      <Footer />
    </div>;
};
export default AboutPage;