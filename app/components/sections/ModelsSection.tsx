"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/dist/Draggable";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Draggable);
}

const MODELS = [
  { id: 1, name: "Sasha V.", image: "/images/blonde.webp", tag: "PART OF THE MEMBERSHIP" },
  { id: 2, name: "Julian K.", image: "/images/men2.webp", tag: "PART OF THE MEMBERSHIP" },
  { id: 3, name: "Elena R.", image: "/images/brru.webp", tag: "PART OF THE MEMBERSHIP" },
  { id: 4, name: "Marcus T.", image: "/images/men3.webp", tag: "PART OF THE MEMBERSHIP" },
  { id: 5, name: "Sophia L.", image: "/images/purple.webp", tag: "PART OF THE MEMBERSHIP" },
  { id: 6, name: "David O.", image: "/images/men1.webp", tag: "PART OF THE MEMBERSHIP" },
];

const INFINITE_LIST = [...MODELS, ...MODELS];

// --- Helper Component for Next.js Image ---
const CardImage = ({ src, alt, priority }: { src: string; alt: string; priority: boolean }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative w-full h-full transition-colors duration-500 ${!isLoaded ? "apple-shimmer" : "bg-white"}`}>
      <Image
        src={src}
        alt={alt}
        fill // This fixes your width/height error
        priority={priority} // Makes the first few images load instantly
        sizes="(max-width: 768px) 100vw, 420px" // Tells the browser what size to expect
        onLoad={() => setIsLoaded(true)}
        className={`
          inner-parallax-img absolute inset-0 w-[140%] h-full object-cover grayscale-[0.2] group-hover:grayscale-0 
          transition-opacity duration-1000 ease-out
          ${isLoaded ? "opacity-100" : "opacity-0"}
        `}
        style={{ left: "-20%" }} // Keeps your parallax offset
      />
    </div>
  );
};

export default function FloverUltimateSection() {
  const containerRef = useRef<HTMLElement>(null);
  const proxyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = gsap.utils.toArray(".flover-card") as HTMLElement[];
    const cardWidth = 420;
    const gap = 160;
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
        const yOffset = (Math.pow(dist, 2) / 3500); 
        const rotation = dist / 35;

        gsap.set(card, {
          x: x,
          y: yOffset - 120,
          rotation: rotation,
          zIndex: Math.round(1000 - Math.abs(dist)),
        });

        const img = card.querySelector(".inner-parallax-img");
        if (img) {
          gsap.set(img, {
            x: -dist * 0.12,
            scale: 1.15
          });
        }
      });
    };

    const drag = Draggable.create(proxyRef.current, {
      type: "x",
      trigger: containerRef.current,
      inertia: true,
      onDrag: function() { updatePosition(this.x); },
      onThrowUpdate: function() { updatePosition(this.x); }
    });

    updatePosition(0);
    return () => { if (drag[0]) drag[0].kill(); };
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[150vh] min-h-[1200px] overflow-hidden bg-[#FBFBFB] flex flex-col items-center justify-start py-40 cursor-grab active:cursor-grabbing select-none">
      <div ref={proxyRef} className="invisible absolute h-0 w-0" />

      <div className="absolute top-[35%] left-1/2 -translate-x-1/2 w-[220vw] h-[600px] border-t border-dashed border-black/[0.08] rounded-[100%] pointer-events-none" />

      <div className="relative w-full h-[600px] flex items-center z-10">
        {INFINITE_LIST.map((model, i) => (
          <div key={`${model.id}-${i}`} className="flover-card absolute w-[420px] aspect-[4/5.8] bg-white rounded-[15px] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.1)] p-5 border border-black/[0.03] group overflow-visible">
            <div className="relative w-full h-full flex flex-col items-center text-center">
              <span className="text-[9px] font-black tracking-[0.3em] opacity-30 border border-black/5 px-4 py-1.5 rounded-full mb-8 uppercase">
                {model.tag}
              </span>
              <div className="text-3xl mb-4 opacity-50 font-serif italic">✳</div>
              <h3 className="text-5xl font-black tracking-tighter leading-none mb-8">{model.name}</h3>

              <div className="flex-1 w-full relative rounded-[15px] overflow-hidden bg-zinc-50 shadow-inner">
                {/* Fixed Next.js Image usage */}
                <CardImage 
                    src={model.image} 
                    alt={model.name} 
                    priority={i < 3} // Only prioritize the first 3 images to save bandwidth
                />
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
                   <button className="bg-white/95 text-black px-10 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:scale-105 transition-transform duration-300 backdrop-blur-md">
                     Discover
                   </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER SECTION */}
      <div className="mt-auto mb-20 w-full flex flex-col items-center text-center pointer-events-none px-4">
        <div className="relative mb-8 flex flex-col items-center">
          <div className="relative mb-2">
            <span className="text-red-500 font-serif italic text-3xl absolute -left-28 -top-6 -rotate-6">Why Flover?</span>
          </div>
          <h2 className="text-6xl md:text-[92px] font-black tracking-tighter leading-[0.9] text-black px-10">
            Level up your game and join
          </h2>
        </div>
        <div className="flex flex-col gap-2">
            <h2 className="text-6xl md:text-[92px] font-black tracking-tighter leading-[0.9] text-black">
                a community of creatives
            </h2>
            <h2 className="text-6xl md:text-[92px] font-black tracking-tighter leading-[0.9] text-black/15">
                who love building great websites.
            </h2>
        </div>
      </div>
    </section>
  );
}