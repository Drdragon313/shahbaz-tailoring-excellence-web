"use client";

import { useRef } from "react";
import { useGSAP } from "@/hooks/useGSAP";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import HeritageSection from "@/components/sections/HeritageSection";
import PartnersSection from "@/components/sections/PartnersSection";
import ContactSection from "@/components/sections/ContactSection";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import SceneTransition from "@/components/three/SceneTransition";

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);
  useGSAP(mainRef);

  return (
    <>
      <Navbar />
      <main ref={mainRef} className="flex-1">
        <HeroSection />
        <SceneTransition type="scissors" />
        <ServicesSection />
        <SceneTransition type="needle" />
        <HeritageSection />
        <SceneTransition type="machine" />
        <PartnersSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
