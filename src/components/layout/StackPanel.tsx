"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import SceneTransition, { type TransitionType } from "@/components/three/SceneTransition";

const layer = (extra: CSSProperties): CSSProperties => ({
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  ...extra,
});

// Darkens the outgoing section as it sinks back.
const SHADE_STYLE = layer({ zIndex: 42, background: "#05070d", opacity: 0 });

interface StackPanelProps {
  children: ReactNode;
  /** This section holds still and sinks back in 3D while the next one slides over it. */
  recede?: boolean;
  /** This section slides up over the previous one, with a tailoring tool working along its edge. */
  tool?: TransitionType;
}

/**
 * Section-to-section transition. Each section is a panel of cloth.
 * The outgoing panel is pinned and sinks back into depth; the incoming panel
 * is laid over it while a tailoring tool works its leading edge: measured,
 * stitched, pressed, sewn or cut.
 */
export default function StackPanel({ children, recede = false, tool }: StackPanelProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  // Edge tool progress, written by ScrollTrigger and read in the render loop (no React re-renders).
  const progressRef = useRef(0);
  // Set by the 3D scene: asks it to draw one more frame (it renders on demand only).
  const invalidateRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const body = bodyRef.current;
    if (!outer || !body) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      progressRef.current = 1; // finished state, no motion
      return;
    }

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        if (tool) {
          // Drives the edge tool. Nothing on the page repaints; the 3D canvas redraws on demand.
          ScrollTrigger.create({
            trigger: outer,
            start: "top bottom",
            end: "top top",
            onUpdate: (self) => {
              progressRef.current = self.progress;
              invalidateRef.current?.();
            },
          });
        }

        if (recede) {
          // One trigger pins the section and drives its sink-back, so both stay in step.
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: outer,
              start: "bottom bottom",
              end: () => `+=${window.innerHeight}`,
              pin: true,
              pinSpacing: false,
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          });
          // Tilt back and shrink around the middle of what is on screen.
          tl.fromTo(
            body,
            { scale: 1, rotationX: 0, y: 0, transformPerspective: 1300 },
            {
              scale: 0.86,
              rotationX: 11,
              y: () => -window.innerHeight * 0.04,
              transformPerspective: 1300,
              transformOrigin: () => `50% ${outer.offsetHeight - window.innerHeight / 2}px`,
              ease: "sine.out",
            },
            0
          );
          if (shadeRef.current) {
            tl.fromTo(shadeRef.current, { opacity: 0 }, { opacity: 0.6, ease: "sine.in" }, 0);
          }
        }
      }, outer);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [recede, tool]);

  // Layout lives inline so the transition never depends on a stylesheet being up to date.
  const outerStyle: CSSProperties = { position: "relative", zIndex: tool ? 10 : undefined };
  const bodyStyle: CSSProperties = {
    position: "relative",
    overflow: tool ? "clip" : undefined,
    boxShadow: tool ? "0 -28px 70px rgba(0, 0, 0, 0.55)" : undefined,
  };

  return (
    <div
      ref={outerRef}
      style={outerStyle}
      className={`stack-panel${tool ? " stack-incoming" : ""}${recede ? " stack-recede" : ""}`}
    >
      <div ref={bodyRef} style={bodyStyle} className="stack-body">
        {children}
        {recede && (
          <div ref={shadeRef} style={SHADE_STYLE} className="stack-shade" aria-hidden="true" />
        )}
      </div>
      {tool && <SceneTransition type={tool} progressRef={progressRef} invalidateRef={invalidateRef} />}
    </div>
  );
}
