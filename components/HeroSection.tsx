'use client';

import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-white text-black overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Main Content Container */}
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center pt-20 sm:pt-24 lg:pt-32">
        
        {/* Small Label */}
        <div className="text-xs sm:text-sm font-medium text-black/50 uppercase tracking-[0.3em] text-center mb-6 sm:mb-8 animate-fadeInUp">
          ACHIEVE YOUR FITNESS GOALS
        </div>
        
        {/* Main Headlines */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-[0.85] tracking-tight text-center mb-8 sm:mb-12 lg:mb-16 animate-fadeInUp">
          <span className="block">FIND YOUR</span>
          <span className="block">STRENGTH</span>
        </h1>
        
        {/* Image Container */}
        <div className="relative w-full max-w-5xl mx-auto">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[3/2] lg:aspect-[2.2/1] shadow-2xl animate-fadeInUp">
            <img 
              src="https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop"
              alt="Fitness Training"
              className="w-full h-full object-cover object-center"
            />
            
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/40"></div>
            
            {/* Text Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.8] tracking-tight text-white text-center px-4 sm:px-8">
                <span className="block drop-shadow-2xl">INSIDE</span>
                <span className="block drop-shadow-2xl">AND OUT.</span>
              </h2>
            </div>
            
            {/* Bottom Content */}
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8">
              <div className="flex items-end justify-between">
                
                {/* Left: Description & Play Button */}
                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="text-white text-xs sm:text-sm lg:text-base font-light max-w-[200px] sm:max-w-[280px] lg:max-w-xs leading-relaxed">
                    We are dedicated to helping you achieve your fitness goals and improve your overall health and well-being.
                  </div>
                  <button className="group w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 hover:scale-110 transition-all duration-300 border border-white/20">
                    <ArrowRight size={20} className="text-white group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
                
                {/* Right: Time */}
                <div className="text-white text-sm sm:text-base lg:text-lg font-light bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">
                  3 min
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-4 -right-4 w-8 h-8 sm:w-12 sm:h-12 border-2 border-black/10 rounded-full"></div>
          <div className="absolute -bottom-4 -left-4 w-6 h-6 sm:w-8 sm:h-8 bg-black/5 rounded-full"></div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-black/40 animate-bounce">
        <div className="w-px h-8 bg-gradient-to-b from-black/20 to-transparent"></div>
        <div className="text-xs uppercase tracking-widest font-medium">Scroll</div>
      </div>
    </section>
  );
}