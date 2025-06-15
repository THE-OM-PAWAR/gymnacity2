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
      description: 'One-on-one sessions tailored to your specific goals and fitness level.',
      image: 'https://images.pexels.com/photos/7289712/pexels-photo-7289712.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      icon: User
    },
    {
      title: 'Group Fitness',
      description: 'High-energy group workouts that build community and motivation.',
      image: 'https://images.pexels.com/photos/3253501/pexels-photo-3253501.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      icon: Users
    },
    {
      title: 'Functional Training',
      description: 'Real-world movements that improve your daily life activities.',
      image: 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      icon: Zap
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-zinc-950" id="trainings">
      <div className="container-custom">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Section header with red accent */}
          <div className="flex items-center justify-between mb-20">
            <div>
              <div className="text-caption text-white/50 mb-4 flex items-center gap-2">
                <div className="w-1 h-1 bg-red-500 rounded-full"></div>
                What We Offer
              </div>
              <h2 className="text-display text-4xl md:text-5xl lg:text-6xl text-white">
                TRAININGS
              </h2>
            </div>
            
            <div className="hidden md:flex items-center gap-3 text-white/70 hover:text-white transition-colors duration-300 cursor-pointer group">
              <span className="text-caption">View All</span>
              <div className="w-8 h-8 border border-red-500/30 rounded-full flex items-center justify-center group-hover:border-red-500 group-hover:bg-red-500/10 transition-all duration-300">
                <ArrowRight size={14} />
              </div>
            </div>
          </div>

          {/* Training cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {trainings.map((training, index) => (
              <div 
                key={training.title}
                className={`group cursor-pointer transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="relative overflow-hidden bg-zinc-900 border border-white/5 hover:border-red-500/20 transition-all duration-500">
                  <div className="aspect-[4/5] relative">
                    <img 
                      src={training.image}
                      alt={training.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
                    
                    {/* Content overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <div className="flex items-center gap-3 mb-4">
                        <training.icon size={18} className="text-red-500/70" />
                        <div className="text-caption text-white/50">
                          Training
                        </div>
                      </div>
                      
                      <h3 className="text-heading text-xl md:text-2xl text-white mb-3">
                        {training.title}
                      </h3>
                      
                      <p className="text-body text-sm text-white/70 mb-6 leading-relaxed">
                        {training.description}
                      </p>
                      
                      <div className="flex items-center justify-end">
                        <div className="w-8 h-8 border border-red-500/30 rounded-full flex items-center justify-center group-hover:border-red-500 group-hover:bg-red-500/10 transition-all duration-300">
                          <ArrowRight size={14} className="text-white/70" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}