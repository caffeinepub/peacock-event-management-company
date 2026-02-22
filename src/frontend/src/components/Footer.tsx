import { SiFacebook, SiInstagram, SiX, SiLinkedin } from 'react-icons/si';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(window.location.hostname || 'peacock-events');

  return (
    <footer className="relative mt-16 md:mt-24 border-t border-royalPurple/20">
      {/* Top purple glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-royalPurple/60 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-12">
          {/* Brand Column */}
          <div className="space-y-4 text-center sm:text-left">
            <div className="flex items-center space-x-3 justify-center sm:justify-start">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-royalPurple to-softViolet flex items-center justify-center shadow-lg shadow-royalPurple/30">
                <span className="text-2xl font-bold text-white">P</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Peacock Events</h3>
                <p className="text-xs text-lightGray">Crafting Extraordinary Events</p>
              </div>
            </div>
            <p className="text-lightGray text-sm leading-relaxed">
              Delivering premium weddings, corporate events, and private celebrations with elegance and precision.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Services', 'Process', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollToSection(link.toLowerCase())}
                    className="text-lightGray hover:text-royalPurple transition-colors text-sm"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="text-center sm:text-left">
            <h4 className="text-white font-bold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm text-lightGray">
              <li>Concept & Design</li>
              <li>Premium Decor & Styling</li>
              <li>Complete Event Management</li>
              <li>Grand-Scale Production</li>
              <li>Real-Time Coordination</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center sm:text-left">
            <h4 className="text-white font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-sm text-lightGray justify-center sm:justify-start">
                <Phone className="w-4 h-4 text-royalPurple flex-shrink-0 mt-0.5" />
                <a href="tel:+917043015343" className="hover:text-royalPurple transition-colors">
                  +91 70430 15343
                </a>
              </li>
              <li className="flex items-start space-x-3 text-sm text-lightGray justify-center sm:justify-start">
                <Mail className="w-4 h-4 text-royalPurple flex-shrink-0 mt-0.5" />
                <a href="mailto:info@peacockevents.com" className="hover:text-royalPurple transition-colors">
                  info@peacockevents.com
                </a>
              </li>
              <li className="flex items-start space-x-3 text-sm text-lightGray justify-center sm:justify-start">
                <MapPin className="w-4 h-4 text-royalPurple flex-shrink-0 mt-0.5" />
                <span>Gujarat, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-4 md:space-x-6 mb-6 md:mb-8 pb-6 md:pb-8 border-b border-royalPurple/10">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-royalPurple/10 flex items-center justify-center text-royalPurple hover:bg-royalPurple hover:text-white transition-all duration-300"
          >
            <SiFacebook size={18} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-royalPurple/10 flex items-center justify-center text-royalPurple hover:bg-royalPurple hover:text-white transition-all duration-300"
          >
            <SiInstagram size={18} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-royalPurple/10 flex items-center justify-center text-royalPurple hover:bg-royalPurple hover:text-white transition-all duration-300"
          >
            <SiX size={18} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-royalPurple/10 flex items-center justify-center text-royalPurple hover:bg-royalPurple hover:text-white transition-all duration-300"
          >
            <SiLinkedin size={18} />
          </a>
        </div>

        {/* Copyright & Attribution */}
        <div className="text-center space-y-2">
          <p className="text-lightGray/60 text-xs sm:text-sm">
            © {currentYear} Peacock Event Management Company. All rights reserved.
          </p>
          <p className="text-lightGray/60 text-xs sm:text-sm flex items-center justify-center gap-2 flex-wrap">
            Built with <Heart className="w-4 h-4 text-royalPurple fill-royalPurple" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-royalPurple hover:text-softViolet transition-colors font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
