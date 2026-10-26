"use client";

import { useCountUp } from "@/hooks/useCountUp";

interface StatCounterProps {
  target: number;
  suffix?: string;
  label: string;
}

export default function StatCounter({ target, suffix = "+", label }: StatCounterProps) {
  const { count, ref } = useCountUp(target);

  return (
    <div ref={ref} className="text-center">
      <div className="font-[family-name:var(--font-heading)] text-5xl md:text-6xl font-bold text-gold-gradient">
        {count}
        {suffix}
      </div>
      <p className="text-text-cream mt-2 text-sm md:text-base">{label}</p>
    </div>
  );
}
