import React from 'react';
import Section from './Section';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <Section id="testimonials" dark className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
             <div className="absolute right-0 top-0 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
             <div className="absolute left-0 bottom-0 w-96 h-96 bg-brand-gold rounded-full mix-blend-overlay filter blur-3xl"></div>
        </div>

      <div className="text-center mb-16 relative z-10">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-white">Real Results from Real Traders</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Don't just take our word for it. Here is what our community members are saying about their journey to financial freedom.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 relative z-10">
        {TESTIMONIALS.map((testimonial) => (
          <div key={testimonial.id} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
            <Quote className="text-brand-gold w-10 h-10 mb-6 opacity-80" />
            <p className="text-gray-300 mb-8 italic leading-relaxed">"{testimonial.content}"</p>
            <div className="flex items-center gap-4">
              <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover border-2 border-brand-gold" />
              <div>
                <h4 className="font-bold text-white">{testimonial.name}</h4>
                <p className="text-xs text-brand-gold uppercase tracking-wider">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Testimonials;