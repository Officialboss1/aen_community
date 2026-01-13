import React from 'react';
import Section from './Section';
import Button from './Button';

const About: React.FC = () => {
  return (
    <Section id="about" className="bg-white">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-brand-gold rounded-lg z-0"></div>
            <img 
              src="https://picsum.photos/600/700?random=about" 
              alt="About aenfx" 
              className="relative z-10 rounded-lg shadow-lg w-full h-auto object-cover" 
            />
          </div>
        </div>
        
        <div className="order-1 md:order-2 space-y-6">
          <h3 className="text-brand-gold font-bold tracking-widest uppercase text-sm">Meet Your Mentors</h3>
          <h2 className="text-4xl font-serif font-bold text-brand-dark">From Overwhelmed to <span className="text-brand-gold">Empowered</span></h2>
          
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Welcome to <strong>aenfx</strong>. Just a few years ago, many of our top traders were exactly where you might be right now: working hard but feeling stuck, trading time for money, and wondering if there was a better way to build a future.
            </p>
            <p>
              We discovered Forex trading and it changed everything. But it wasn't easy. The industry was dominated by complex jargon and gatekeepers. We felt the need for clarity.
            </p>
            <p>
              That's why we created <strong>aenfx</strong>. Our mission is to simplify trading, strip away the intimidation, and provide a supportive space for everyone to master the skill of creating wealth.
            </p>
            <p>
              We've helped thousands of students leave their 9-5s, pay off debt, and gain true financial sovereignty. Now, we want to help you.
            </p>
          </div>
          
          <div className="pt-4">
             <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Signature_sample.svg" alt="Signature" className="h-12 opacity-50 mb-6" />
             <Button variant="secondary">Read Our Story</Button>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;