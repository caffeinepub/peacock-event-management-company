import { useEffect, useRef, useState } from 'react';

const TrustLogosSection = () => {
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

  const partners = [
    { name: 'Venue Partners', logo: '/assets/generated/logo-venue.dim_120x60.png' },
    { name: 'Decor Specialists', logo: '/assets/generated/logo-decor.dim_120x60.png' },
    { name: 'Production Teams', logo: '/assets/generated/logo-production.dim_120x60.png' },
    { name: 'Catering Partners', logo: '/assets/generated/logo-catering.dim_120x60.png' },
  ];

  return (
    <section ref={sectionRef} className="relative py-12 md:py-16 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-center text-lightGray/60 text-xs sm:text-sm uppercase tracking-wider mb-6 md:mb-8">
            Trusted by Premium Partners
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 items-center justify-items-center">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="transition-all duration-500 hover:scale-110"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-10 md:h-12 w-auto object-contain grayscale opacity-40 hover:opacity-60 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustLogosSection;
