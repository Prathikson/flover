"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const RAIN_IMAGES = [
  { url: "/images/models2.webp", radius: "200px" },
  { url: "/images/men1.webp", radius: "15px" },
  { url: "/images/genz.webp", radius: "100px" },
  { url: "/images/asian.webp", radius: "200px" },
  { url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800", radius: "15px" },
  { url: "/images/purple.webp", radius: "150px" },
  { url: "/images/brru.webp", radius: "15px" },
  { url: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=800&q=80", radius: "200px" },
  { url: "/images/models2.webp", radius: "80px" },
  { url: "/images/group.webp", radius: "15px" },
  { url: "/images/men3.webp", radius: "180px" },
  { url: "/images/blonde.webp", radius: "40px" },
];

// --- Optimized Rain Image Helper ---
const RainImage = ({ url, radius, priority }: { url: string; radius: string; priority: boolean }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div 
      className={`image-card relative w-full h-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-colors duration-700
        ${!isLoaded ? "apple-shimmer" : "bg-white"}`}
      style={{ borderRadius: radius, willChange: "transform, opacity" }}
    >
      <Image 
        src={url} 
        alt="Editorial Discovery"
        fill
        priority={priority}
        sizes="(max-width: 768px) 50vw, 25vw" // Vital for performance
        onLoad={() => setIsLoaded(true)}
        className={`object-cover transition-all duration-[1.5s] ease-out group-hover:scale-110
          ${isLoaded ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-110 blur-md"}`}
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
    </div>
  );
};

export default function SpotlightSection() {
  const containerRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Setup Initial States
      gsap.set(".word-inner", { y: "100%", rotate: 5 });

      // 2. Continuous Scroll Timeline
      const mainTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=400%", 
          pin: true,
          scrub: 1.5, 
        },
      });

      // The Rain Movement
      mainTimeline.to(gridRef.current, {
        y: "-40%",
        ease: "none",
      }, 0);

      // Individual Image Parallax
      gsap.utils.toArray<HTMLElement>(".image-card").forEach((card, i) => {
        mainTimeline.to(card, {
          y: i % 2 === 0 ? -120 : 120, 
          ease: "none",
        }, 0);
      });

      // Text Reveal
      mainTimeline.to(".word-inner", {
        y: "0%",
        rotate: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: "power4.out",
      }, 0.1);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-[#FCFCFC]">
      
      {/* THE PINTEREST RAIN GRID */}
      <div 
        ref={gridRef} 
        className="absolute top-0 left-0 w-full z-10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 p-6 md:p-20 will-change-transform"
      >
        {RAIN_IMAGES.map((item, i) => (
          <div 
            key={i} 
            className={`group relative flex items-center justify-center
              ${i % 2 === 0 ? "mt-0" : "mt-32 md:mt-64"} 
              ${i % 3 === 0 ? "aspect-[2/3]" : "aspect-[3/4]"}
            `}
          >
            <RainImage 
                url={item.url} 
                radius={item.radius} 
                priority={i < 4} // Loads the first 4 visible images immediately
            />
          </div>
        ))}
      </div>

      {/* CENTER EDITORIAL TEXT REVEAL */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
        
        <div className="mb-6 overflow-hidden">
            <span className="word-inner block text-[10px] md:text-xs font-bold tracking-[1em] text-gray-400 uppercase">
                New Perspectives
            </span>
        </div>

        <h2 className="flex flex-wrap justify-center text-black">
          {"The Season Wears Confidence".split(" ").map((word, i) => (
            <span key={i} className="overflow-hidden inline-block mr-[0.3em] py-2">
                <span className="word-inner inline-block font-black text-6xl md:text-[8vw] tracking-tighter leading-none uppercase">
                    {word === "Confidence" || word === "Wears" ? (
                        <span className="font-serif italic font-light lowercase text-amber-900 mr-2">{word}</span>
                    ) : (
                        word
                    )}
                </span>
            </span>
          ))}
        </h2>

        <div className="mt-8 overflow-hidden">
            <span className="word-inner block text-[11px] md:text-sm font-medium text-gray-400 max-w-sm tracking-wide leading-relaxed">
                Experience the collision of high-fashion editorial and raw organic beauty.
            </span>
        </div>
      </div>
    </section>
  );
}