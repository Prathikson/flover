"use client";

import { useState, useEffect } from "react";
import LenisProvider from "@/app/components/layout/LenisProvider";
import Nav from "@/app/components/layout/Nav";
import Footer from "@/app/components/layout/Footer";
import Preloader from "@/app/components/ui/Preloader";
import CursorTrail from "@/app/components/ui/CursorTrail";
import HeroSection from "@/app/components/sections/HeroSection";
import SpotlightSection from "@/app/components/sections/SpotlightSection";
import TelescopeSection from "@/app/components/sections/TelescopeSection";
import ModelsSection from "@/app/components/sections/ModelsSection";
import StatsSection from "@/app/components/sections/StatsSection";
import ServicesSection from "@/app/components/sections/ServicesSection";
import GallerySection from "@/app/components/sections/GallerySection";
import AboutSection from "@/app/components/sections/AboutSection";
import ContactSection from "@/app/components/sections/ContactSection";
import TestimonialSection from "./components/sections/TestimonialSection";
import FAQSection from "./components/sections/FAQSection";

export default function Home() {
  const [loading,  setLoading]  = useState(true);
  const [visible,  setVisible]  = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
  window.onbeforeunload = function () {
    window.scrollTo(0, 0);
  };
  }, []);

  const onDone = () => {
    setLoading(false);
    document.body.style.overflow = "";
    requestAnimationFrame(() => setVisible(true));
  };

  return (
    <>
      {loading && <Preloader onComplete={onDone} />}

      <div style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease" }}>
        <LenisProvider>
          <CursorTrail />
          <Nav />
          <main>
            <HeroSection />
            <SpotlightSection />
            <ModelsSection />
            <StatsSection />
            <TelescopeSection />
            <ServicesSection />
            <GallerySection />
            <AboutSection />
            <TestimonialSection/>
            <FAQSection/>
            <ContactSection />
          </main>
          <Footer />
        </LenisProvider>
      </div>
    </>
  );
}
