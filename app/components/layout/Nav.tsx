"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/siteConfig";
import { sounds } from "@/lib/sounds";
import { gsap } from "gsap";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      if (scrollPos > 50 && !isScrolled) setIsScrolled(true);
      if (scrollPos <= 50 && isScrolled) setIsScrolled(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isScrolled]);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    sounds.click();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header 
      className={`fixed left-0 right-0 z-[100] transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${
        isScrolled 
        ? "top-6 px-6" 
        : "top-0 px-0"
      }`}
    >
      <div 
        className={`mx-auto flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${
          isScrolled 
          ? "max-w-[1100px] bg-white/80 backdrop-blur-xl border border-black/5 py-3 px-10 rounded-[20px] shadow-xl" 
          : "max-w-full bg-transparent py-8 px-12 border-b border-black/[0.03]"
        }`}
      >
        {/* Logo - Medium Weight for presence */}
        <Link 
          href="/" 
          onMouseEnter={() => sounds.hover()}
          className="group flex items-center gap-2"
        >
          <span className="font-sans font-medium text-xl uppercase tracking-[0.3em] transition-tracking duration-500 group-hover:tracking-[0.4em]">
            {siteConfig.name}
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-12">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              onMouseEnter={() => sounds.hover()}
              className="relative text-[10px] font-medium uppercase tracking-[0.2em] text-ink/40 hover:text-ink transition-colors duration-300 group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-ink transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Call to Action */}
        <div className="flex items-center gap-6">
          <button 
            onMouseEnter={() => sounds.hover()}
            onClick={() => sounds.click()}
            className="hidden sm:block text-[9px] uppercase tracking-widest font-bold text-ink/80 hover:text-ink transition-colors"
          >
            Inquiry
          </button>
          <button 
            onMouseEnter={() => sounds.hover()}
            onClick={() => sounds.click()}
            className="px-6 py-2.5 rounded-lg bg-ink text-white text-[9px] uppercase tracking-widest font-bold transition-transform hover:scale-105 active:scale-95"
          >
            Join
          </button>
        </div>
      </div>
    </header>
  );
}