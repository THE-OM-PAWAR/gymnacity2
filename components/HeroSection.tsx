'use client';

import { Menu, ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-white text-black overflow-hidden">
    <section className="relative min-h-screen flex flex-col items-center justify-start bg-white text-black overflow-hidden pb-4">
      {/* Header Bar */}
      <header className="w-full flex items-center justify-between px-5 pt-5 pb-2 fixed top-0 left-0 z-20 bg-white/80 backdrop-blur-md border-b border-black/5">
        <span className="font-extrabold text-xl tracking-tight">ZONIXX</span>
        <button className="p-2 rounded-md hover:bg-black/5 transition">
          <Menu size={24} />
        </button>
      </header>

      {/* Main Content Container */}
      <div className="w-full flex flex-col items-center pt-24 px-3 sm:px-6">
        {/* Small Label */}
        <div className="text-[10px] font-semibold text-black/60 uppercase tracking-[0.25em] text-center mb-3 animate-fadeInUp">
          ACHIEVE YOUR FITNESS GOALS
        </div>

        {/* Main Headlines */}
        <h1 className="text-[2.1rem] leading-[0.85] font-black tracking-tight text-center mb-3 animate-fadeInUp">
          <span className="block">FIND YOUR</span>
          <span className="block">STRENGTH</span>
        </h1>

        {/* Image Container with Overlayed Text */}
        <div className="relative w-full max-w-xs mx-auto mt-2 mb-4">
          <div className="relative rounded-2xl overflow-hidden aspect-[10/16] shadow-xl animate-fadeInUp">
            <img 
              src="https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800&h=1280&fit=crop"
              alt="Fitness Training"
              className="w-full h-full object-cover object-center"
            />
            {/* Stronger gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            {/* Text Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-2">
              <h2 className="text-[2rem] leading-[0.8] font-black tracking-tight text-white text-center text-shadow-lg drop-shadow-2xl">
                <span className="block">INSIDE</span>
                <span className="block">AND OUT.</span>
              </h2>
            </div>
            {/* Play Button at bottom right */}
            <button className="absolute bottom-3 right-3 w-12 h-12 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/50 transition-all duration-300 border border-white/40 shadow-lg">
              <ArrowRight size={24} className="text-white group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* Tagline and Description */}
        <div className="w-full max-w-xs text-center text-black/80 text-[13px] font-medium mb-2">
          We are dedicated to helping you achieve your fitness goals
        </div>
      </div>

      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 text-black/40 animate-bounce z-10">
        <div className="w-px h-5 bg-gradient-to-b from-black/30 to-transparent"></div>
        <div className="text-[10px] uppercase tracking-widest font-medium">Scroll</div>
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