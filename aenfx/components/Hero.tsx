import React from 'react';
import Button from './Button';
import { ChevronDown, PlayCircle } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gray-50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-rose/30 skew-x-12 transform origin-top-right z-0"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gold/10 rounded-full filter blur-3xl z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Text */}
        <div className="space-y-8 text-center lg:text-left">
          <span className="inline-block px-4 py-1 bg-brand-gold/20 text-brand-dark text-xs font-bold tracking-widest uppercase rounded-full">
            The #1 Forex Community for Modern Traders
          </span>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Create Financial <span className="gradient-text italic">Freedom</span> On Your Own Terms
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Learn the skill of Forex trading to build wealth, reclaim your time, and design a life you love. Join thousands of traders transforming their financial future.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button onClick={scrollToPricing} className="flex items-center justify-center gap-2">
              Start Your Journey
            </Button>
            <Button variant="outline" className="flex items-center justify-center gap-2">
              <PlayCircle size={20} />
              Watch Free Training
            </Button>
          </div>
          
          <div className="pt-4 flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-500 font-medium">
            <div className="flex -space-x-2">
               {[1,2,3,4].map(i => (
                 <img key={i} src={`https://picsum.photos/40/40?random=${i}`} alt="User" className="w-8 h-8 rounded-full border-2 border-white" />
               ))}
            </div>
            <p>Join 5,000+ Students</p>
          </div>
        </div>

        {/* Right Column: Visual */}
        <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="https://picsum.photos/800/1000?random=hero" 
                  alt="aenfx Trading" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <p className="font-serif text-2xl">aenfx</p>
                    <p className="text-sm opacity-80">Professional Forex Education</p>
                  </div>
                </div>
            </div>
            
            {/* Floating Card Element */}
            <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-xl shadow-xl hidden md:block animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-bold">$$$</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Weekly Profit</p>
                  <p className="text-xl font-bold text-gray-900">+$2,450.00</p>
                </div>
              </div>
            </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth'})}>
        <ChevronDown className="w-8 h-8 text-gray-400" />
      </div>
    </div>
  );
};

export default Hero;