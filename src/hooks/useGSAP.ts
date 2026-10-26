"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Registers GSAP ScrollTrigger-based reveal animations
 * for all elements with `data-animate` attribute.
 */
export function useGSAP(containerRef: RefObject<HTMLDivElement | null>) {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const loadGSAP = async () => {
      const gsapModule = await import("gsap");
      const scrollModule = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.default;
      const ScrollTrigger = scrollModule.ScrollTrigger;

      gsap.registerPlugin(ScrollTrigger);

      const container = containerRef.current;
      if (!container) return;

      // Animate all elements with data-animate attribute
      const elements = container.querySelectorAll("[data-animate]");

      elements.forEach((el) => {
        const direction = el.getAttribute("data-animate") || "up";
        const delay = parseFloat(el.getAttribute("data-delay") || "0");

        const fromVars: Record<string, number> = { opacity: 0 };
        if (direction === "up") fromVars.y = 60;
        if (direction === "down") fromVars.y = -60;
        if (direction === "left") fromVars.x = -60;
        if (direction === "right") fromVars.x = 60;

        gsap.from(el, {
          ...fromVars,
          duration: 0.8,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      });
    };

    loadGSAP();
  }, [containerRef]);
}
