import { useEffect, useRef, useState } from 'react';
import { Sparkles, Target, Users, Award } from 'lucide-react';

const TrustSection = () => {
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

  const cards = [
    {
      icon: Sparkles,
      title: 'Bespoke Event Planning',
      description: 'Tailored concepts designed around your vision.',
    },
    {
      icon: Target,
      title: 'Elegant Execution',
      description: 'Flawless coordination from start to finish.',
    },
    {
      icon: Users,
      title: 'Premium Vendor Network',
      description: 'Access to the best decorators, caterers & venues.',
    },
    {
      icon: Award,
      title: 'Memorable Experiences',
      description: 'Events that impress guests and create unforgettable memories.',
    },
  ];

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Section Title */}
        <div className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Why Clients Trust
            <br />
            <span className="bg-gradient-to-r from-luxuryGold to-royalBlue bg-clip-text text-transparent">
              Peacock Event Management
            </span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`group relative p-6 md:p-8 rounded-2xl md:rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 hover:border-luxuryGold/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-luxuryGold/20 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br from-luxuryGold/20 to-royalBlue/20 flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                <card.icon className="w-7 h-7 md:w-8 md:h-8 text-luxuryGold" />
              </div>

              {/* Content */}
              <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3">{card.title}</h3>
              <p className="text-sm md:text-base text-lightGray leading-relaxed">{card.description}</p>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl md:rounded-3xl bg-gradient-to-br from-luxuryGold/0 to-luxuryGold/0 group-hover:from-luxuryGold/5 group-hover:to-royalBlue/5 transition-all duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
