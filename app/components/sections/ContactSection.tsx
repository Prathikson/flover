"use client";
import { useState } from "react";
import { siteConfig } from "@/lib/siteConfig";
import { sounds } from "@/lib/sounds";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-40 px-6 md:px-14 bg-white border-t border-black/[0.03]">
      <div className="max-w-[1440px] mx-auto grid md:grid-cols-2 gap-24">
        <div>
          <h2 className="text-7xl md:text-[120px] font-light leading-none mb-12">
            Let&apos;s <br /> <span className="serif-italic text-black">Create.</span>
          </h2>
          <div className="space-y-10">
            <div>
              <p className="text-[9px] tracking-widest uppercase text-ink/30 mb-2">Inquiries</p>
              <a href={`mailto:${siteConfig.email}`} onMouseEnter={() => sounds.hover()} className="text-xl font-light hover:text-accent transition-colors">{siteConfig.email}</a>
            </div>
            <div>
              <p className="text-[9px] tracking-widest uppercase text-ink/30 mb-2">Location</p>
              <p className="text-xl font-light">{siteConfig.location}</p>
            </div>
          </div>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); sounds.preloaderDone(); }} className="space-y-12">
          <input type="text" placeholder="Full Name" className="w-full bg-transparent border-b border-black/10 py-6 outline-none focus:border-black transition-colors font-light" />
          <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-black/10 py-6 outline-none focus:border-black transition-colors font-light" />
          <textarea placeholder="Tell us about your project..." rows={4} className="w-full bg-transparent border-b border-black/10 py-6 outline-none focus:border-black transition-colors font-light resize-none" />
          <button type="submit" onMouseEnter={() => sounds.hover()} className="w-full py-6 bg-ink text-white uppercase tracking-widest text-[10px] font-bold hover:bg-amber-500 transition-colors">
            {submitted ? "Message Sent" : "Send Inquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}