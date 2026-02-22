import { useEffect, useRef, useState } from 'react';
import { Check, Crown, Star, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PricingSection = () => {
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

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const packages = [
    {
      name: 'Silver Package',
      icon: Star,
      features: [
        'Small private events',
        'Vendor coordination',
        'Basic decor setup',
        'Event day support',
      ],
    },
    {
      name: 'Gold Package',
      icon: Crown,
      featured: true,
      features: [
        'Medium-scale events',
        'Custom theme design',
        'Full vendor management',
        'On-site coordination',
        'Premium decor options',
      ],
    },
    {
      name: 'Platinum Package',
      icon: Sparkles,
      features: [
        'Luxury weddings & large events',
        'Complete planning & production',
        'Premium decor & stage setup',
        'Dedicated event manager',
        'VIP guest services',
      ],
    },
  ];

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 px-4 sm:px-6">
      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-64 h-64 md:w-96 md:h-96 bg-luxuryGold/5 rounded-full blur-[100px] md:blur-[120px]" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Section Title */}
        <div className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Flexible Packages for
            <br />
            <span className="bg-gradient-to-r from-luxuryGold to-royalBlue bg-clip-text text-transparent">
              Every Occasion
            </span>
          </h2>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`group relative p-6 md:p-8 rounded-2xl md:rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border transition-all duration-500 hover:-translate-y-2 ${
                pkg.featured
                  ? 'border-luxuryGold/50 shadow-2xl shadow-luxuryGold/20 lg:scale-105 animate-glow-pulse'
                  : 'border-white/10 hover:border-luxuryGold/30 hover:shadow-xl hover:shadow-luxuryGold/10'
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Featured badge */}
              {pkg.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 md:px-6 py-1 rounded-full bg-gradient-to-r from-luxuryGold to-royalBlue text-deepBlack text-xs md:text-sm font-bold shadow-lg shadow-luxuryGold/30">
                  Most Popular
                </div>
              )}

              {/* Icon */}
              <div className={`w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mb-5 md:mb-6 ${
                pkg.featured
                  ? 'bg-gradient-to-br from-luxuryGold to-royalBlue'
                  : 'bg-gradient-to-br from-luxuryGold/20 to-royalBlue/20'
              }`}>
                <pkg.icon className={`w-7 h-7 md:w-8 md:h-8 ${pkg.featured ? 'text-deepBlack' : 'text-luxuryGold'}`} />
              </div>

              {/* Package Name */}
              <h3 className="text-xl md:text-2xl font-bold text-white mb-5 md:mb-6">{pkg.name}</h3>

              {/* Features */}
              <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-luxuryGold flex-shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base text-lightGray">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                onClick={scrollToContact}
                className={`w-full rounded-full font-semibold transition-all duration-300 min-h-[48px] ${
                  pkg.featured
                    ? 'bg-gradient-to-r from-luxuryGold to-royalBlue text-deepBlack hover:shadow-lg hover:shadow-luxuryGold/50'
                    : 'bg-white/5 text-white border border-luxuryGold/30 hover:bg-luxuryGold/10 hover:border-luxuryGold'
                }`}
              >
                Request Custom Quote
              </Button>

              {/* Glow effect */}
              <div className={`absolute inset-0 rounded-2xl md:rounded-3xl bg-gradient-to-br transition-all duration-500 pointer-events-none ${
                pkg.featured
                  ? 'from-luxuryGold/5 to-royalBlue/5'
                  : 'from-luxuryGold/0 to-luxuryGold/0 group-hover:from-luxuryGold/5 group-hover:to-royalBlue/5'
              }`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
