"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { siteConfig } from "@/lib/siteConfig";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLHeadingElement>(null);
  
  // FIX: Initialize state directly from storage to avoid useEffect cascading renders
  const [status, setStatus] = useState<"visible" | "hidden">(() => {
    if (typeof window !== "undefined") {
      const hasSeen = sessionStorage.getItem("hasSeenPreloader");
      return hasSeen ? "hidden" : "visible";
    }
    return "hidden"; // Default for SSR
  });

  // 1. Handle Side Effects (Scroll & Completion)
  useEffect(() => {
    if (status === "hidden") {
        onComplete();
        return;
    }

    // Force scroll to top
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, [status, onComplete]);

  // 2. Handle GSAP Animation
  useEffect(() => {
    if (status !== "visible") return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("hasSeenPreloader", "true");
          onComplete();
        },
      });

      // Split-reveal animation for the GIGANTIC text
      tl.fromTo(brandRef.current, 
        { y: "110%", skewY: 10, opacity: 0 }, 
        { 
            y: 0, 
            skewY: 0, 
            opacity: 1, 
            duration: 1.6, 
            ease: "expo.out", 
            delay: 0.5 
        }
      )
      .to(brandRef.current, {
        opacity: 0,
        y: -100,
        duration: 0.8,
        ease: "power4.inOut",
        delay: 1.2 
      })
      .to(containerRef.current, {
        y: "-100%", 
        duration: 1.4,
        ease: "expo.inOut",
      });
    });

    return () => ctx.revert();
  }, [status, onComplete]);

  if (status === "hidden") return null;

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[1000] bg-[#F4F4F0] flex items-center justify-center overflow-hidden"
    >
      <div className="relative overflow-hidden w-full px-6">
        <div className="flex flex-col items-center">
            {/* GIGANTIC NAME FROM SITE CONFIG */}
            <div className="overflow-hidden py-4">
                <h2 
                    ref={brandRef} 
                    className="font-sans font-black text-[18vw] md:text-[240px] text-zinc-900 leading-[0.75] tracking-tighter uppercase text-center"
                >
                    {siteConfig.name}
                </h2>
            </div>
            
            <div className="mt-16 flex flex-col items-center gap-4">
                 <span className="text-[10px] md:text-[12px] font-black tracking-[0.8em] uppercase text-zinc-400 ml-[0.8em]">
                    Global Representation
                </span>
                
                {/* Minimalist Progress Line */}
                <div className="w-24 h-[4px] bg-zinc-200 mt-2 relative overflow-hidden rounded-full">
                    <div className="absolute inset-0 bg-zinc-900 origin-left animate-progress-bar" />
                </div>
            </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes progress-bar {
            0% { transform: scaleX(0); }
            100% { transform: scaleX(1); }
        }
        .animate-progress-bar {
            animation: progress-bar 3.2s cubic-bezier(0.85, 0, 0.15, 1) forwards;
        }
      `}</style>
    </div>
  );
}