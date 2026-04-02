"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const LAYERS = 8;

// --- Helper for the Tunnel Layers ---
const LayerImage = ({ src, priority }: { src: string; priority?: boolean }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative w-full h-full transition-opacity duration-1000 ${!isLoaded ? "apple-shimmer" : ""}`}>
      <Image
        src={src}
        alt="Telescope Layer"
        fill
        priority={priority}
        sizes="100vw"
        onLoadingComplete={() => setIsLoaded(true)}
        className={`object-cover transition-all duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
};

export default function TelescopeSection() {
  const secRef = useRef<HTMLElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const introTextRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Initial Setup
      gsap.set(portalRef.current, { scale: 0.5, opacity: 0 });
      gsap.set(introTextRef.current, { scale: 1, opacity: 1 });
      gsap.set(wordsRef.current, { opacity: 0, y: 20 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: secRef.current,
          start: "top top",
          end: "+=600%",
          pin: true,
          scrub: 1,
        },
      });

      // PHASE 1: Intro Text Zoom
      tl.to(introTextRef.current, {
        scale: 15,
        opacity: 0,
        duration: 2,
        ease: "power2.in"
      })
      
      // PHASE 2: Portal Opens
      .to(portalRef.current, {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out"
      }, "-=0.5")

      // PHASE 3: Layers expand
      layerRefs.current.forEach((layer, i) => {
        if (!layer) return;
        tl.to(layer, {
          "--mask-size": "150%",
          duration: 2,
          ease: "none"
        }, 1 + (i * 0.1));
      });

      // PHASE 4: Final Message
      tl.to(wordsRef.current, {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: 1,
        ease: "back.out(1.7)"
      }, "-=1");

    }, secRef);

    return () => ctx.revert();
  }, []);

  const FINAL_TEXT = "Where every frame tells a story of pure vibrant elegance".split(" ");

  return (
    <section ref={secRef} className="relative w-full h-screen overflow-hidden bg-white">
      
      {/* 1. INITIAL 3D ZOOM TEXT */}
      <div ref={introTextRef} className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none px-6">
        <div className="text-center">
            <span className="block text-[12vw] font-black leading-none tracking-tighter text-black uppercase">
                Beyond
            </span>
            <span className="block text-[14vw] font-serif italic font-light leading-none text-amber-500 -mt-4">
                Vision
            </span>
        </div>
      </div>

      {/* 2. THE TELESCOPE PORTAL */}
      <div ref={portalRef} className="absolute inset-0 w-full h-full will-change-transform">
        
        {/* Base Layer */}
        <div className="absolute inset-0">
          <LayerImage src="/images/genz.webp" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        {/* Telescope Layers */}
        {Array.from({ length: LAYERS }).map((_, i) => {
          const baseSize = 100 - (i * 12);
          return (
            <div 
              key={i} 
              ref={(el) => { layerRefs.current[i] = el; }}
              className="absolute inset-0 transition-transform will-change-[mask-image]"
              style={{
                "--mask-size": `${baseSize}%`,
                WebkitMaskImage: `radial-gradient(circle var(--mask-size) at center, black 0%, transparent 100%)`,
                maskImage: `radial-gradient(circle var(--mask-size) at center, black 0%, transparent 100%)`,
              } as React.CSSProperties}
            >
              <div className="w-full h-full" style={{ filter: `saturate(${1 + i * 0.1})` }}>
                <LayerImage src="/images/genz.webp" />
              </div>
              <div className="absolute inset-0" style={{ backgroundColor: `rgba(0,0,0, ${0.05 * i})` }} />
            </div>
          );
        })}

        {/* 3. CENTER TEXT REVEAL */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
          <h2 className="max-w-5xl">
            {FINAL_TEXT.map((w, i) => (
              <span key={i} ref={(el) => { wordsRef.current[i] = el; }}
                className="inline-block mr-[0.3em] font-black text-4xl md:text-[6vw] tracking-tighter text-white uppercase leading-[0.9]">
                {w === "vibrant" || w === "elegance" ? (
                    <span className="font-serif italic font-light text-amber-400 lowercase mr-2">{w}</span>
                ) : w}
              </span>
            ))}
          </h2>
          
          <div className="mt-12 overflow-hidden">
            <div className="w-20 h-[2px] bg-amber-500 mx-auto" />
            <span className="block mt-4 text-[10px] tracking-[0.6em] text-white/60 font-bold uppercase">
                {siteConfig.nameDisplay} Collection 2025
            </span>
          </div>
        </div>
      </div>

      {/* CHROME DECOR (Avatars) */}
      <div className="absolute bottom-10 left-10 z-40 hidden md:flex items-center gap-6">
        <div className="flex -space-x-4">
            {[1,2,3].map(n => (
                <div key={n} className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                    <Image 
                      src={`/images/men1.webp`} 
                      alt="User" 
                      fill 
                      sizes="40px"
                    />
                </div>
            ))}
        </div>
        <p className="text-white text-[10px] font-bold tracking-widest uppercase opacity-80">
            Join the movement
        </p>
      </div>

    </section>
  );
}