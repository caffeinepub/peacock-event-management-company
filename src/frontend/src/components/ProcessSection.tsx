import { useEffect, useRef, useState } from 'react';
import { MessageSquare, Palette, CheckCircle } from 'lucide-react';

const ProcessSection = () => {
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

  const steps = [
    {
      number: '1',
      icon: MessageSquare,
      title: 'Share Your Vision',
      description: 'Tell us about your dream event and expectations.',
    },
    {
      number: '2',
      icon: Palette,
      title: 'We Design & Plan',
      description: 'Our team creates a customized plan for you.',
    },
    {
      number: '3',
      icon: CheckCircle,
      title: 'We Execute Perfectly',
      description: 'Sit back as we bring your vision to life.',
    },
  ];

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Section Title */}
        <div className={`text-center mb-12 md:mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Our Simple
            <br />
            <span className="bg-gradient-to-r from-royalPurple via-softViolet to-softBlue bg-clip-text text-transparent">
              3-Step Process
            </span>
          </h2>
        </div>

        {/* Process Steps - Horizontal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`group relative p-8 md:p-10 rounded-2xl md:rounded-[24px] bg-darkGlass backdrop-blur-xl border border-white/10 hover:border-royalPurple/50 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-royalPurple/30 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Step Number Badge */}
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-royalPurple to-softViolet flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-royalPurple/40">
                {step.number}
              </div>

              {/* Icon with purple glow */}
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl md:rounded-2xl bg-gradient-to-br from-royalPurple/20 to-softViolet/20 flex items-center justify-center mb-5 md:mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-royalPurple/20">
                <step.icon className="w-8 h-8 md:w-10 md:h-10 text-royalPurple" />
              </div>

              {/* Content */}
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4 text-center">{step.title}</h3>
              <p className="text-sm md:text-base text-lightGray leading-relaxed text-center">{step.description}</p>

              {/* Purple glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl md:rounded-[24px] bg-gradient-to-br from-royalPurple/0 to-royalPurple/0 group-hover:from-royalPurple/10 group-hover:to-softViolet/10 transition-all duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
