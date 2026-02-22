import { useEffect, useRef, useState } from 'react';
import { Palette, Sparkles, Mic } from 'lucide-react';

const ServicesSection = () => {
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

  const services = [
    {
      icon: Palette,
      title: 'Concept & Design',
      description: 'We transform your vision into a stunning event concept.',
    },
    {
      icon: Sparkles,
      title: 'Premium Decor & Styling',
      description: 'Luxury decor tailored to your theme and style.',
    },
    {
      icon: Mic,
      title: 'Complete Event Management',
      description: 'From planning to execution, we handle everything seamlessly.',
    },
  ];

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 px-4 sm:px-6">
      {/* Background accent */}
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-softViolet/5 rounded-full blur-[100px] md:blur-[150px]" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Section Title */}
        <div className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Unleash Your
            <br />
            <span className="bg-gradient-to-r from-royalPurple via-softViolet to-softBlue bg-clip-text text-transparent">
              Perfect Event
            </span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative p-8 md:p-10 rounded-2xl md:rounded-[24px] bg-darkGlass backdrop-blur-xl border border-white/10 hover:border-royalPurple/50 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-royalPurple/30 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Icon with purple glow */}
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl md:rounded-2xl bg-gradient-to-br from-royalPurple/20 to-softViolet/20 flex items-center justify-center mb-5 md:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-royalPurple/20">
                <service.icon className="w-8 h-8 md:w-10 md:h-10 text-royalPurple" />
              </div>

              {/* Content */}
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4">{service.title}</h3>
              <p className="text-sm md:text-base text-lightGray leading-relaxed">{service.description}</p>

              {/* Purple glow border effect on hover */}
              <div className="absolute inset-0 rounded-2xl md:rounded-[24px] bg-gradient-to-br from-royalPurple/0 to-royalPurple/0 group-hover:from-royalPurple/10 group-hover:to-softViolet/10 transition-all duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
