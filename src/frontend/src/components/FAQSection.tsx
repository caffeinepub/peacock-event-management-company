import { useEffect, useRef, useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQSection = () => {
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

  const faqs = [
    {
      question: 'How early should I book?',
      answer: 'We recommend booking at least 6-12 months in advance for weddings and large events, and 3-6 months for smaller celebrations. However, we can accommodate shorter timelines based on availability.',
    },
    {
      question: 'Do you manage destination weddings?',
      answer: 'Yes! We specialize in destination weddings across Gujarat and beyond. Our team handles all logistics, vendor coordination, and on-site management to ensure a seamless experience.',
    },
    {
      question: 'Can you customize themes?',
      answer: 'Absolutely! Every event we plan is fully customized to reflect your unique vision and style. We work closely with you to design themes that perfectly match your preferences and personality.',
    },
    {
      question: 'Is vendor management included?',
      answer: 'Yes, vendor management is included in all our packages. We have an extensive network of premium vendors and handle all coordination, contracts, and quality control on your behalf.',
    },
  ];

  return (
    <section ref={sectionRef} className="relative py-24 px-6">
      <div className="container mx-auto max-w-4xl">
        {/* Section Title */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Questions?
            <br />
            <span className="bg-gradient-to-r from-luxuryGold to-royalBlue bg-clip-text text-transparent">
              We're Here to Help.
            </span>
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-white/10 rounded-2xl px-6 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl data-[state=open]:border-luxuryGold/50 data-[state=open]:shadow-lg data-[state=open]:shadow-luxuryGold/20 transition-all duration-300"
              >
                <AccordionTrigger className="text-left text-white hover:text-luxuryGold transition-colors py-6 text-lg font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-lightGray leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
