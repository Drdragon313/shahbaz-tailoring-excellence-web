"use client";

import { useRef, useState, useEffect, Suspense } from "react";
import dynamic from "next/dynamic";

// Dynamically import the 3D scenes to avoid SSR issues
const ScissorScene = dynamic(() => import("./ScissorScene"), { ssr: false });
const NeedleScene = dynamic(() => import("./NeedleScene"), { ssr: false });
const MachineScene = dynamic(() => import("./MachineScene"), { ssr: false });

interface SceneTransitionProps {
  type: "scissors" | "needle" | "machine";
}

export default function SceneTransition({ type }: SceneTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const loadGSAP = async () => {
      const gsapModule = await import("gsap");
      const scrollModule = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.default;
      const ScrollTrigger = scrollModule.ScrollTrigger;

      gsap.registerPlugin(ScrollTrigger);

      ScrollTrigger.create({
        trigger: el,
        start: "top 80%",
        end: "bottom 20%",
        onUpdate: (self) => {
          setProgress(self.progress);
        },
        onEnter: () => setIsVisible(true),
        onLeave: () => setIsVisible(false),
        onEnterBack: () => setIsVisible(true),
        onLeaveBack: () => setIsVisible(false),
      });
    };

    loadGSAP();
  }, []);

  const SceneComponent = {
    scissors: ScissorScene,
    needle: NeedleScene,
    machine: MachineScene,
  }[type];

  return (
    <div ref={containerRef} className="scene-container">
      {isVisible && (
        <Suspense fallback={null}>
          <SceneComponent progress={progress} />
        </Suspense>
      )}
    </div>
  );
}
