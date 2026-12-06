"use client";

import { useRef } from "react";
import { useGSAP } from "@/hooks/useGSAP";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import HeritageSection from "@/components/sections/HeritageSection";
import PartnersSection from "@/components/sections/PartnersSection";
import ShopGallerySection from "@/components/sections/ShopGallerySection";
import ContactSection from "@/components/sections/ContactSection";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import StackPanel from "@/components/layout/StackPanel";

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);
  useGSAP(mainRef);

  return (
    <>
      <Navbar />
      <main ref={mainRef} className="flex-1">
        {/*
          The page is a length of cloth. Moving to each section is a tailoring step:
          the outgoing panel gathers aside while the next is laid over it and worked.
        */}
        <StackPanel recede>
          <HeroSection />
        </StackPanel>
        <StackPanel tool="tape" recede>
          <ServicesSection />
        </StackPanel>
        <StackPanel tool="needle" recede>
          <HeritageSection />
        </StackPanel>
        <StackPanel tool="iron" recede>
          <ShopGallerySection />
        </StackPanel>
        <StackPanel tool="machine" recede>
          <PartnersSection />
        </StackPanel>
        <StackPanel tool="scissors">
          <ContactSection />
        </StackPanel>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
