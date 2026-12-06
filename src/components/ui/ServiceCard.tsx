"use client";

import { motion } from "framer-motion";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import IconBadge from "@/components/ui/IconBadge";
import type { ServiceItem } from "@/types";

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="glass-card gold-hover-glow p-8 flex flex-col items-center text-center group cursor-default"
    >
      <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
        <IconBadge icon={service.icon} size="lg" />
      </div>
      <h3 className="font-[family-name:var(--font-heading)] text-xl md:text-2xl font-semibold text-accent-gold-light mb-4">
        {service.title}
      </h3>
      <p className="text-text-cream leading-relaxed text-sm md:text-base">
        {service.description}
      </p>
      <div className="mt-6 w-12 h-[1px] bg-accent-gold/30 group-hover:w-20 group-hover:bg-accent-gold transition-all duration-500" />
      
      <a
        href={`https://wa.me/923165376708?text=Hello%20Shahbaz%20Tailoring!%20I%20would%20like%20to%20inquire%20about%20${encodeURIComponent(service.title)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 text-xs uppercase tracking-widest text-accent-gold/80 group-hover:text-accent-gold font-semibold flex items-center gap-1.5 transition-colors"
      >
        Inquire Service
        <ArrowForwardRounded className="transition-transform group-hover:translate-x-1" sx={{ fontSize: 14 }} />
      </a>
    </motion.div>
  );
}
