import React from 'react';
import { BookOpen, TrendingUp, Users, Award, MonitorPlay, ShieldCheck } from 'lucide-react';
import { Testimonial, Feature, PricingTier, FaqItem } from './types';

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Part-time Trader",
    content: "The aenfx course completely changed my perspective on financial independence. I can now trade while managing my daily schedule!",
    image: "https://picsum.photos/100/100?random=1"
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    role: "Corporate Professional",
    content: "I was skeptical at first, but the community support and clear step-by-step guidance made learning Forex accessible for someone with a busy 9-5.",
    image: "https://picsum.photos/100/100?random=2"
  },
  {
    id: 3,
    name: "Jessica Lee",
    role: "Entrepreneur",
    content: "The best investment I've made for myself. It's not just about money; it's about the mindset shift.",
    image: "https://picsum.photos/100/100?random=3"
  }
];

export const FEATURES: Feature[] = [
  {
    id: 1,
    title: "Comprehensive Education",
    description: "From beginner basics to advanced technical analysis, we cover every aspect of the market.",
    icon: <BookOpen className="w-8 h-8 text-brand-gold" />
  },
  {
    id: 2,
    title: "Live Trading Sessions",
    description: "Watch us trade live and learn to spot high-probability setups in real-time.",
    icon: <MonitorPlay className="w-8 h-8 text-brand-gold" />
  },
  {
    id: 3,
    title: "Supportive Community",
    description: "Join thousands of traders empowering each other on their journey to financial freedom.",
    icon: <Users className="w-8 h-8 text-brand-gold" />
  },
  {
    id: 4,
    title: "Proven Strategies",
    description: "Learn the exact strategies we use to generate consistent profits in the Forex market.",
    icon: <TrendingUp className="w-8 h-8 text-brand-gold" />
  },
  {
    id: 5,
    title: "Mindset Mastery",
    description: "Trading is 80% psychology. We help you build the discipline of a professional trader.",
    icon: <Award className="w-8 h-8 text-brand-gold" />
  },
  {
    id: 6,
    title: "Risk Management",
    description: "Protect your capital with professional risk management protocols essential for longevity.",
    icon: <ShieldCheck className="w-8 h-8 text-brand-gold" />
  }
];

export const PRICING: PricingTier[] = [
  {
    id: 1,
    name: "Starter Course",
    price: "$297",
    features: [
      "Access to Module 1-3",
      "Basic Trading Terminology",
      "MT4 Setup Guide",
      "Community Access (1 Month)",
      "Email Support"
    ],
    ctaText: "Get Started"
  },
  {
    id: 2,
    name: "Full Mentorship",
    price: "$997",
    isPopular: true,
    features: [
      "Lifetime Access to All Modules",
      "Weekly Live Trading Calls",
      "Private Discord Community",
      "Advanced Strategies PDF",
      "1-on-1 Onboarding Call",
      "Priority Support"
    ],
    ctaText: "Join Mentorship"
  },
  {
    id: 3,
    name: "VIP Inner Circle",
    price: "$2,497",
    features: [
      "Everything in Mentorship",
      "Direct WhatsApp Access",
      "Monthly 1-on-1 Coaching",
      "In-Person Event Ticket",
      "Personalized Trading Plan",
      "VIP Signal Group"
    ],
    ctaText: "Apply Now"
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "Do I need previous financial experience?",
    answer: "Absolutely not! Our program is designed to take you from a complete beginner to a confident trader. We explain everything in simple, easy-to-understand terms."
  },
  {
    question: "How much time does this require?",
    answer: "The course is self-paced. Most students spend 3-5 hours per week studying and practicing. Once you learn the skill, trading can take as little as 1 hour a day."
  },
  {
    question: "Who is this course for?",
    answer: "This course is for anyone looking to take control of their financial future. Whether you are a student, working professional, or retiree, our strategies are universal."
  },
  {
    question: "What capital do I need to start trading?",
    answer: "You can start practicing with a demo account for free. When you're ready to go live, some brokers allow you to start with as little as $100, though we recommend $500+ for better risk management."
  }
];