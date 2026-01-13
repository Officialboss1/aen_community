import React from 'react';
import Section from './Section';
import Button from './Button';
import { Check, Star } from 'lucide-react';
import { PRICING } from '../constants';

const Pricing: React.FC = () => {
  return (
    <Section id="pricing" className="bg-gradient-to-b from-gray-50 to-white">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Invest In Your Future</h2>
        <p className="text-gray-600">
          Choose the path that fits your goals. Whether you want to dip your toes in or dive deep with personal mentorship, we have a plan for you.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
        {PRICING.map((tier) => (
          <div 
            key={tier.id} 
            className={`relative p-8 rounded-2xl transition-all duration-300 ${
              tier.isPopular 
                ? 'bg-white shadow-2xl border-2 border-brand-gold scale-105 z-10' 
                : 'bg-white shadow-lg border border-gray-100'
            }`}
          >
            {tier.isPopular && (
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brand-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg flex items-center gap-1">
                <Star size={12} fill="currentColor" /> Most Popular
              </div>
            )}

            <div className="text-center mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{tier.name}</h3>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-serif font-bold text-brand-dark">{tier.price}</span>
                <span className="text-gray-500 text-sm">/one-time</span>
              </div>
            </div>

            <ul className="space-y-4 mb-8">
              {tier.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-gray-600">
                  <div className="min-w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                    <Check size={12} className="text-green-600" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>

            <Button 
              variant={tier.isPopular ? 'primary' : 'outline'} 
              fullWidth
            >
              {tier.ctaText}
            </Button>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
            <ShieldCheckIcon /> 30-Day Money-Back Guarantee. No questions asked.
        </p>
      </div>
    </Section>
  );
};

const ShieldCheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-gold" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
)

export default Pricing;