"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { ClientPartner } from "@/types";

interface ClientLogoProps {
  partner: ClientPartner;
  index: number;
}

export default function ClientLogo({ partner, index }: ClientLogoProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
      className="glass-card gold-hover-glow p-6 md:p-8 flex flex-col items-center justify-center gap-4 cursor-default"
    >
      <div className="relative w-24 h-24 md:w-28 md:h-28 p-3 rounded-[16px] bg-white/[0.08] border border-accent-gold/20 flex items-center justify-center shadow-inner group-hover:border-accent-gold/50 transition-colors">
        <div className="relative w-full h-full">
          <Image
            src={partner.logoSrc}
            alt={partner.name}
            fill
            className="object-contain filter drop-shadow-md"
            sizes="(max-width: 768px) 96px, 112px"
          />
        </div>
      </div>
      <p className="text-text-cream text-sm md:text-base font-medium text-center">
        {partner.name}
      </p>
      {partner.years && (
        <span className="px-3 py-1 rounded-[16px] bg-accent-gold/10 text-accent-gold text-xs font-bold border border-accent-gold/20">
          {partner.years} Years
        </span>
      )}
    </motion.div>
  );
}
