import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const FinalCTASection = () => {
  const handleBooking = () => {
    const message = encodeURIComponent('Hello Peacock Event Management Company, I would like to discuss my event requirements.');
    window.open(`https://wa.me/917043015343?text=${message}`, '_blank');
  };

  return (
    <section className="relative py-16 md:py-24 px-4 sm:px-6">
      <div className="container mx-auto max-w-5xl">
        {/* CTA Card with strong purple glow */}
        <div className="relative p-10 sm:p-12 md:p-16 lg:p-20 rounded-2xl md:rounded-[2rem] bg-gradient-to-br from-darkGlass to-deepBlack backdrop-blur-xl border border-royalPurple/40 shadow-2xl shadow-royalPurple/30 overflow-hidden">
          {/* Large purple gradient glow background */}
          <div className="absolute top-0 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-royalPurple/30 rounded-full blur-[100px] md:blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-softViolet/30 rounded-full blur-[100px] md:blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-gradient-to-br from-royalPurple/20 to-softViolet/20 rounded-full blur-[120px] md:blur-[150px]" />

          {/* Content */}
          <div className="relative z-10 text-center space-y-6 md:space-y-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Ready to Create a
              <br />
              <span className="bg-gradient-to-r from-royalPurple via-softViolet to-softBlue bg-clip-text text-transparent">
                Spectacular Event?
              </span>
            </h2>

            <p className="text-base sm:text-lg md:text-xl text-lightGray max-w-2xl mx-auto">
              Let's bring your vision to life. Contact us today for a personalized consultation.
            </p>

            <Button
              onClick={handleBooking}
              className="w-full sm:w-auto bg-gradient-to-r from-royalPurple to-softViolet text-white font-bold px-10 md:px-12 py-6 md:py-7 text-base md:text-lg rounded-full hover:shadow-2xl hover:shadow-royalPurple/60 transition-all duration-300 group animate-glow-pulse min-h-[48px]"
            >
              Book Your Event Today
              <ArrowRight className="ml-2 w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Bottom glow */}
          <div className="absolute bottom-0 left-0 right-0 h-32 md:h-40 bg-gradient-to-t from-royalPurple/20 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
