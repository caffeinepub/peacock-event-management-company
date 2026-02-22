import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  const handleClick = () => {
    const message = encodeURIComponent('Hello Peacock Event Management Company, I would like to discuss my event requirements.');
    window.open(`https://wa.me/917043015343?text=${message}`, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-royalPurple to-softViolet flex items-center justify-center shadow-2xl shadow-royalPurple/40 hover:shadow-royalPurple/60 hover:scale-110 transition-all duration-300 group animate-float"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 md:w-8 md:h-8 text-white group-hover:scale-110 transition-transform" />
      
      {/* Purple pulse ring */}
      <span className="absolute inset-0 rounded-full bg-royalPurple/40 animate-ping" />
    </button>
  );
};

export default WhatsAppButton;
