import { useEffect, useRef, useState } from 'react';

const PortfolioGallery = () => {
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

  const images = [
    {
      src: '/assets/generated/wedding-decor.dim_800x600.png',
      alt: 'Luxury Wedding Decor',
      title: 'Grand Wedding',
    },
    {
      src: '/assets/generated/stage-lighting.dim_800x600.png',
      alt: 'Stage Lighting Setup',
      title: 'Stage Production',
    },
    {
      src: '/assets/generated/corporate-event.dim_800x600.png',
      alt: 'Corporate Conference Event',
      title: 'Corporate Event',
    },
    {
      src: '/assets/generated/engagement-setup.dim_800x600.png',
      alt: 'Engagement Reception Setup',
      title: 'Engagement Ceremony',
    },
    {
      src: '/assets/generated/destination-mandap.dim_800x600.png',
      alt: 'Destination Wedding Mandap',
      title: 'Destination Wedding',
    },
    {
      src: '/assets/generated/luxury-party.dim_800x600.png',
      alt: 'Luxury Private Party',
      title: 'Private Celebration',
    },
  ];

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 px-4 sm:px-6">
      {/* Background accent */}
      <div className="absolute top-1/2 right-0 w-64 h-64 md:w-96 md:h-96 bg-luxuryGold/5 rounded-full blur-[100px] md:blur-[120px]" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Section Title */}
        <div className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Moments We've
            <br />
            <span className="bg-gradient-to-r from-luxuryGold to-royalBlue bg-clip-text text-transparent">
              Created
            </span>
          </h2>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 hover:border-luxuryGold/50 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-deepBlack via-deepBlack/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                
                {/* Glow overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxuryGold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-lg md:text-xl font-bold text-white">{image.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioGallery;
