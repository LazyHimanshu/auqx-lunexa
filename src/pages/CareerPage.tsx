
import { BriefcaseIcon, Clock, DollarSign, Globe, GraduationCap, MapPin } from "lucide-react";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import ScrollAnimate from "@/components/ScrollAnimate";
import ScrollToTop from "@/components/ScrollToTop";

interface Job {
  id: number;
  title: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  requirements: string[];
}

const jobs: Job[] = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    location: "Remote",
    type: "Full-time",
    salary: "$100K - $130K",
    description: "We're looking for an experienced frontend developer to join our team. You'll be responsible for building high-performance, responsive user interfaces for our platform.",
    requirements: [
      "5+ years experience with modern JavaScript frameworks (React preferred)",
      "Experience with TypeScript and state management libraries",
      "Understanding of UI/UX design principles",
      "Strong communication skills and ability to work in a remote team"
    ]
  },
  {
    id: 2,
    title: "Machine Learning Engineer",
    location: "New York, NY",
    type: "Full-time",
    salary: "$120K - $150K",
    description: "Join our AI team to develop and improve trading algorithms. You'll work on training models that analyze market data and help our users make better investment decisions.",
    requirements: [
      "Master's or PhD in Computer Science, Statistics, or related field",
      "Experience with PyTorch or TensorFlow",
      "Strong background in time series analysis",
      "Knowledge of financial markets is a plus"
    ]
  },
  {
    id: 3,
    title: "Product Manager",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$110K - $140K",
    description: "We're seeking a product manager to drive the development of our crypto trading platform features. You'll work closely with our engineering, design, and business teams.",
    requirements: [
      "3+ years of product management experience",
      "Understanding of financial technology products",
      "Strong analytical skills and data-driven approach",
      "Excellent communication and stakeholder management"
    ]
  },
  {
    id: 4,
    title: "DevOps Engineer",
    location: "Remote",
    type: "Contract",
    salary: "$90K - $120K",
    description: "Help us build and maintain our infrastructure. You'll be responsible for our CI/CD pipelines, cloud infrastructure, and ensuring system reliability.",
    requirements: [
      "Experience with AWS or GCP",
      "Knowledge of containerization and orchestration (Docker, Kubernetes)",
      "Infrastructure as code (Terraform)",
      "Strong scripting skills (Bash, Python)"
    ]
  }
];

const CareerPage = () => {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-24">
        {/* Header */}
        <section className="py-16 bg-gradient-to-b from-background to-background/50">
          <div className="container mx-auto px-4">
            <ScrollAnimate>
              <div className="max-w-3xl mx-auto text-center">
                <BriefcaseIcon size={48} className="mx-auto mb-4 text-accent" />
                <h1 className="text-4xl md:text-5xl mb-6">Join Our Team</h1>
                <p className="text-xl opacity-80 mb-8">
                  Help us reimagine the future of crypto trading with AI and machine learning.
                  We're looking for passionate individuals to build the next generation of financial technology.
                </p>
              </div>
            </ScrollAnimate>
          </div>
        </section>

        {/* Why Join Us */}
        <section className="py-16 bg-gradient-to-b from-background/50 to-background/80">
          <div className="container mx-auto px-4">
            <ScrollAnimate>
              <h2 className="text-3xl md:text-4xl mb-12 text-center">Why Work With Us</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="glassmorphic p-8 rounded-xl text-center">
                  <div className="bg-accent/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="text-accent" size={24} />
                  </div>
                  <h3 className="text-xl mb-4">Remote-First Culture</h3>
                  <p className="opacity-80">
                    Work from anywhere in the world. We believe talent isn't bound by geography.
                  </p>
                </div>
                
                <div className="glassmorphic p-8 rounded-xl text-center">
                  <div className="bg-accent/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="text-accent" size={24} />
                  </div>
                  <h3 className="text-xl mb-4">Continuous Learning</h3>
                  <p className="opacity-80">
                    We invest in your growth with learning stipends, conferences, and mentorship opportunities.
                  </p>
                </div>
                
                <div className="glassmorphic p-8 rounded-xl text-center">
                  <div className="bg-accent/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="text-accent" size={24} />
                  </div>
                  <h3 className="text-xl mb-4">Competitive Compensation</h3>
                  <p className="opacity-80">
                    We offer competitive salaries, equity options, and comprehensive benefits.
                  </p>
                </div>
              </div>
            </ScrollAnimate>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <ScrollAnimate>
              <h2 className="text-3xl md:text-4xl mb-12 text-center">Open Positions</h2>
              
              <div className="space-y-6 max-w-4xl mx-auto">
                {jobs.map((job) => (
                  <div key={job.id} className="glassmorphic p-6 md:p-8 rounded-xl">
                    <div className="flex flex-col md:flex-row justify-between mb-4">
                      <h3 className="text-2xl mb-2 md:mb-0">{job.title}</h3>
                      <button className="neuro-button py-2 px-4 self-start">Apply Now</button>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="flex items-center text-sm opacity-80">
                        <MapPin size={16} className="mr-1" />
                        {job.location}
                      </div>
                      <div className="flex items-center text-sm opacity-80">
                        <Clock size={16} className="mr-1" />
                        {job.type}
                      </div>
                      <div className="flex items-center text-sm opacity-80">
                        <DollarSign size={16} className="mr-1" />
                        {job.salary}
                      </div>
                    </div>
                    
                    <p className="mb-6 opacity-80">{job.description}</p>
                    
                    <div>
                      <h4 className="text-lg mb-3">Requirements:</h4>
                      <ul className="list-disc list-inside space-y-2 opacity-80">
                        {job.requirements.map((req, index) => (
                          <li key={index}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollAnimate>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-b from-background to-accent/10">
          <div className="container mx-auto px-4">
            <ScrollAnimate>
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl mb-6">Don't See a Position That Fits?</h2>
                <p className="text-xl opacity-80 mb-8">
                  We're always looking for exceptional talent. Send us your resume and let us know how you can contribute.
                </p>
                <button className="neuro-button px-8 py-3">
                  Send Open Application
                </button>
              </div>
            </ScrollAnimate>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default CareerPage;
