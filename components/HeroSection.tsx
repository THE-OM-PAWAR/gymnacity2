'use client';

import { ArrowRight, Play } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-white text-black overflow-hidden">
      {/* Main Content Container */}
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-12 pt-20 md:pt-24">
        
        {/* Small Label */}
        <div className="text-center mb-6 md:mb-8">
          <div className="text-xs md:text-sm font-medium text-black/50 uppercase tracking-[0.3em]">
            ACHIEVE YOUR FITNESS GOALS
          </div>
        </div>

        {/* Main Layout Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left Side - Main Headline */}
          <div className="order-2 lg:order-1">
            <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-[0.85] tracking-tight">
              <span className="block">FIND YOUR</span>
              <span className="block">STRENGTH</span>
            </h1>
          </div>

          {/* Right Side - Image with Overlay */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative w-full aspect-[4/3] md:aspect-[3/2] lg:aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100">
              <img 
                src="https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
                alt="Fitness Training"
                className="w-full h-full object-cover object-center"
              />
              
              {/* Subtle overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/30"></div>
              
              {/* Text Overlay - Centered */}
              <div className="absolute inset-0 flex items-center justify-center">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[0.8] tracking-tight text-white text-center">
                  <span className="block drop-shadow-2xl">INSIDE</span>
                  <span className="block drop-shadow-2xl">AND OUT.</span>
                </h2>
              </div>
              
              {/* Bottom Left - Description */}
              <div className="absolute bottom-6 left-6 max-w-[200px] md:max-w-[250px]">
                <p className="text-white text-sm md:text-base font-light leading-relaxed drop-shadow-lg">
                  We are dedicated to helping you achieve your fitness goals and improve your overall health and well-being.
                </p>
              </div>
              
              {/* Bottom Right - Time & Play Button */}
              <div className="absolute bottom-6 right-6 flex items-center gap-3">
                <span className="text-white text-sm md:text-base font-medium drop-shadow-lg">
                  3 min
                </span>
                <button className="w-12 h-12 md:w-14 md:h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 group">
                  <Play size={18} className="text-white ml-0.5 group-hover:scale-110 transition-transform" fill="currentColor" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12 md:mt-16">
          <button className="bg-black text-white px-8 py-4 rounded-full font-semibold text-sm uppercase tracking-wider hover:bg-gray-800 transition-all duration-300 flex items-center gap-2 group">
            JOIN TODAY
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="flex items-center gap-4 text-black/60">
            <div className="w-12 h-px bg-black/20"></div>
            <span className="text-sm font-light uppercase tracking-wider">Start Your Journey</span>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute top-1/4 right-8 w-2 h-16 bg-black/5 rounded-full hidden lg:block"></div>
      <div className="absolute bottom-1/4 left-8 w-2 h-12 bg-black/5 rounded-full hidden lg:block"></div>
    </section>
  );
}