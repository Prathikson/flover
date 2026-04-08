"use client";
import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { sounds } from "@/lib/sounds";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FAQS = [
  { q: "How do I join the agency?", a: "We accept digital submissions through our portal. Please provide clear headshots and full-length natural polaroids without makeup. Our scouting team reviews submissions weekly." },
  { q: "What are the requirements?", a: "Consistency and presence are key. While industry standards exist, we focus on unique features, a professional mindset, and the potential to scale globally." },
  { q: "Do you represent international talent?", a: "Yes. With strategic partners in NYC, Paris, and London, we provide comprehensive global management for our elite roster." },
  { q: "What is the development process?", a: "Selected talent undergoes a tailored developmental phase, including editorial portfolio building, runway coaching, and brand positioning." }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".faq-item", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        }
      });
    });
    return () => ctx.revert();
  }, []);

  const toggle = (i: number) => {
    if (typeof sounds !== "undefined") sounds.click();
    
    const isOpening = openIndex !== i;
    const currentItem = itemsRef.current[i];
    
    // Safety check: ensure the item exists before querying
    if (!currentItem) return;

    const currentContent = currentItem.querySelector(".faq-content");
    const currentIconVertical = currentItem.querySelector(".icon-v");
    const currentIconHorizontal = currentItem.querySelector(".icon-h");
    
    // Handle Closing Previous
    if (openIndex !== null && openIndex !== i) {
      const prevItem = itemsRef.current[openIndex];
      if (prevItem) {
        const pContent = prevItem.querySelector(".faq-content");
        const pIconV = prevItem.querySelector(".icon-v");
        const pIconH = prevItem.querySelector(".icon-h");
        
        if (pContent) gsap.to(pContent, { height: 0, opacity: 0, duration: 0.5, ease: "power4.inOut" });
        if (pIconV) gsap.to(pIconV, { rotation: 0, duration: 0.6, ease: "expo.inOut" });
        if (pIconH) gsap.to(pIconH, { rotation: 90, duration: 0.6, ease: "expo.inOut" });
      }
    }

    // Toggle Current Item
    if (isOpening) {
      if (currentContent) gsap.to(currentContent, { height: "auto", opacity: 1, duration: 0.6, ease: "power4.out" });
      if (currentIconVertical) gsap.to(currentIconVertical, { rotation: 45, duration: 0.6, ease: "expo.inOut" });
      if (currentIconHorizontal) gsap.to(currentIconHorizontal, { rotation: 135, duration: 0.6, ease: "expo.inOut" });
      setOpenIndex(i);
    } else {
      if (currentContent) gsap.to(currentContent, { height: 0, opacity: 0, duration: 0.5, ease: "power4.inOut" });
      if (currentIconVertical) gsap.to(currentIconVertical, { rotation: 0, duration: 0.6, ease: "expo.inOut" });
      if (currentIconHorizontal) gsap.to(currentIconHorizontal, { rotation: 90, duration: 0.6, ease: "expo.inOut" });
      setOpenIndex(null);
    }
  };

  return (
    <section ref={sectionRef} className="py-20 md:py-40 px-6 md:px-14 bg-[#FBFBFB]">
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-12 md:mb-20">
            <span className="text-[10px] font-black tracking-[0.5em] uppercase text-zinc-400 block mb-4">
              Information
            </span>
            <h2 className="text-4xl md:text-7xl font-serif italic tracking-tight text-zinc-900">
              The Agency Brief
            </h2>
        </div>
        
        <div className="border-t border-zinc-200">
          {FAQS.map((faq, i) => (
            <div 
              key={i} 
              // FIX: Wrapped assignment in braces so it returns void
              ref={(el) => { itemsRef.current[i] = el; }}
              className="faq-item border-b border-zinc-200"
            >
              <div 
                className="flex items-center justify-between py-7 md:py-10 cursor-pointer group"
                onClick={() => toggle(i)}
                onMouseEnter={() => typeof sounds !== "undefined" && sounds.hover()}
              >
                <div className="flex items-start gap-4 md:gap-8 pr-4">
                  <span className="text-[10px] md:text-xs font-sans font-bold text-zinc-400 mt-2 md:mt-4">0{i + 1}</span>
                  <h3 className={`font-serif text-xl md:text-4xl lg:text-5xl transition-colors duration-500 font-medium ${openIndex === i ? 'text-zinc-900' : 'text-zinc-500 group-hover:text-zinc-800'}`}>
                    {faq.q}
                  </h3>
                </div>
                
                <div className="relative w-5 h-5 md:w-6 md:h-6 flex-shrink-0">
                  <div className="icon-v absolute top-1/2 left-0 w-full h-[1.5px] bg-zinc-900" />
                  <div className="icon-h absolute top-1/2 left-0 w-full h-[1.5px] bg-zinc-900 rotate-90" />
                </div>
              </div>

              <div className="faq-content h-0 opacity-0 overflow-hidden">
                <div className="pb-8 md:pb-12 pl-8 md:pl-20 max-w-2xl">
                  <p className="font-sans font-medium text-base md:text-lg text-zinc-500 leading-relaxed italic">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}