'use client';

import { useEffect, useRef, useState } from 'react';

export default function TempleSection() {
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

  const stats = [
    { number: '500+', label: 'Members' },
    { number: '50+', label: 'Classes Weekly' },
    { number: '24/7', label: 'Access' },
    { number: '10+', label: 'Years Experience' }
  ];

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Gym interior"
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-black/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom">
        {/* Minimal divider */}
        <div className="flex justify-center mb-16">
          <div className="divider"></div>
        </div>

        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="max-w-6xl mx-auto text-center">
            {/* Main heading */}
            <h2 className="text-display text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-none">
              YOUR BODY IS
              <br />
              YOUR <span className="text-white/40">TEMPLE</span>
            </h2>
            
            {/* Description */}
            <div className="max-w-3xl mx-auto mb-16">
              <p className="text-body text-lg md:text-xl text-white/70 leading-relaxed">
                Our team of certified trainers is committed to helping you unlock your full potential. 
                Through customized workout plans and constant support, we'll work with you to create 
                a transformative experience that delivers real results.
              </p>
            </div>

            {/* CTA and Stats */}
            <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
              <button className="btn-primary">
                Transform Today
              </button>
              
              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                {stats.map((stat, index) => (
                  <div 
                    key={stat.label}
                    className={`text-center transition-all duration-700 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${600 + index * 100}ms` }}
                  >
                    <div className="text-display text-2xl md:text-3xl text-white mb-1">
                      {stat.number}
                    </div>
                    <div className="text-caption text-white/50">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}