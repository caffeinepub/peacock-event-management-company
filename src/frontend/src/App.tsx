import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustLogosSection from './components/TrustLogosSection';
import ServicesSection from './components/ServicesSection';
import GrandScaleSection from './components/GrandScaleSection';
import CoordinationSection from './components/CoordinationSection';
import ProcessSection from './components/ProcessSection';
import TestimonialsSection from './components/TestimonialsSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="relative min-h-screen bg-deepBlack overflow-x-hidden">
      {/* Background gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-deepBlack via-deepBlack to-deepBlack pointer-events-none" />
      
      {/* Dramatic purple lighting effects */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-royalPurple/10 rounded-full blur-[200px] pointer-events-none" />
      <div className="fixed top-1/3 right-0 w-[800px] h-[800px] bg-softViolet/8 rounded-full blur-[180px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[800px] h-[800px] bg-softBlue/8 rounded-full blur-[180px] pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        
        <main>
          <section id="home">
            <HeroSection />
          </section>
          
          <TrustLogosSection />
          
          <section id="services">
            <ServicesSection />
          </section>
          
          <GrandScaleSection />
          
          <CoordinationSection />
          
          <section id="process">
            <ProcessSection />
          </section>
          
          <section id="testimonials">
            <TestimonialsSection />
          </section>
          
          <section id="contact">
            <FinalCTASection />
          </section>
        </main>
        
        <Footer />
        <WhatsAppButton />
      </div>
    </div>
  );
}

export default App;
