import { useEffect, useRef, useState } from 'react';
import { Quote } from 'lucide-react';

const TestimonialsSection = () => {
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

  const testimonials = [
    {
      name: 'Priya & Rahul Mehta',
      event: 'Luxury Wedding',
      text: 'Peacock Events transformed our wedding into a fairytale. Every detail was perfect, from the stunning mandap to the flawless coordination.',
    },
    {
      name: 'Amit Patel',
      event: 'Corporate Conference',
      text: 'Professional, punctual, and absolutely brilliant. They managed our 500+ attendee conference with such elegance and precision.',
      featured: true,
    },
    {
      name: 'Neha Shah',
      event: 'Engagement Ceremony',
      text: 'The team understood our vision perfectly and brought it to life beyond our expectations. The decor was breathtaking!',
    },
  ];

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 px-4 sm:px-6">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[400px] h-[400px] md:w-[800px] md:h-[800px] bg-royalPurple/5 rounded-full blur-[120px] md:blur-[180px]" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Section Title */}
        <div className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            What Clients Are
            <br />
            <span className="bg-gradient-to-r from-royalPurple via-softViolet to-softBlue bg-clip-text text-transparent">
              Saying
            </span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group relative p-8 md:p-10 rounded-2xl md:rounded-[24px] bg-darkGlass backdrop-blur-xl border transition-all duration-500 hover:-translate-y-3 ${
                testimonial.featured
                  ? 'border-royalPurple/60 shadow-2xl shadow-royalPurple/40 lg:scale-105'
                  : 'border-white/10 hover:border-royalPurple/40 hover:shadow-xl hover:shadow-royalPurple/20'
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Quote Icon */}
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-royalPurple/20 to-softViolet/20 flex items-center justify-center mb-5 md:mb-6 shadow-lg shadow-royalPurple/20">
                <Quote className="w-6 h-6 md:w-7 md:h-7 text-royalPurple" />
              </div>

              {/* Testimonial Text */}
              <p className="text-lightGray leading-relaxed mb-5 md:mb-6 italic text-base md:text-lg">"{testimonial.text}"</p>

              {/* Client Info */}
              <div className="border-t border-white/10 pt-4">
                <h4 className="text-white font-bold text-base md:text-lg">{testimonial.name}</h4>
                <p className="text-royalPurple text-sm font-medium">{testimonial.event}</p>
              </div>

              {/* Purple glow effect - stronger on featured */}
              <div className={`absolute inset-0 rounded-2xl md:rounded-[24px] bg-gradient-to-br transition-all duration-500 pointer-events-none ${
                testimonial.featured
                  ? 'from-royalPurple/10 to-softViolet/10'
                  : 'from-royalPurple/0 to-royalPurple/0 group-hover:from-royalPurple/10 group-hover:to-softViolet/10'
              }`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
