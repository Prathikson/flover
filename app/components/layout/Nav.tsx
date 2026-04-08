"use client";

import { useEffect, useState, useRef, FormEvent } from "react";
import { siteConfig } from "@/lib/siteConfig";
import { sounds } from "@/lib/sounds";
import { gsap } from "gsap";
import Link from "next/link";
import { X, Menu, CheckCircle2 } from "lucide-react";

// --- Types ---
interface NavProps {
  onOpenMenu: () => void;
  onOpenModal: () => void;
  isScrolled: boolean;
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface InputProps {
  label: string;
  type?: string;
  placeholder?: string;
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed left-0 right-0 z-[100] transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
          isScrolled ? "top-4 px-6" : "top-0 px-0"
        }`}
      >
        <div 
          className={`mx-auto flex items-center justify-between transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
            isScrolled 
            ? "max-w-[1200px] bg-white/95 backdrop-blur-2xl border border-black/5 py-4 px-10 rounded-full shadow-2xl" 
            : "max-w-full bg-transparent py-10 px-12"
          }`}
        >
          {/* LOGO */}
          <Link href="/" className={`group flex items-center gap-2 transition-colors duration-500 ${!isScrolled ? "mix-blend-difference text-white" : "text-black"}`}>
            <span className="font-sans font-black text-2xl uppercase tracking-[0.4em]">
              {siteConfig.name}
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-10">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[11px] font-black uppercase tracking-[0.3em] transition-colors duration-300 ${
                  !isScrolled ? "mix-blend-difference text-white hover:opacity-50" : "text-zinc-400 hover:text-black"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* ACTION */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all active:scale-95 shadow-lg ${
                isScrolled ? "bg-black text-white hover:bg-zinc-800" : "bg-white text-black hover:bg-zinc-100"
              }`}
            >
              Join The Board
            </button>
            <button 
                onClick={() => setIsMenuOpen(true)}
                className={`p-2 md:hidden ${!isScrolled ? "text-white mix-blend-difference" : "text-black"}`}
            >
              <Menu strokeWidth={3} />
            </button>
          </div>
        </div>
      </header>

      {/* Conditionally render to reset internal states on mount/unmount */}
      {isMenuOpen && <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />}
      {isModalOpen && <JoinModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
    </>
  );
}

function JoinModal({ isOpen, onClose }: ModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const formContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only handle animation here. isSubmitted is already false because component just mounted.
    const ctx = gsap.context(() => {
      gsap.fromTo(modalRef.current, 
        { opacity: 0, y: 50, scale: 0.95 }, 
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "expo.out" }
      );
    });
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (typeof sounds !== "undefined") sounds.click();

    gsap.to(formContainerRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.5,
        ease: "power3.inOut",
        onComplete: () => {
            setIsSubmitted(true);
            // Staggered Success Reveal
            setTimeout(() => {
                gsap.fromTo(".success-content", 
                    { opacity: 0, scale: 0.9, y: 20 }, 
                    { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: "back.out(1.7)" }
                );
            }, 50);
        }
    });
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4">
      <div 
        ref={modalRef} 
        className="bg-white w-full max-w-2xl rounded-[40px] p-8 md:p-16 relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
      >
        <button 
            onClick={onClose} 
            className="absolute top-8 right-8 text-zinc-300 hover:text-black transition-colors z-50"
        >
            <X size={32} strokeWidth={1.5} />
        </button>
        
        {!isSubmitted ? (
            <div ref={formContainerRef} className="relative z-10">
                <div className="mb-12">
                    <h2 className="font-serif italic text-5xl md:text-7xl text-zinc-900 mb-3 tracking-tighter">
                        Representation
                    </h2>
                    <p className="text-[10px] font-black tracking-[0.5em] uppercase text-zinc-400">
                        Global Talent Submission
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
                    <FormInput label="First Name" />
                    <FormInput label="Last Name" />
                    <FormInput label="Date of Birth" placeholder="DD / MM / YYYY" />
                    <FormInput label="Email" type="email" />
                    <FormInput label="Phone" type="tel" />
                    <SexSelect />

                    <div className="md:col-span-2 mt-6">
                        <button 
                            type="submit" 
                            className="w-full bg-black text-white py-6 rounded-2xl font-black uppercase tracking-[0.4em] text-[12px] hover:bg-zinc-800 transition-all active:scale-[0.98] shadow-2xl"
                        >
                            Submit Application
                        </button>
                    </div>
                </form>
            </div>
        ) : (
            <div className="success-content flex flex-col items-center text-center py-12">
                <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center mb-10 shadow-2xl">
                    <CheckCircle2 size={48} strokeWidth={1.5} className="text-white" />
                </div>
                <h2 className="font-serif italic text-5xl md:text-6xl text-zinc-900 mb-6 tracking-tighter">
                    Received.
                </h2>
                <p className="text-zinc-500 max-w-sm leading-relaxed mb-10 font-medium">
                    Your application has been logged. Our scouting team will review your portfolio and contact you within 14 business days.
                </p>
                <button 
                    onClick={onClose} 
                    className="bg-zinc-100 text-black px-12 py-5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-zinc-200 transition-colors"
                >
                    Close
                </button>
            </div>
        )}
      </div>
    </div>
  );
}

const FormInput = ({ label, type = "text", placeholder = "" }: InputProps) => (
    <div className="flex flex-col gap-3 border-b-2 border-zinc-100 focus-within:border-black transition-all pb-3">
        <label className="text-[9px] font-black tracking-widest uppercase text-zinc-400">{label}</label>
        <input 
            required 
            type={type} 
            placeholder={placeholder} 
            className="bg-transparent outline-none text-zinc-900 font-bold text-xl placeholder:text-zinc-200" 
        />
    </div>
);

const SexSelect = () => (
    <div className="flex flex-col gap-4">
        <label className="text-[9px] font-black tracking-widest uppercase text-zinc-400">Sex</label>
        <div className="flex gap-10">
            {["Male", "Female"].map(s => (
                <label key={s} className="flex items-center gap-3 cursor-pointer group">
                    <input required type="radio" name="sex" className="hidden peer" />
                    <div className="w-6 h-6 rounded-full border-2 border-zinc-200 peer-checked:border-black peer-checked:border-[7px] transition-all" />
                    <span className="text-sm font-black uppercase tracking-widest text-zinc-400 peer-checked:text-black transition-colors">{s}</span>
                </label>
            ))}
        </div>
    </div>
);

function MobileMenu({ isOpen, onClose }: ModalProps) {
    const ref = useRef<HTMLDivElement>(null);
    
    useEffect(() => { 
        if (isOpen) {
            gsap.to(ref.current, { x: 0, duration: 0.8, ease: "expo.inOut" });
        }
    }, [isOpen]);

    return (
        <div ref={ref} className="fixed inset-0 z-[200] bg-zinc-950 translate-x-full flex flex-col p-12 justify-center">
            <button onClick={onClose} className="absolute top-12 right-12 text-white"><X size={48} strokeWidth={1} /></button>
            <div className="flex flex-col gap-4">
                {siteConfig.navLinks.map((l) => (
                    <Link key={l.label} href={l.href} onClick={onClose} className="text-white text-6xl md:text-8xl font-serif italic tracking-tighter hover:text-zinc-500 transition-colors">
                        {l.label}
                    </Link>
                ))}
            </div>
        </div>
    );
}