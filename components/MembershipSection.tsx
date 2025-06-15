'use client';

import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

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
      title: 'Basic',
      description: 'Perfect for getting started',
      features: [
        'Access to gym equipment',
        'Locker room access',
        'Basic fitness consultation',
        'Group fitness classes'
      ]
    },
    {
      title: 'Premium',
      description: 'Most popular choice',
      features: [
        'All Basic features',
        'Personal training sessions',
        'Nutrition planning',
        'Priority booking',
        'Sauna access'
      ],
      popular: true
    },
    {
      title: 'Elite',
      description: 'Ultimate fitness experience',
      features: [
        'All Premium features',
        'Unlimited personal training',
        'Custom meal plans',
        'Recovery therapy',
        'VIP amenities'
      ]
    }
  ];

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-black" id="membership">
      <div className="container-custom">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Section header */}
          <div className="text-center mb-12">
            <div className="text-caption text-white/50 mb-3 flex items-center justify-center gap-2">
              <div className="w-1 h-1 bg-red-500 rounded-full"></div>
              Choose Your Plan
              <div className="w-1 h-1 bg-red-500 rounded-full"></div>
            </div>
            <h2 className="text-display text-3xl md:text-4xl lg:text-5xl text-white mb-4">
              MEMBERSHIP
            </h2>
            <p className="text-body text-base md:text-lg text-white/60 max-w-2xl mx-auto">
              Choose the membership that fits your lifestyle and fitness goals
            </p>
          </div>

          {/* Membership cards - all black, compact mobile design */}
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-4 md:gap-6">
              {memberships.map((membership, index) => (
                <div 
                  key={membership.title}
                  className={`relative group transition-all duration-700 bg-zinc-950 text-white border border-white/10 hover:border-red-500/20 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Popular badge */}
                  {membership.popular && (
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                      <div className="bg-red-500 text-white px-3 py-1 text-xs font-medium uppercase tracking-wider">
                        Most Popular
                      </div>
                    </div>
                  )}

                  <div className="p-4 md:p-6">
                    {/* Header - more compact */}
                    <div className="mb-4 md:mb-6">
                      <h3 className="text-heading text-lg md:text-xl mb-1 flex items-center gap-2">
                        <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                        {membership.title}
                      </h3>
                      <p className="text-body text-xs md:text-sm text-white/60">
                        {membership.description}
                      </p>
                    </div>

                    {/* Features - more compact */}
                    <div className="mb-6">
                      <ul className="space-y-2 md:space-y-3">
                        {membership.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <Check 
                              size={14} 
                              className="mt-0.5 flex-shrink-0 text-red-500/70" 
                            />
                            <span className="text-body text-xs md:text-sm text-white/80">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA Button - smaller on mobile */}
                    <button className="w-full py-3 md:py-4 text-xs md:text-sm font-medium uppercase tracking-wider transition-all duration-300 relative overflow-hidden group bg-red-500 text-white hover:bg-red-600">
                      <span className="relative z-10">Get Started</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}