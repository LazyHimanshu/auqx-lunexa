import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import ScrollAnimate from "../ScrollAnimate";

interface Testimonial {
  id: number;
  name: string;
  position: string;
  image: string;
  quote: string;
  result: string;
}

const testimonials: Testimonial[] = [{
  id: 1,
  name: "Michael Chen",
  position: "Financial Advisor",
  image: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=634&q=80",
  quote: "I recommend Lunexa to all my clients interested in crypto markets. The risk management features give them peace of mind while the AI maximizes their opportunities.",
  result: "Reduced risk exposure by 35%"
}, {
  id: 2,
  name: "Sarah Johnson",
  position: "Day Trader",
  image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=634&q=80",
  quote: "As a full-time trader, Lunexa has revolutionized my approach. The AI notifications for market movements have helped me catch opportunities I would have otherwise missed.",
  result: "Improved portfolio performance by 28%"
}, {
  id: 3,
  name: "Alex Rodriguez",
  position: "Tech Entrepreneur",
  image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=634&q=80",
  quote: "The automation features in Lunexa are incredible. I can set my strategy parameters and let the AI handle the rest, freeing up my time to focus on my business.",
  result: "Automated 85% of trading decisions"
}, {
  id: 4,
  name: "Emma Wilson",
  position: "Crypto Investor",
  image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=634&q=80",
  quote: "I was skeptical about AI trading tools until I tried Lunexa. The platform's intuitive design combined with powerful analytics has transformed my investment approach.",
  result: "+42% returns in first quarter"
}];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  
  const nextTestimonial = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex(prevIndex => prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };
  const prevTestimonial = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex(prevIndex => prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  // Handle touch events for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    if (isLeftSwipe) {
      nextTestimonial();
    } else if (isRightSwipe) {
      prevTestimonial();
    }
  };

  // Auto-scroll
  useEffect(() => {
    const timer = setInterval(() => {
      nextTestimonial();
    }, 8000);
    return () => clearInterval(timer);
  }, []);
  
  return <section id="testimonials" className="py-24">
      <div className="container mx-auto px-4">
        <ScrollAnimate>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">What Our Users Say</h2>
            <p className="text-lg opacity-70 max-w-2xl mx-auto">
              Thousands of traders are already using Lunexa to optimize their crypto investments. Here's what they have to say.
            </p>
          </div>
        </ScrollAnimate>

        <ScrollAnimate delay={150}>
          <div className="relative" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
            <div className="overflow-hidden" ref={testimonialsRef}>
              <div className="flex transition-transform duration-500 ease-in-out" style={{
              transform: `translateX(-${currentIndex * 100}%)`
            }}>
                {testimonials.map(testimonial => <div key={testimonial.id} className="glassmorphic min-w-full rounded-xl p-8 md:p-10">
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                      <div className="flex-shrink-0">
                        <Avatar className="w-24 h-24 border-4 border-accent/30 shadow-lg">
                          <AvatarImage src={testimonial.image} alt={testimonial.name} className="object-cover" />
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      </div>
                      
                      <div className="flex-1">
                        <div className="text-2xl mb-4 opacity-40">"</div>
                        <p className="text-lg mb-6 italic opacity-80">
                          "{testimonial.quote}"
                        </p>
                        
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div>
                            <h4 className="text-lg font-normal">{testimonial.name}</h4>
                            <p className="text-sm opacity-70">{testimonial.position}</p>
                          </div>
                          
                          <div className="text-accent text-sm">
                            {testimonial.result}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>)}
              </div>
            </div>
            
            <button onClick={prevTestimonial} className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/2 md:translate-x-0 bg-background/80 backdrop-blur-sm p-2 rounded-full border border-white/10 hover:bg-background transition-colors" aria-label="Previous testimonial">
              <ChevronLeft size={18} />
            </button>
            
            <button onClick={nextTestimonial} className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 md:translate-x-0 bg-background/80 backdrop-blur-sm p-2 rounded-full border border-white/10 hover:bg-background transition-colors" aria-label="Next testimonial">
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="flex justify-center mt-6 gap-2">
            {testimonials.map((_, index) => <button key={index} onClick={() => setCurrentIndex(index)} className={`w-2 h-2 rounded-full transition-all ${currentIndex === index ? "bg-accent w-6" : "bg-accent/30"}`} aria-label={`Go to testimonial ${index + 1}`} />)}
          </div>
        </ScrollAnimate>
      </div>
    </section>;
};

export default TestimonialsSection;
