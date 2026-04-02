"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/lib/siteConfig";

const WORDS = ["Editorial", "Runway", "Commercial", "High Fashion", "Campaigns", "Couture", "Luxury", "Presence"];

export default function StatsSection() {
  const secRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".stat-item", {
        y: 50, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".stat-item", start: "top 90%" },
      });
    }, secRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={secRef} className="bg-ink py-32 md:py-48 overflow-hidden">
      <div className="px-6 md:px-14 max-w-[1600px] mx-auto mb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-white/5">
          {siteConfig.stats.map((s, i) => (
            <div key={i} className="stat-item px-8 py-20 border-b border-r border-white/5 text-center">
              <div className="font-sans font-light text-[12vw] md:text-[90px] text-paper leading-none tracking-tighter">
                {s.value}
              </div>
              <div className="font-sans font-medium text-[9px] tracking-[0.4em] uppercase text-white/30 mt-6">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-b border-white/5 py-8 overflow-hidden">
        <div className="marquee-luxury-track flex items-center gap-20 whitespace-nowrap">
          {[...WORDS, ...WORDS].map((w, i) => (
            <div key={i} className="flex items-center gap-20">
              <span className="font-serif italic font-light text-white/20 text-4xl md:text-6xl lowercase">
                {w}
              </span>
              <span className="w-2 h-2 rounded-full bg-accent opacity-30"></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}