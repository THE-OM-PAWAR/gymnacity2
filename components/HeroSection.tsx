'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center bg-black text-white overflow-hidden">
      {/* Minimal background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black"></div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 max-w-7xl">
        <div className={`transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          
          {/* Main content grid */}
          <div className="grid lg:grid-cols-12 gap-8 items-center min-h-[80vh]">
            
            {/* Left content */}
            <div className="lg:col-span-7 space-y-8">
              {/* Small intro */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-px bg-white/20"></div>
                <span className="text-sm font-medium text-gray-400 tracking-wider uppercase">
                  Gymnacity
                </span>
              </div>

              {/* Main headline */}
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.85] tracking-tight">
                  <span className="block text-white">FIND YOUR</span>
                  <span className="block text-white">STRENGTH</span>
                </h1>
                
                {/* Accent text */}
                <div className="flex items-center gap-6 mt-6">
                  <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-yellow-400">
                    INSIDE & OUT
                  </div>
                  <div className="hidden md:block w-16 h-px bg-yellow-400/60"></div>
                </div>
              </div>

              {/* Description */}
              <p className="text-lg md:text-xl text-gray-300 max-w-lg leading-relaxed font-light">
                Transform your body and mind with our premium fitness experience. 
                Where strength meets community.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="group bg-white text-black px-8 py-4 font-semibold text-sm uppercase tracking-wider hover:bg-yellow-400 transition-all duration-300 flex items-center justify-center gap-2">
                  START TODAY
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>
                
                <button className="group flex items-center gap-3 text-white px-6 py-4 font-medium text-sm uppercase tracking-wider hover:text-yellow-400 transition-colors duration-300">
                  <div className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center group-hover:border-yellow-400/60 transition-colors duration-300">
                    <Play size={14} fill="currentColor" />
                  </div>
                  WATCH STORY
                </button>
              </div>
            </div>

            {/* Right side - Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative h-[500px] lg:h-[600px] overflow-hidden">
                {/* Image */}
                <img 
                  src="https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop"
                  alt="Fitness"
                  className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Floating stats */}
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg p-6">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-white">500+</div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider">Members</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">24/7</div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider">Access</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">50+</div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider">Classes</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Geometric accent */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border border-yellow-400/20 rotate-45"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 border border-white/10 rotate-45"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500">
        <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent"></div>
        <div className="text-xs uppercase tracking-widest">Scroll</div>
      </div>

      {/* Side accent */}
      <div className="absolute right-8 top-1/2 transform -translate-y-1/2 w-px h-32 bg-gradient-to-b from-transparent via-yellow-400/40 to-transparent"></div>
    </section>
  );
}