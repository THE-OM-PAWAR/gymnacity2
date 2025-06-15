'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative h-screen flex items-center bg-black text-white overflow-hidden pt-20">
      {/* Main Content Container */}
      <div className="container mx-auto px-6 max-w-7xl w-full relative z-10 h-full flex items-center">
        <div className={`w-full transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          
          {/* Content Layout */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center h-full">
            
            {/* Left Content */}
            <div className="space-y-8 lg:space-y-12">
              
              {/* Small Label */}
              <div className="text-sm font-light text-white/60 uppercase tracking-[0.2em]">
                ACHIEVE YOUR FITNESS GOALS
              </div>

              {/* Main Headlines */}
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.85] tracking-tight">
                  <span className="block text-white">FIND YOUR</span>
                  <span className="block text-white">STRENGTH</span>
                </h1>
              </div>

              {/* Description */}
              <p className="text-lg md:text-xl font-light text-white/70 leading-relaxed max-w-md">
                We are dedicated to helping you achieve your fitness goals and improve your overall health and well-being.
              </p>

              {/* CTA Button */}
              <div className="pt-4">
                <button className="group bg-white text-black px-8 py-4 font-semibold text-sm uppercase tracking-[0.1em] hover:bg-white/90 transition-all duration-300 flex items-center gap-3">
                  GET STARTED
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>

            {/* Right Content - Image with Text Overlay */}
            <div className="relative h-[500px] md:h-[600px] lg:h-[650px] w-full">
              
              {/* Main Image Container */}
              <div className="relative w-full h-full overflow-hidden rounded-2xl bg-zinc-900">
                <img 
                  src="https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
                  alt="Fitness Training"
                  className="w-full h-full object-cover object-center"
                />
                
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-black/20"></div>

                {/* Text Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-[0.8] tracking-tight text-white">
                      <span className="block">INSIDE</span>
                      <span className="block">AND OUT.</span>
                    </h2>
                  </div>
                </div>

                {/* Bottom Right Stats/Info */}
                <div className="absolute bottom-6 right-6 flex items-center gap-4">
                  <div className="text-white text-sm font-light">
                    3 min
                  </div>
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <ArrowRight size={16} className="text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-white/5 rounded-full opacity-30"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-white/5 rounded-full opacity-20"></div>

      {/* Corner Labels */}
      <div className="absolute top-24 left-8 text-xs font-light text-white/30 uppercase tracking-[0.2em] hidden lg:block">
        01
      </div>
      
      <div className="absolute top-24 right-8 text-xs font-light text-white/30 uppercase tracking-[0.2em] hidden lg:block">
        Home
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <div className="w-px h-6 bg-gradient-to-b from-white/40 to-transparent"></div>
        <div className="text-xs uppercase tracking-[0.2em] font-light">Scroll</div>
      </div>
    </section>
  );
}