"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image"; // Import Next.js Image
import { siteConfig } from "@/lib/siteConfig";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// --- Optimized Gallery Image Helper ---
const GalleryImage = ({ src, label, priority }: { src: string; label: string; priority: boolean }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative w-full h-full transition-colors duration-1000 ${!isLoaded ? "apple-shimmer" : "bg-white"}`}>
      <Image
        src={src}
        alt={label}
        fill
        priority={priority}
        sizes="(max-width: 768px) 80vw, (max-width: 1200px) 40vw, 33vw"
        onLoad={() => setIsLoaded(true)}
        // The "parallax-img" class is kept here so GSAP can still find and animate it
        className={`parallax-img object-cover scale-125 transition-all duration-[1.5s] ease-out
          ${isLoaded ? "opacity-100 blur-0" : "opacity-0 blur-md"}`}
      />
    </div>
  );
};

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header Animation
      gsap.fromTo(headRef.current, 
        { y: 50, opacity: 0 },
        { 
          y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: headRef.current, start: "top 90%" } 
        }
      );

      // 2. Horizontal Scroll
      const track = trackRef.current;
      if (!track) return;

      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${track.scrollWidth}`,
          pin: true,
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      // 3. Image Parallax (Horizontal movement inside the card)
      gsap.utils.toArray<HTMLElement>(".parallax-img").forEach((img) => {
        gsap.to(img, {
          x: -100, // Increased for more visible depth
          ease: "none",
          scrollTrigger: {
            trigger: img,
            start: "left right",
            end: "right left",
            scrub: true
          }
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-white overflow-hidden min-h-screen py-24 lg:py-40">
      
      {/* HEADER AREA */}
      <div className="px-6 md:px-14 mb-24 lg:mb-40 max-w-[1600px] mx-auto relative z-20">
        <p className="text-[10px] font-bold tracking-[0.6em] text-gray-400 mb-8 uppercase">
          {siteConfig.nameDisplay} Portfolio
        </p>
        <h2 ref={headRef} className="text-[12vw] lg:text-[140px] font-black leading-none tracking-tighter text-black uppercase">
          THE <span className="italic font-serif font-light text-black">GALLERY</span>
        </h2>
      </div>

      {/* HORIZONTAL TRACK */}
      <div 
        ref={trackRef} 
        className="flex items-start gap-12 md:gap-32 px-6 md:px-14 pb-20 min-h-[700px]" 
        style={{ willChange: "transform" }}
      >
        {siteConfig.gallery.map((item, i) => (
          <div 
            key={i}
            className="shrink-0 group cursor-pointer"
            style={{ 
              width: i % 2 === 0 ? "26vw" : "36vw", 
              maxWidth: "700px",
              minWidth: "350px"
            }}
          >
            {/* Image Container - Huge Rounded Edges */}
            <div className={`relative overflow-hidden rounded-[60px] md:rounded-[100px] bg-gray-50 shadow-[0_30px_70px_rgba(0,0,0,0.08)] transition-transform duration-700 group-hover:-translate-y-6 ${
               i % 3 === 1 ? "aspect-[2/3]" : "aspect-[4/5]"
            }`}>
              
              <GalleryImage 
                src={item.src} 
                label={item.label} 
                priority={i < 2} // Prioritize first two visible images
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 pointer-events-none" />
            </div>

            {/* Optional label for that editorial feel */}
            <div className="mt-8 px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
               <p className="text-[10px] font-black uppercase tracking-widest">{item.label}</p>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}