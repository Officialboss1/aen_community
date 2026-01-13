import React from 'react';
import Section from './Section';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <Section id="features" className="bg-gray-50">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Why This Program is Different</h2>
        <p className="text-gray-600">
          Most trading courses are dry, technical, and lonely. We've built an ecosystem designed for your holistic success, combining strategy with support.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {FEATURES.map((feature) => (
          <div 
            key={feature.id} 
            className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group"
          >
            <div className="w-16 h-16 bg-brand-light rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-gold/10 transition-colors">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 text-brand-dark">{feature.title}</h3>
            <p className="text-gray-600 leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Features;