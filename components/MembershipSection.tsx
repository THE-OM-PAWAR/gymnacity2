'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function MembershipSection() {
  const [isVisible, setIsVisible] = useState(false);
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
      features: ['Gym Access', 'Locker Room', 'Group Classes']
    },
    {
      number: '02',
      title: 'PREMIUM',
      features: ['All Basic', 'Personal Training', 'Nutrition Plan'],
      popular: true
    },
    {
      number: '03',
      title: 'ELITE',
      features: ['All Premium', 'Unlimited PT', 'VIP Access']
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
          {/* Header - Ultra Minimal */}
          <div className="mb-8 md:mb-12">
            <motion.div 
              className="flex items-center gap-3 mb-3"
              initial={{ opacity: 0, x: -20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="w-6 h-px bg-white/20"></div>
              <span className="text-caption text-white/40 text-xs">PLANS</span>
            </motion.div>
            
            <motion.h2 
              className="text-3xl md:text-5xl lg:text-6xl font-black uppercase leading-none tracking-tight"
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

          {/* Membership Grid - Ultra Compact */}
          <div className="grid md:grid-cols-3 gap-3 md:gap-4 max-w-5xl mx-auto">
            {memberships.map((membership, index) => (
              <motion.div
                key={membership.number}
                className="group relative bg-zinc-950 border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.4 + (index * 0.1) }}
                whileHover={{ y: -3 }}
              >
                {/* Popular Badge - Tiny */}
                {membership.popular && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-white text-black px-2 py-1 text-xs font-bold">
                      TOP
                    </div>
                  </div>
                )}

                <div className="p-4 md:p-5">
                  {/* Number - Background */}
                  <motion.div 
                    className="absolute top-2 right-2 text-4xl md:text-5xl font-black text-white/10 group-hover:text-white/15 transition-colors duration-300"
                    style={{
                      fontFamily: 'var(--font-grotesk), Impact, Arial Black, sans-serif',
                      lineHeight: 0.8,
                    }}
                  >
                    {membership.number}
                  </motion.div>

                  {/* Title */}
                  <div className="mb-4 relative z-10">
                    <h3 
                      className="text-lg md:text-xl font-black uppercase leading-none tracking-tight text-white"
                      style={{
                        fontFamily: 'var(--font-grotesk), Impact, Arial Black, sans-serif',
                        letterSpacing: '0.02em',
                      }}
                    >
                      {membership.title}
                    </h3>
                  </div>

                  {/* Features - Minimal List */}
                  <div className="mb-5">
                    <ul className="space-y-1.5">
                      {membership.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <div className="w-1 h-1 bg-white/30 rounded-full flex-shrink-0"></div>
                          <span className="text-xs text-white/60 font-light">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button - Minimal */}
                  <motion.button 
                    className="w-full py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 relative overflow-hidden bg-white/5 text-white hover:bg-white hover:text-black border border-white/10 hover:border-white"
                    style={{
                      fontFamily: 'var(--font-grotesk), Impact, Arial Black, sans-serif',
                      letterSpacing: '0.1em',
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative z-10">JOIN</span>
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

          {/* Bottom Info - Ultra Minimal */}
          <motion.div 
            className="mt-8 md:mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="flex items-center justify-center gap-6 text-white/20">
              <span className="text-caption text-xs">NO CONTRACTS</span>
              <div className="w-px h-3 bg-white/10"></div>
              <span className="text-caption text-xs">CANCEL ANYTIME</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}