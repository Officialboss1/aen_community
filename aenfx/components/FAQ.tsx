import React, { useState } from 'react';
import Section from './Section';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../constants';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section id="faq" className="bg-white">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Frequently Asked Questions</h2>
            <p className="text-gray-600 mb-8">
                Got questions? We've got answers. If you don't see your question here, feel free to reach out to our support team.
            </p>
            <div className="hidden md:block">
                 <img src="https://picsum.photos/400/300?random=faq" alt="Support Team" className="rounded-xl shadow-lg" />
            </div>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div 
              key={index} 
              className={`border rounded-lg transition-all duration-300 ${openIndex === index ? 'border-brand-gold bg-brand-light' : 'border-gray-200'}`}
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                onClick={() => toggleFaq(index)}
              >
                <span className={`font-semibold ${openIndex === index ? 'text-brand-dark' : 'text-gray-700'}`}>
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <Minus className="text-brand-gold flex-shrink-0" size={20} />
                ) : (
                  <Plus className="text-gray-400 flex-shrink-0" size={20} />
                )}
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-5 pt-0 text-gray-600 leading-relaxed text-sm">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default FAQ;