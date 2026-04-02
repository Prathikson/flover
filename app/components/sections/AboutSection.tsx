"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image"; // Import Next.js Image
import { siteConfig } from "@/lib/siteConfig";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// --- Optimized About Image Helper ---
const AboutImage = ({ src, alt, imgRef }: { src: string; alt: string; imgRef: any }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative w-full h-full transition-colors duration-1000 ${!isLoaded ? "apple-shimmer" : "bg-white"}`}>
      <Image
        src={src}
        alt={alt}
        ref={imgRef} // GSAP will use this for parallax
        fill
        sizes="(max-width: 1024px) 100vw, 40vw"
        onLoadingComplete={() => setIsLoaded(true)}
        className={`object-cover scale-125 origin-top transition-all duration-[1.5s] ease-out
          ${isLoaded ? "opacity-100 blur-0" : "opacity-0 blur-xl"}`}
      />
    </div>
  );
};

export default function AboutSection() {
  const secRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const imgContainerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const founderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Staggered Word Entrance
      const words = headRef.current?.querySelectorAll(".word-inner");
      if (words?.length) {
        gsap.fromTo(words, 
          { y: 100 },
          { 
            y: 0, 
            duration: 1.2, 
            stagger: 0.05, 
            ease: "power4.out",
            scrollTrigger: { trigger: headRef.current, start: "top 85%" }
          }
        );
      }

      // 2. Body Text & Founder Fade Up
      gsap.fromTo([bodyRef.current, founderRef.current],
        { y: 40, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          stagger: 0.2, 
          ease: "power3.out",
          scrollTrigger: { trigger: bodyRef.current, start: "top 90%" }
        }
      );

      // 3. Gigantic Image Parallax (Container moves up)
      gsap.to(imgContainerRef.current, {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: secRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // 4. Inner Image Parallax (Image moves down inside container)
      // Note: We animate imgRef which is the Next.js Image component
      gsap.to(imgRef.current, {
        yPercent: 15, // Slightly reduced for subtler luxury feel
        ease: "none",
        scrollTrigger: {
          trigger: secRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, secRef);

    return () => ctx.revert();
  }, []);

  const headlineWords = siteConfig.about.headline.split(" ");

  return (
    <section ref={secRef} id="about" className="relative py-32 lg:py-56 bg-white overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-14">
        
        {/* Label */}
        <div className="text-[10px] font-bold tracking-[0.6em] text-gray-400 mb-16 uppercase">
          The Agency
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* TEXT CONTENT (Left) */}
          <div className="lg:col-span-7">
            <h2 ref={headRef} className="text-[8vw] lg:text-[85px] font-black tracking-tighter text-black leading-[0.9] mb-12">
              {headlineWords.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden mr-[0.25em] py-1">
                  <span className="word-inner inline-block">{word}</span>
                </span>
              ))}
            </h2>

            <div className="max-w-xl">
              <p ref={bodyRef} className="text-lg md:text-2xl text-gray-500 font-light leading-relaxed mb-16">
                {siteConfig.about.body}
              </p>

              <div ref={founderRef} className="pt-10 border-t border-black/10">
                <p className="font-serif italic text-3xl text-black">
                  {siteConfig.about.founderName}
                </p>
                <p className="text-[11px] font-bold tracking-[0.4em] uppercase text-gray-400 mt-3">
                  {siteConfig.about.founderTitle}
                </p>
              </div>
            </div>
          </div>

          {/* GIGANTIC IMAGE (Right) */}
          <div className="lg:col-span-5 pt-20 lg:pt-0">
            <div 
              ref={imgContainerRef} 
              className="relative aspect-[3/4] w-full overflow-hidden shadow-2xl rounded-[15px]" 
              style={{ willChange: "transform" }}
            >
              <AboutImage 
                src="/images/asian.webp" 
                alt="Flōvér Agency Leadership" 
                imgRef={imgRef}
              />
              
              {/* Badge */}
              <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md px-6 py-4 rounded-xl shadow-lg z-10">
                <p className="text-[10px] font-black tracking-[0.4em] uppercase text-black">
                  {siteConfig.nameDisplay} — EST. 2006
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* GIGANTIC GHOST QUOTE */}
        <div className="mt-40 lg:mt-64 text-center px-4">
          <p className="font-serif italic font-light text-black/80 leading-[1.1] tracking-tighter"
            style={{ fontSize: "clamp(40px, 10vw, 160px)" }}>
            &ldquo;Beauty is not a look. <br className="hidden md:block" /> It is a decision.&rdquo;
          </p>
        </div>
      </div>

      {/* Background Decorative Text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full overflow-hidden whitespace-nowrap opacity-[0.02] select-none pointer-events-none">
        <span className="text-[30vw] font-black tracking-tighter uppercase leading-none block">
          AGENCY AGENCY
        </span>
      </div>
    </section>
  );
}