"use client";
import { useState } from "react";
import { sounds } from "@/lib/sounds";

const FAQS = [
  { q: "How do I join the agency?", a: "We accept digital submissions through our portal. Please provide clear headshots and full-length natural polaroids without makeup." },
  { q: "What are the minimum requirements?", a: "Consistency and presence are key. While industry standards exist, we focus on unique features and a professional mindset." },
  { q: "Do you represent international talent?", a: "Yes, with offices in NYC, Paris, and London, we provide global management for our roster." },
  { q: "What is the membership process?", a: "Once reviewed, selected talent undergoes a developmental phase including portfolio building and runway training." }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    sounds.click();
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="py-40 px-6 md:px-14 bg-white">
      <div className="max-w-[1440px] mx-auto">
        <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-ink/30 mb-20 text-center">Inquiry & Knowledge</p>
        
        <div className="flex flex-col">
          {FAQS.map((faq, i) => (
            <div 
              key={i} 
              className={`faq-line group cursor-pointer ${openIndex === i ? 'active' : ''}`}
              onClick={() => toggle(i)}
              onMouseEnter={() => sounds.hover()}
            >
              <div className="flex items-center justify-between gap-10">
                <h3 className="font-sans font-light text-3xl md:text-5xl lg:text-6xl text-ink/90">
                  {faq.q}
                </h3>
                <div className="faq-plus">
                  <div className="absolute w-full h-[1px] bg-ink"></div>
                  <div className="absolute h-full w-[1px] bg-ink"></div>
                </div>
              </div>
              <div className="faq-answer">
                <p className="font-sans font-light text-lg md:text-xl text-ink/50 max-w-2xl leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}