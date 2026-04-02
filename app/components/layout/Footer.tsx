"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/lib/siteConfig";
import { sounds } from "@/lib/sounds";

export default function Footer() {
  const nameRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(nameRef.current, {
      yPercent: 30, opacity: 0, duration: 1.5, ease: "power3.out",
      scrollTrigger: { trigger: nameRef.current, start: "top 95%" }
    });
  }, []);

  return (
    <footer className="bg-ink min-h-screen flex flex-col justify-between pt-40 pb-12 px-6 md:px-14 overflow-hidden rounded-t-3xl">
      <div ref={nameRef} className="w-full text-center">
        <h2 className="text-[22vw] font-sans font-bold tracking-tighter text-white/[0.03] uppercase leading-none select-none">
          {siteConfig.name}
        </h2>
      </div>

      <div className="max-w-[1440px] w-full mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-20 mb-32">
          {["Sitemap", "Contact", "Offices", "Social"].map((title, i) => (
            <div key={title}>
              <p className="text-[10px] tracking-[0.4em] uppercase text-white/20 mb-8 font-bold">{title}</p>
              <ul className="space-y-4">
                <li><a href="#" onMouseEnter={() => sounds.hover()} className="text-white/40 hover:text-white transition-colors text-sm font-light">Link {i}</a></li>
                <li><a href="#" onMouseEnter={() => sounds.hover()} className="text-white/40 hover:text-white transition-colors text-sm font-light">Perspective</a></li>
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] uppercase tracking-widest text-white/20">© {new Date().getFullYear()} {siteConfig.nameDisplay} Management</p>
          <div className="flex gap-10">
            {siteConfig.footer.legalLinks.map(link => (
              <a key={link.label} href={link.href} className="text-[9px] uppercase tracking-widest text-white/20 hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}