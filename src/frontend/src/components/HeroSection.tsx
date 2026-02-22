import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

const HeroSection = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 md:pb-20 px-4 sm:px-6 overflow-hidden">
      {/* Glowing abstract shape behind image */}
      <div className="absolute top-1/4 right-[10%] w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-gradient-to-br from-royalPurple/20 to-softViolet/20 rounded-full blur-[100px] md:blur-[150px] animate-pulse-slow" />

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left side - Content */}
          <div className="space-y-6 md:space-y-8 fade-up text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-royalPurple/10 border border-royalPurple/30 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-royalPurple" />
              <span className="text-xs sm:text-sm text-royalPurple font-medium">Premium Event Management</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Luxury Events.
              <br />
              <span className="bg-gradient-to-r from-royalPurple via-softViolet to-softBlue bg-clip-text text-transparent">
                Flawless Execution.
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg md:text-xl text-lightGray leading-relaxed max-w-xl mx-auto lg:mx-0">
              Peacock Event Management Company delivers premium weddings, corporate events, and private celebrations designed to impress and inspire.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-4 pt-4">
              <Button
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto bg-gradient-to-r from-royalPurple to-softViolet text-white font-semibold px-8 py-6 text-base sm:text-lg rounded-full hover:shadow-2xl hover:shadow-royalPurple/50 transition-all duration-300 group animate-glow-pulse min-h-[48px]"
              >
                Plan Your Event
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                onClick={() => scrollToSection('services')}
                variant="outline"
                className="w-full sm:w-auto border-2 border-royalPurple/40 text-white font-semibold px-8 py-6 text-base sm:text-lg rounded-full hover:bg-royalPurple/10 hover:border-royalPurple transition-all duration-300 min-h-[48px]"
              >
                View Our Portfolio
              </Button>
            </div>
          </div>

          {/* Right side - Image with purple overlay */}
          <div className="relative fade-up order-first lg:order-last" style={{ animationDelay: '200ms' }}>
            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl shadow-royalPurple/20">
              <img
                src="/assets/generated/hero-event.dim_1200x800.png"
                alt="Luxury Event"
                className="w-full h-auto object-cover"
              />
              {/* Purple lighting overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-royalPurple/30 via-softViolet/20 to-transparent mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-deepBlack/60 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
