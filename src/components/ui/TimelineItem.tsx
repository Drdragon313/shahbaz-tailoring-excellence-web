"use client";

import { motion } from "framer-motion";
import type { TimelineEvent } from "@/types";

interface TimelineItemProps {
  event: TimelineEvent;
  index: number;
}

export default function TimelineItem({ event, index }: TimelineItemProps) {
  const isLeft = event.align === "left";

  return (
    <div className={`flex items-center gap-4 md:gap-8 w-full ${isLeft ? "md:flex-row-reverse" : ""}`}>
      {/* Content card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? 60 : -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
        className={`glass-card gold-hover-glow p-6 md:p-8 flex-1 ${isLeft ? "md:text-right" : ""}`}
      >
        <span className="inline-block px-4 py-1 rounded-[16px] bg-accent-gold/10 text-accent-gold text-sm font-semibold mb-3 border border-accent-gold/20">
          {event.year}
        </span>
        <h3 className="font-[family-name:var(--font-heading)] text-xl md:text-2xl font-semibold text-accent-gold-light mb-3">
          {event.title}
        </h3>
        <p className="text-text-cream leading-relaxed text-sm md:text-base">
          {event.description}
        </p>
      </motion.div>

      {/* Timeline dot */}
      <div className="hidden md:flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
          className="w-4 h-4 rounded-full bg-accent-gold shadow-[0_0_12px_rgba(201,169,110,0.4)]"
        />
      </div>

      {/* Spacer for opposite side */}
      <div className="hidden md:block flex-1" />
    </div>
  );
}
