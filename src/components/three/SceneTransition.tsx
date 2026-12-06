"use client";

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import dynamic from "next/dynamic";

// WebGL scenes load only in the browser, and only when they get close to view.
const ScissorScene = dynamic(() => import("./ScissorScene"), { ssr: false });
const NeedleScene = dynamic(() => import("./NeedleScene"), { ssr: false });
const MachineScene = dynamic(() => import("./MachineScene"), { ssr: false });
const IronScene = dynamic(() => import("./IronScene"), { ssr: false });
const TapeScene = dynamic(() => import("./TapeScene"), { ssr: false });

export type TransitionType = "scissors" | "needle" | "iron" | "machine" | "tape";

// Strip height: 200px on phones up to 280px on large screens, centred on the section edge.
const EDGE_H = "clamp(200px, 30vh, 280px)";
const EDGE_STYLE: CSSProperties = {
  position: "absolute",
  left: 0,
  right: 0,
  top: `calc(${EDGE_H} / -2)`,
  height: EDGE_H,
  zIndex: 20,
  pointerEvents: "none",
};

interface SceneTransitionProps {
  type: TransitionType;
  progressRef: RefObject<number>;
  invalidateRef: RefObject<(() => void) | null>;
}

/**
 * A transparent 3D strip straddling the leading edge of an incoming section.
 * The tool inside (shears, needle, iron, machine or tape) works along that edge while the
 * section slides up over the previous one.
 */
export default function SceneTransition({ type, progressRef, invalidateRef }: SceneTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Load the scene a little before it is needed, but only render while it is on screen.
    const preload = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setMounted(true); // mount once, keep mounted
      },
      { rootMargin: "60% 0px" }
    );
    const visible = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    preload.observe(el);
    visible.observe(el);
    return () => {
      preload.disconnect();
      visible.disconnect();
    };
  }, []);

  const Scene = {
    scissors: ScissorScene,
    needle: NeedleScene,
    iron: IronScene,
    machine: MachineScene,
    tape: TapeScene,
  }[type];

  return (
    <div ref={ref} style={EDGE_STYLE} className="edge-tool" aria-hidden="true">
      {mounted && <Scene progressRef={progressRef} active={active} invalidateRef={invalidateRef} />}
    </div>
  );
}
