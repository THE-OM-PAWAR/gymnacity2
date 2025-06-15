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
      price: '$29',
      period: '/month',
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
      price: '$59',
      period: '/month',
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
      price: '$99',
      period: '/month',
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
    <section ref={sectionRef} className="py-24 md:py-32 bg-black" id="membership">
      <div className="container-custom">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Section header with red accent */}
          <div className="text-center mb-20">
            <div className="text-caption text-white/50 mb-4 flex items-center justify-center gap-2">
              <div className="w-1 h-1 bg-red-500 rounded-full"></div>
              Choose Your Plan
              <div className="w-1 h-1 bg-red-500 rounded-full"></div>
            </div>
            <h2 className="text-display text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              MEMBERSHIP
            </h2>
            <p className="text-body text-lg text-white/60 max-w-2xl mx-auto">
              Choose the membership that fits your lifestyle and fitness goals
            </p>
          </div>

          {/* Membership cards */}
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {memberships.map((membership, index) => (
                <div 
                  key={membership.title}
                  className={`relative group transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  } ${
                    membership.popular 
                      ? 'bg-white text-black' 
                      : 'bg-zinc-950 text-white border border-white/10 hover:border-red-500/20'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Popular badge with red accent */}
                  {membership.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <div className="bg-red-500 text-white px-4 py-1 text-caption">
                        Most Popular
                      </div>
                    </div>
                  )}

                  <div className="p-8 lg:p-10">
                    {/* Header */}
                    <div className="mb-8">
                      <h3 className="text-heading text-2xl mb-2 flex items-center gap-2">
                        {!membership.popular && <div className="w-1 h-1 bg-red-500 rounded-full"></div>}
                        {membership.title}
                      </h3>
                      <p className={`text-body text-sm ${
                        membership.popular ? 'text-black/60' : 'text-white/60'
                      }`}>
                        {membership.description}
                      </p>
                    </div>

                    {/* Price */}
                    <div className="mb-8">
                      <div className="flex items-baseline gap-1">
                        <span className="text-display text-4xl lg:text-5xl">
                          {membership.price}
                        </span>
                        <span className={`text-body text-sm ${
                          membership.popular ? 'text-black/60' : 'text-white/60'
                        }`}>
                          {membership.period}
                        </span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-10">
                      <ul className="space-y-4">
                        {membership.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <Check 
                              size={16} 
                              className={`mt-1 flex-shrink-0 ${
                                membership.popular ? 'text-red-500' : 'text-red-500/70'
                              }`} 
                            />
                            <span className={`text-body text-sm ${
                              membership.popular ? 'text-black/80' : 'text-white/80'
                            }`}>
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA Button */}
                    <button className={`w-full py-4 text-caption transition-all duration-300 relative overflow-hidden group ${
                      membership.popular
                        ? 'bg-black text-white hover:bg-gray-800'
                        : 'bg-red-500 text-white hover:bg-red-600'
                    }`}>
                      <span className="relative z-10">Get Started</span>
                      {membership.popular && (
                        <div className="absolute top-0 right-0 w-1 h-full bg-red-500 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                      )}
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