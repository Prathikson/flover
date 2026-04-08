import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative w-full h-[100svh] bg-white p-2 sm:p-4 md:p-6 overflow-hidden">
      {/* Outer Main Container */}
      <div className="relative w-full h-full">
        
        {/* The Rounded Hero Box */}
        <div className="relative w-full h-full rounded-[30px] sm:rounded-[40px] md:rounded-[60px] overflow-hidden flex items-center px-6 sm:px-12 md:px-20">
          
          {/* Background Layer */}
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center inner-parallax-img scale-105"
            style={{ 
              backgroundImage: "url('/images/models.webp')" 
            }}
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-black/40 z-10" />

          {/* Content Wrap */}
          <div className="relative z-20 max-w-4xl text-white pt-10">
            <h4 className="text-[10px] sm:text-xs font-bold tracking-[0.3em] sm:tracking-[0.5em] uppercase mb-4 md:mb-6 text-white/70">
              Flover Management • Paris
            </h4>
            
            <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-[100px] font-black leading-[1] md:leading-[0.9] tracking-tighter mb-6 md:mb-8">
              REDEFINING <br />
              <span className="italic font-serif font-light text-white/90">Fashion</span>
            </h1>

            <p className="text-xs sm:text-base md:text-lg max-w-sm sm:max-w-lg font-light text-white/80 leading-relaxed mb-8 md:mb-10">
              Flover is a premier global talent agency. We represent the next generation 
              of high-fashion models, bridging the gap between classic elegance and 
              modern edge.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a href="#roster" className="bg-white text-center text-black px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-[10px] sm:text-xs uppercase tracking-widest hover:bg-gray-200 transition-all">
                View Roster
              </a>
              <a href="#apply" className="border border-white/40 text-center backdrop-blur-sm text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-[10px] sm:text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
                Our Models
              </a>
            </div>
          </div>

          {/* The Smooth Notched Corner (Visible on all screens now) */}
          <div className="absolute bottom-0 right-0 z-30 bg-white px-6 py-4 sm:px-10 sm:py-8 rounded-tl-[30px] sm:rounded-tl-[40px] md:rounded-tl-[60px]">
            {/* These divs create the "inverse" rounded corners to make the notch look seamless */}
            <div className="absolute -top-[20px] right-0 w-[20px] h-[20px] bg-transparent shadow-[10px_10px_0_0_rgba(255,255,255,1)] hidden sm:block"></div>
            <div className="absolute -left-[20px] bottom-0 w-[20px] h-[20px] bg-transparent shadow-[10px_10px_0_0_rgba(255,255,255,1)] hidden sm:block"></div>
            
            <div className="flex gap-4 sm:gap-8">
              {/* LinkedIn */}
              <a href="https://linkedin.com" target="_blank" className="text-black hover:text-gray-600 transition-colors">
                <svg className="w-4 h-4 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              {/* Phone */}
              <a href="tel:+123456789" className="text-black hover:text-gray-600 transition-colors">
                <svg className="w-4 h-4 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
              </a>
              {/* Email */}
              <a href="mailto:hello@cliover.com" className="text-black hover:text-gray-600 transition-colors">
                <svg className="w-4 h-4 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;