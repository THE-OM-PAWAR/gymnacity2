'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function MembershipSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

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

  const memberships = [
    {
      number: '01',
      title: 'BASIC',
      subtitle: 'STARTER',
      description: 'Perfect for getting started on your fitness journey',
      features: [
        'Access to gym equipment',
        'Locker room facilities',
        'Basic fitness consultation',
        'Group fitness classes'
      ]
    },
    {
      number: '02',
      title: 'PREMIUM',
      subtitle: 'POPULAR',
      description: 'Most comprehensive package for serious fitness enthusiasts',
      features: [
        'All Basic features included',
        'Personal training sessions',
        'Nutrition planning support',
        'Priority class booking',
        'Sauna & recovery access'
      ],
      popular: true
    },
    {
      number: '03',
      title: 'ELITE',
      subtitle: 'ULTIMATE',
      description: 'Ultimate fitness experience with exclusive benefits',
      features: [
        'All Premium features included',
        'Unlimited personal training',
        'Custom meal planning',
        'Recovery therapy sessions',
        'VIP amenities access'
      ]
    }
  ];

  return (
    <section ref={sectionRef} className="py-12 md:py-16 bg-black" id="membership">
      <div className="container-custom">
        <motion.div 
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Header - Creative Typography */}
          <div className="mb-12 md:mb-16">
            <motion.div 
              className="flex items-center gap-3 mb-4"
              initial={{ opacity: 0, x: -20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="w-8 h-px bg-white/20"></div>
              <p className="text-caption text-white/40 text-xs">CHOOSE YOUR PLAN</p>
            </motion.div>
            
            <motion.h2 
              className="text-4xl md:text-6xl lg:text-7xl font-black uppercase leading-none tracking-tight"
              style={{
                fontFamily: 'var(--font-grotesk), Impact, Arial Black, sans-serif',
                letterSpacing: '-0.02em',
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="block text-white">MEMBER</span>
              <span className="block text-white/20">SHIP</span>
            </motion.h2>
          </div>

          {/* Membership Grid - Minimal Cards */}
          <div className="grid md:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
            {memberships.map((membership, index) => (
              <motion.div
                key={membership.number}
                className="group relative bg-zinc-950 border border-white/20 hover:border-white/20 transition-all duration-500 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.4 + (index * 0.1) }}
                whileHover={{ y: -5 }}
              >
                {/* Popular Badge - Minimal */}
                {membership.popular && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-white text-black px-3 py-1 text-xs font-bold uppercase tracking-wider">
                      POPULAR
                    </div>
                  </div>
                )}

                <div className="p-6 md:p-8">
                  {/* Number - Large Background */}
                  <motion.div 
                    className="absolute top-4 right-4 text-6xl md:text-7xl font-black text-white/20 group-hover:text-white/20 transition-colors duration-100"
                    style={{
                      fontFamily: 'var(--font-grotesk), Impact, Arial Black, sans-serif',
                      lineHeight: 0.8,
                    }}
                  >
                    {membership.number}
                  </motion.div>

                  {/* Header */}
                  <div className="mb-6 relative z-10">
                    <h3 
                      className="text-2xl md:text-3xl font-black uppercase leading-none tracking-tight text-white mb-1"
                      style={{
                        fontFamily: 'var(--font-grotesk), Impact, Arial Black, sans-serif',
                        letterSpacing: '0.02em',
                      }}
                    >
                      {membership.title}
                    </h3>
                    <div className="text-sm font-medium text-white/40 uppercase tracking-wider mb-3">
                      {membership.subtitle}
                    </div>
                    <p className="text-sm text-white/60 font-light leading-relaxed">
                      {membership.description}
                    </p>
                  </div>

                  {/* Features - Compact List */}
                  <div className="mb-8">
                    <ul className="space-y-2">
                      {membership.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="w-4 h-4 mt-0.5 flex-shrink-0 border border-white/20 rounded-full flex items-center justify-center">
                            <Check size={10} className="text-white/60" />
                          </div>
                          <span className="text-xs md:text-sm text-white/70 font-light leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button - Minimal */}
                  <motion.button 
                    className="w-full py-3 text-sm font-bold uppercase tracking-wider transition-all duration-300 relative overflow-hidden group bg-white/5 text-white hover:bg-white hover:text-black border border-white/10 hover:border-white"
                    style={{
                      fontFamily: 'var(--font-grotesk), Impact, Arial Black, sans-serif',
                      letterSpacing: '0.1em',
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative z-10">GET STARTED</span>
                    <motion.div
                      className="absolute inset-0 bg-white"
                      initial={{ y: '100%' }}
                      whileHover={{ y: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Section - Minimal */}
          <motion.div 
            className="mt-12 md:mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="flex items-center justify-center gap-8 text-white/30">
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-white/20 rounded-full"></div>
                <span className="text-caption text-xs">NO CONTRACTS</span>
              </div>
              <div className="w-px h-4 bg-white/10"></div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-white/20 rounded-full"></div>
                <span className="text-caption text-xs">CANCEL ANYTIME</span>
              </div>
              <div className="w-px h-4 bg-white/10"></div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-white/20 rounded-full"></div>
                <span className="text-caption text-xs">24/7 SUPPORT</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}