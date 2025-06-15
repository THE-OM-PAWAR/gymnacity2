'use client';

import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start bg-white text-black overflow-hidden pt-0 pb-0">
      {/* Main Content Container */}
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center px-3 sm:px-4 md:px-8 pt-8 sm:pt-10 md:pt-16">
        {/* Small Label */}
        <div className="text-[10px] xs:text-xs sm:text-sm font-light text-black/60 uppercase tracking-[0.2em] text-center mb-1 sm:mb-2 md:mb-4">
          ACHIEVE YOUR FITNESS GOALS
        </div>
        {/* Main Headlines */}
        <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-7xl font-black leading-[0.95] tracking-tight text-center mb-0 md:mb-2">
          <span className="block">FIND YOUR</span>
          <span className="block">STRENGTH</span>
        </h1>
      </div>
      {/* Image with Overlay */}
      <div className="relative w-full max-w-[95vw] sm:max-w-2xl md:max-w-3xl mx-auto mt-4 sm:mt-6 md:mt-10 rounded-xl sm:rounded-2xl overflow-hidden aspect-[4/5] xs:aspect-[3/2] sm:aspect-[2/1] md:aspect-[2.5/1] flex items-center justify-center">
        <img 
          src="https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
          alt="Fitness Training"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30"></div>
        {/* Text Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-6xl font-black leading-[0.8] tracking-tight text-white text-center drop-shadow-xl px-2">
            <span className="block">INSIDE</span>
            <span className="block">AND OUT.</span>
          </h2>
        </div>
        {/* Bottom Left Description & Play Button */}
        <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 flex items-center gap-2 sm:gap-4 md:gap-6">
          <div className="text-white text-[10px] xs:text-xs sm:text-sm font-light max-w-[100px] xs:max-w-[140px] sm:max-w-[180px] md:max-w-xs leading-tight xs:leading-normal">
            We are dedicated to helping you achieve your fitness goals and improve your overall health and well-being.
          </div>
          <button className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/50 transition-all">
            <ArrowRight size={16} className="text-white" />
          </button>
        </div>
        {/* Bottom Right Time */}
        <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 text-white text-[10px] xs:text-xs sm:text-sm font-light">
          3 min
        </div>
      </div>
    </section>
  );
}