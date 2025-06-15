'use client';

import { useEffect, useRef, useState } from 'react';

export default function MissionSection() {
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

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-black" id="about">
      <div className="container-custom">
        {/* Minimal divider */}
        <div className="flex justify-center mb-16">
          <div className="divider"></div>
        </div>

        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="max-w-6xl mx-auto">
            {/* Main heading */}
            <div className="text-center mb-20">
              <h2 className="text-display text-4xl md:text-6xl lg:text-7xl text-white mb-8">
                FITNESS SHOULD BE
                <br />
                <span className="text-white/40">ACCESSIBLE TO EVERYONE</span>
              </h2>
            </div>
            
            {/* Content grid */}
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
              <div className="space-y-8">
                <div className="text-caption text-white/50 mb-4">
                  Our Philosophy
                </div>
                <p className="text-body text-lg md:text-xl text-white/80 leading-relaxed">
                  Whether you're a seasoned athlete or just getting started, we have a variety of equipment and classes to suit your needs. Our experienced trainers are here to guide you every step of the way.
                </p>
              </div>
              
              <div className="space-y-8">
                <div className="text-caption text-white/50 mb-4">
                  Our Commitment
                </div>
                <p className="text-body text-lg md:text-xl text-white/80 leading-relaxed">
                  From state-of-the-art cardio machines to free weights and functional training areas, we've created a space where everyone can find their perfect workout environment.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-16">
              <button className="btn-primary">
                Start Your Journey
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}