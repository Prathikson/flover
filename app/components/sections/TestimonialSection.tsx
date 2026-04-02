"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function TestimonialSection() {


  return (
    <section className="relative py-60 px-6 md:px-14 bg-white overflow-hidden text-center">
      {/* Decorative large quotes */}
      <div className="absolute top-20 left-20 text-[20rem] font-serif italic text-black/[0.02] leading-none select-none">“</div>
      
      <div className="max-w-[1200px] mx-auto relative z-10">
        <h2 className="quote-text font-serif italic font-light text-4xl md:text-7xl lg:text-8xl leading-[1.1] mb-16 text-ink/90">
          &quot;The right face doesn&apos;t just <span className="text-accent">represent</span> a brand—it creates a world where that brand is the only <span className="font-sans font-light uppercase tracking-widest text-3xl md:text-5xl block mt-4 not-italic">Reality.</span>&quot;
        </h2>
        
        <div className="quote-text flex flex-col items-center gap-4">
          <div className="w-12 h-[1px] bg-accent/30"></div>
          <div>
            <p className="font-sans font-medium text-[10px] tracking-[0.3em] uppercase">Isabelle Forêt</p>
            <p className="font-serif italic text-ink/40 text-sm mt-1">Creative Director, Vogue Paris</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-20 right-20 text-[20rem] font-serif italic text-black/[0.02] leading-none select-none">”</div>
    </section>
  );
}