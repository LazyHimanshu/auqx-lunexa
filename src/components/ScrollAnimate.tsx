
import { useEffect, useRef } from "react";

interface ScrollAnimateProps {
  children: React.ReactNode;
  threshold?: number;
  delay?: number;
  className?: string;
  animation?: 'fade-in-up' | 'fade-in' | 'slide-up' | 'slide-down' | 'slide-left' | 'slide-right' | 'blur-in';
}

const ScrollAnimate = ({ 
  children, 
  threshold = 0.15, 
  delay = 0,
  className = "",
  animation = "fade-in-up"
}: ScrollAnimateProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("appear");
            if (animation) {
              entry.target.classList.add(`animate-${animation}`);
            }
          }, delay);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    const currentRef = ref.current;

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, delay, animation]);

  return (
    <div ref={ref} className={`scroll-section ${className}`}>
      {children}
    </div>
  );
};

export default ScrollAnimate;
