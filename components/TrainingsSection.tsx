'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, User, Users, Zap } from 'lucide-react';

export default function TrainingsSection() {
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

  const trainings = [
    {
      title: 'Personal Training',
      description: 'One-on-one sessions tailored to your goals',
      icon: User
    },
    {
      title: 'Group Fitness',
      description: 'High-energy group workouts',
      icon: Users
    },
    {
      title: 'Functional Training',
      description: 'Real-world movement patterns',
      icon: Zap
    }
  ];

  return (
    <section ref={sectionRef} className="py-16 bg-zinc-950" id="trainings">
      <div className="container-custom">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Section header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-1 h-1 bg-red-500 rounded-full"></div>
              <span className="text-caption text-white/50">WHAT WE OFFER</span>
              <div className="w-1 h-1 bg-red-500 rounded-full"></div>
            </div>
            <h2 className="text-display text-3xl md:text-4xl lg:text-5xl text-white mb-4">
              TRAININGS
            </h2>
          </div>

          {/* Training cards - minimal design */}
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              {trainings.map((training, index) => (
                <div 
                  key={training.title}
                  className={`group cursor-pointer transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="bg-zinc-900 border border-white/5 hover:border-red-500/20 transition-all duration-500 p-6 h-full">
                    {/* Icon */}
                    <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-red-500/20 transition-colors duration-300">
                      <training.icon size={20} className="text-red-500" />
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-heading text-lg md:text-xl text-white mb-3">
                      {training.title}
                    </h3>
                    
                    <p className="text-body text-sm text-white/70 mb-6 leading-relaxed">
                      {training.description}
                    </p>
                    
                    {/* Arrow */}
                    <div className="flex items-center justify-end">
                      <div className="w-8 h-8 border border-red-500/30 rounded-full flex items-center justify-center group-hover:border-red-500 group-hover:bg-red-500/10 transition-all duration-300">
                        <ArrowRight size={14} className="text-white/70 group-hover:translate-x-0.5 transition-transform duration-300" />
                      </div>
                    </div>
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