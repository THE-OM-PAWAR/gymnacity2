'use client';

import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col bg-white text-black overflow-hidden">
      {/* Mobile-First Layout */}
      <div className="flex-1 flex flex-col">
        
        {/* Top Section - Labels and Main Title */}
        <div className="px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 lg:pt-28 pb-4 sm:pb-6 lg:pb-8">
          {/* Small Label */}
          <div className="text-[10px] sm:text-xs lg:text-sm font-semibold text-black/60 uppercase tracking-[0.25em] sm:tracking-[0.3em] text-center mb-3 sm:mb-4 lg:mb-6">
            ACHIEVE YOUR FITNESS GOALS
          </div>
          
          {/* Main Headlines - Compact for mobile */}
          <h1 className="text-[2.2rem] leading-[0.75] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-center">
            <span className="block">FIND YOUR</span>
            <span className="block">STRENGTH</span>
          </h1>
        </div>
        
        {/* Image Section - Takes most of the screen on mobile */}
        <div className="flex-1 relative px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 lg:pb-8">
          <div className="relative w-full h-full min-h-[400px] sm:min-h-[500px] lg:min-h-[600px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
            <img 
              src="https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop"
              alt="Fitness Training"
              className="w-full h-full object-cover object-center"
            />
            
            {/* Gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/40"></div>
            
            {/* Overlay Text - INSIDE AND OUT */}
            <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6">
              <h2 className="text-[2.8rem] leading-[0.7] sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white text-center">
                <span className="block drop-shadow-2xl">INSIDE</span>
                <span className="block drop-shadow-2xl">AND OUT.</span>
              </h2>
            </div>
            
            {/* Bottom Content */}
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8">
              <div className="flex items-end justify-between gap-4">
                
                {/* Left: Description & Play Button */}
                <div className="flex items-center gap-3 sm:gap-4 flex-1">
                  <div className="text-white text-xs sm:text-sm lg:text-base font-light max-w-[140px] sm:max-w-[200px] lg:max-w-xs leading-relaxed">
                    We are dedicated to helping you achieve your fitness goals and improve your overall health and well-being.
                  </div>
                  <button className="group w-12 h-12 sm:w-14 sm:h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 hover:scale-105 transition-all duration-300 border border-white/30 flex-shrink-0">
                    <ArrowRight size={18} className="sm:w-5 sm:h-5 text-white group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
                
                {/* Right: Time */}
                <div className="text-white text-sm sm:text-base font-medium bg-black/25 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-white/20 flex-shrink-0">
                  3 min
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-2 right-2 sm:top-4 sm:right-4 w-6 h-6 sm:w-8 sm:h-8 border-2 border-black/10 rounded-full"></div>
          <div className="absolute bottom-8 left-2 sm:bottom-12 sm:left-4 w-4 h-4 sm:w-6 sm:h-6 bg-black/5 rounded-full"></div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 text-black/40">
        <div className="w-px h-4 sm:h-6 bg-gradient-to-b from-black/20 to-transparent"></div>
        <div className="text-[9px] sm:text-xs uppercase tracking-widest font-medium">Scroll</div>
      </div>
    </section>
  );
}