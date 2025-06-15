'use client';

import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-white text-black overflow-hidden">
      {/* Main Content Container */}
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center pt-16 sm:pt-20 lg:pt-24 px-4 sm:px-6 lg:px-8">
        
        {/* Small Label */}
        <div className="text-[10px] sm:text-xs lg:text-sm font-semibold text-black/60 uppercase tracking-[0.25em] sm:tracking-[0.3em] text-center mb-4 sm:mb-6 lg:mb-8 animate-fadeInUp">
          ACHIEVE YOUR FITNESS GOALS
        </div>
        
        {/* Main Headlines */}
        <h1 className="text-[2.5rem] leading-[0.8] sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tight text-center mb-6 sm:mb-8 lg:mb-12 animate-fadeInUp">
          <span className="block">FIND YOUR</span>
          <span className="block">STRENGTH</span>
        </h1>
        
        {/* Image Container */}
        <div className="relative w-full max-w-6xl mx-auto">
          <div className="relative rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/10] lg:aspect-[2.2/1] shadow-xl sm:shadow-2xl animate-fadeInUp">
            <img 
              src="https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop"
              alt="Fitness Training"
              className="w-full h-full object-cover object-center"
            />
            
            {/* Enhanced gradient overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-black/10 to-black/50"></div>
            
            {/* Text Overlay */}
            <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6">
              <h2 className="text-[2.2rem] leading-[0.75] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-white text-center">
                <span className="block drop-shadow-2xl text-shadow-lg">INSIDE</span>
                <span className="block drop-shadow-2xl text-shadow-lg">AND OUT.</span>
              </h2>
            </div>
            
            {/* Bottom Content */}
            <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-6">
              <div className="flex items-end justify-between gap-3 sm:gap-4">
                
                {/* Left: Description & Play Button */}
                <div className="flex items-center gap-3 sm:gap-4 lg:gap-6 flex-1">
                  <div className="text-white text-[11px] sm:text-sm lg:text-base font-light max-w-[160px] sm:max-w-[240px] lg:max-w-xs leading-relaxed drop-shadow-md">
                    We are dedicated to helping you achieve your fitness goals and improve your overall health and well-being.
                  </div>
                  <button className="group w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-white/25 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/35 hover:scale-110 transition-all duration-300 border border-white/30 shadow-lg flex-shrink-0">
                    <ArrowRight size={16} className="sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
                
                {/* Right: Time */}
                <div className="text-white text-xs sm:text-sm lg:text-base font-medium bg-black/30 backdrop-blur-sm px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full border border-white/25 shadow-lg flex-shrink-0">
                  3 min
                </div>
              </div>
            </div>
          </div>
          
          {/* Enhanced decorative elements */}
          <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 lg:-top-4 lg:-right-4 w-6 h-6 sm:w-8 sm:h-8 lg:w-12 lg:h-12 border-2 border-black/15 rounded-full animate-pulse"></div>
          <div className="absolute -bottom-2 -left-2 sm:-bottom-3 sm:-left-3 lg:-bottom-4 lg:-left-4 w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 bg-black/10 rounded-full"></div>
          <div className="absolute top-1/2 -left-1 sm:-left-2 w-2 h-2 sm:w-3 sm:h-3 bg-black/5 rounded-full"></div>
        </div>
      </div>
      
      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 sm:gap-2 text-black/50 animate-bounce">
        <div className="w-px h-6 sm:h-8 bg-gradient-to-b from-black/30 to-transparent"></div>
        <div className="text-[10px] sm:text-xs uppercase tracking-widest font-medium">Scroll</div>
      </div>

      {/* Custom styles for text shadow */}
      <style jsx>{`
        .text-shadow-lg {
          text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3), 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </section>
  );
}