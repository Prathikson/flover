"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image"; // Import Next.js Image
import { siteConfig } from "@/lib/siteConfig";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// --- Optimized Floating Image Helper ---
const ServiceHoverImage = ({ src, alt, active }: { src: string; alt: string; active: boolean }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out 
        ${active ? "opacity-100 scale-100" : "opacity-0 scale-110"}
        ${!isLoaded ? "apple-shimmer" : "bg-white"}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="360px" // Exact width of the floating container
        onLoadingComplete={() => setIsLoaded(true)}
        className={`object-cover transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
};

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal Heading
      gsap.fromTo(".reveal-head", 
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".reveal-head",
            start: "top 90%",
          }
        }
      );

      // Reveal List Items
      gsap.fromTo(".service-item-row", 
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".services-list-container",
            start: "top 85%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Floating Image Mouse Follower Logic
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!imageWrapperRef.current || activeIndex === null) return;

    // Use GSAP for the smooth "heavy" lag feel on the mouse follow
    gsap.to(imageWrapperRef.current, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.8,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <section 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full bg-white py-24 md:py-40 px-6 md:px-14 overflow-hidden flex flex-col"
    >
      {/* 
          GIGANTIC FLOATING PREVIEW (Apple-style cursor follow)
      */}
      <div 
        ref={imageWrapperRef}
        className="pointer-events-none fixed top-0 left-0 w-[360px] h-[500px] -ml-[180px] -mt-[250px] z-50 overflow-hidden rounded-[40px] shadow-[0_40px_80px_rgba(0,0,0,0.25)] transition-opacity duration-500 hidden lg:block"
        style={{ 
            opacity: activeIndex !== null ? 1 : 0,
            willChange: "transform, opacity" 
        }}
      >
        {siteConfig.services.map((s, i) => (
          <ServiceHoverImage 
            key={i} 
            src={s.image} 
            alt={s.title} 
            active={activeIndex === i} 
          />
        ))}
      </div>

      <div className="w-full max-w-[1600px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* LEFT COLUMN: STICKY TITLE */}
        <div className="lg:w-1/2 lg:sticky lg:top-32 self-start">
          <p className="reveal-head text-[10px] font-bold tracking-[0.6em] text-gray-400 mb-6 uppercase">
            {siteConfig.nameDisplay} Expertise
          </p>
          <h2 className="reveal-head text-[12vw] lg:text-[110px] font-black leading-[0.85] tracking-tighter text-black uppercase">
            OUR <br />
            <span className="italic font-serif font-light text-black">SERVICES</span>
          </h2>
          <p className="reveal-head mt-10 text-lg text-gray-500 font-light max-w-sm leading-relaxed">
            Representing the world’s most distinctive talent across editorial, commercial, and digital landscapes.
          </p>
        </div>

        {/* RIGHT COLUMN: SERVICE LIST */}
        <div className="lg:w-1/2 services-list-container border-t border-black/10">
          {siteConfig.services.map((s, i) => (
            <div
              key={i}
              className="service-item-row group relative py-12 lg:py-20 border-b border-black/10 cursor-pointer flex items-center justify-between transition-all duration-500 hover:px-6"
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div className="flex items-baseline gap-10 lg:gap-16 relative z-10">
                <span className="text-[11px] font-bold text-gray-300 group-hover:text-black transition-colors">
                  {s.number}
                </span>
                <div>
                  <h3 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-black transition-all duration-500 group-hover:italic group-hover:translate-x-6">
                    {s.title}
                  </h3>
                  
                  <div 
                    className={`mt-8 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                      activeIndex === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-gray-500 text-base md:text-xl max-w-md font-light leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="hidden md:block overflow-hidden relative z-10">
                <span className={`text-6xl font-thin transition-transform duration-500 inline-block ${
                  activeIndex === i ? "translate-x-0" : "-translate-x-full"
                }`}>
                  →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}