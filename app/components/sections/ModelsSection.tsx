"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/dist/Draggable";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Draggable);
}

const MODELS = [
  { id: 1, name: "Sasha V.", image: "/images/blonde.webp", tag: "REPRESENTED / PARIS" },
  { id: 2, name: "Julian K.", image: "/images/men2.webp", tag: "MAIN BOARD / NYC" },
  { id: 3, name: "Elena R.", image: "/images/brru.webp", tag: "COUTURE / LONDON" },
  { id: 4, name: "Marcus T.", image: "/images/men3.webp", tag: "NEW FACE / MILAN" },
  { id: 5, name: "Sophia L.", image: "/images/purple.webp", tag: "EDITORIAL / TOKYO" },
  { id: 6, name: "David O.", image: "/images/men1.webp", tag: "SPECIAL BOOK / SEOUL" },
];

const INFINITE_LIST = [...MODELS, ...MODELS];

const CardImage = ({ src, alt, priority }: { src: string; alt: string; priority: boolean }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  return (
    <div className={`relative w-full h-full transition-colors duration-700 ${!isLoaded ? "bg-zinc-100" : "bg-white"}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 75vw, 420px"
        onLoad={() => setIsLoaded(true)}
        className={`inner-parallax-img absolute inset-0 w-[140%] h-full object-cover transition-all duration-1000 ease-out ${isLoaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
};

export default function FloverUltimateSection() {
  const containerRef = useRef<HTMLElement>(null);
  const proxyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      window.location.reload();
    };

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".flover-card") as HTMLElement[];
      const isMobile = window.innerWidth < 768;
      const cardWidth = isMobile ? window.innerWidth * 0.75 : 420;
      const gap = isMobile ? 40 : 160;
      const totalItemWidth = cardWidth + gap;
      const loopBoundary = MODELS.length * totalItemWidth;

      gsap.set(cards, { x: (i) => i * totalItemWidth });

      const updatePosition = (dragX: number) => {
        cards.forEach((card, i) => {
          const rawX = (i * totalItemWidth) + dragX;
          const x = gsap.utils.wrap(-totalItemWidth, loopBoundary - totalItemWidth, rawX);
          const screenCenter = window.innerWidth / 2;
          const cardCenter = x + cardWidth / 2;
          const dist = cardCenter - screenCenter;
          const curveIntensity = isMobile ? 7000 : 4000;
          const yOffset = (Math.pow(dist, 2) / curveIntensity); 
          const rotation = dist / (isMobile ? 60 : 45);

          gsap.set(card, {
            x: x,
            y: yOffset - (isMobile ? 40 : 80), // Adjusted to account for more top padding
            rotation: rotation,
            width: cardWidth,
            zIndex: Math.round(1000 - Math.abs(dist)),
          });

          const img = card.querySelector(".inner-parallax-img");
          if (img) {
            gsap.set(img, { x: -dist * 0.08, scale: 1.1 });
          }
        });
      };

      if (proxyRef.current) {
        Draggable.create(proxyRef.current, {
          type: "x",
          trigger: containerRef.current,
          inertia: true,
          onDrag: function() { updatePosition(this.x); },
          onThrowUpdate: function() { updatePosition(this.x); }
        });
      }

      window.addEventListener('resize', handleResize);
      updatePosition(0);
    });

    return () => {
      ctx.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section 
      ref={containerRef} 
      // INCREASED PADDING TOP (pt-40 md:pt-60)
      className="relative w-full min-h-[110vh] md:h-[160vh] overflow-hidden bg-[#FBFBFB] flex flex-col items-center justify-start pt-40 md:pt-60 pb-24 md:pb-40 cursor-grab active:cursor-grabbing select-none"
    >
      <div ref={proxyRef} className="invisible absolute h-0 w-0" />

      {/* Adjusted Curve position (top-[32%] md:top-[42%]) */}
      <div className="absolute top-[32%] md:top-[42%] left-1/2 -translate-x-1/2 w-[300vw] md:w-[220vw] h-[400px] md:h-[600px] border-t border-solid border-black/[0.04] rounded-[100%] pointer-events-none" />

      {/* Carousel */}
      <div className="relative w-full h-[550px] md:h-[650px] flex items-center z-10">
        {INFINITE_LIST.map((model, i) => (
          <div key={`${model.id}-${i}`} className="flover-card absolute w-[280px] md:w-[420px] aspect-[4/5.6] bg-white rounded-[4px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] p-2 md:p-3 border border-black/[0.02] group">
            <div className="relative w-full h-full flex flex-col items-center text-center">
              <span className="text-[7px] md:text-[8px] font-black tracking-[0.4em] opacity-40 py-4 uppercase">
                {model.tag}
              </span>
              <h3 className="text-xl md:text-4xl font-serif italic tracking-tight mb-6 md:mb-10 text-zinc-900">
                {model.name}
              </h3>

              <div className="flex-1 w-full relative overflow-hidden bg-zinc-50">
                <CardImage src={model.image} alt={model.name} priority={i < 2} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER SECTION */}
      <div className="mt-auto w-full flex flex-col items-center text-center pointer-events-none px-6">
        <div className="relative mb-6 flex flex-col items-center">
          <span className="text-zinc-400 font-serif italic text-lg md:text-2xl mb-4">
            Curating Distinction
          </span>
          <h2 className="text-4xl md:text-[84px] font-serif italic font-black tracking-tighter leading-[1] text-zinc-900">
            Defining the standard of
          </h2>
        </div>
        <div className="flex flex-col gap-1">
            <h2 className="text-4xl md:text-[84px] font-serif italic font-black tracking-tighter leading-[1] text-zinc-900">
                Aesthetic Excellence.
            </h2>
            <h2 className="text-xl md:text-[32px] font-black tracking-[0.15em] leading-[1.2] text-zinc-300 uppercase mt-4 mb-10 md:mb-0">
                Global Talent Representation
            </h2>
        </div>
      </div>
    </section>
  );
}