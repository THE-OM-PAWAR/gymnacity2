'use client';

export default function MissionSection() {
  return (
    <section className="py-32 md:py-40 bg-black" id="about">
      <div className="container-custom">
        {/* Minimal red divider */}
        <div className="flex justify-center mb-20">
          <div className="w-12 h-px bg-red-500/50"></div>
        </div>

        <div className="max-w-6xl mx-auto text-center">
          {/* Main heading */}
          <h2 className="text-display text-5xl md:text-7xl lg:text-8xl text-white mb-16">
            FITNESS SHOULD BE
            <br />
            <span className="text-white/30">ACCESSIBLE TO EVERYONE</span>
          </h2>
          
          {/* Single centered paragraph */}
          <div className="max-w-3xl mx-auto mb-16">
            <p className="text-body text-xl md:text-2xl text-white/70 leading-relaxed">
              Whether you're a seasoned athlete or just getting started, we have everything you need to succeed.
            </p>
          </div>

          {/* Simple CTA with red accent */}
          <div className="flex justify-center">
            <button className="bg-red-500 text-white px-8 py-4 font-medium text-sm tracking-wider uppercase hover:bg-red-600 transition-all duration-300 relative overflow-hidden group">
              <span className="relative z-10">Start Your Journey</span>
              <div className="absolute inset-0 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}