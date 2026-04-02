"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete });

      tl.from(textRef.current, {
        y: 20,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
      })
      .to(containerRef.current, {
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: "power2.inOut"
      });
    });
    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[1000] bg-white flex items-center justify-center">
      <div ref={textRef} className="text-center">
        <h2 className="font-serif italic font-light text-3xl md:text-5xl text-ink/80 mb-4">
            A New Perspective
        </h2>
        <p className="font-sans font-light text-[10px] tracking-[0.5em] uppercase text-ink/30">
            Wait for excellence
        </p>
      </div>
    </div>
  );
}