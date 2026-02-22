import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const CoordinationSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 px-4 sm:px-6">
      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-softBlue/5 rounded-full blur-[100px] md:blur-[150px]" />

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left side - Image */}
          <div className={`relative transition-all duration-1000 order-last lg:order-first ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl shadow-royalPurple/20">
              <img
                src="/assets/generated/coordination-dashboard.dim_800x600.png"
                alt="Real-Time Coordination"
                className="w-full h-auto object-cover"
              />
              {/* Purple gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-softBlue/30 via-royalPurple/20 to-transparent mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-deepBlack/60 via-transparent to-transparent" />
            </div>
          </div>

          {/* Right side - Text */}
          <div className={`space-y-5 md:space-y-6 text-center lg:text-left transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`} style={{ transitionDelay: '200ms' }}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Real-Time
              <br />
              <span className="bg-gradient-to-r from-softBlue to-royalPurple bg-clip-text text-transparent">
                Coordination
              </span>
            </h2>

            <p className="text-base sm:text-lg text-lightGray leading-relaxed">
              Our team ensures smooth communication, vendor management, and on-site coordination for stress-free events.
            </p>

            <Button
              onClick={() => scrollToSection('contact')}
              className="w-full md:w-auto bg-gradient-to-r from-royalPurple to-softViolet text-white font-semibold px-8 py-6 text-base sm:text-lg rounded-full hover:shadow-2xl hover:shadow-royalPurple/50 transition-all duration-300 group min-h-[48px]"
            >
              Talk to Our Team
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoordinationSection;
