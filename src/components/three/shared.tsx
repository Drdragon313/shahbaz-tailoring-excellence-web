"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

export interface SceneProps {
  /** Raw scroll progress 0..1, written by ScrollTrigger without React re-renders. */
  progressRef: RefObject<number>;
  /** Pause rendering while the edge is off screen. */
  active: boolean;
  /** Filled in by the scene: call it to draw one more frame. */
  invalidateRef: RefObject<(() => void) | null>;
}

export const PAGE = {
  gold: "#c9a96e",
  goldLight: "#e0c992",
  thread: "#e3bf6a",
};

/**
 * Damped copy of the scroll progress. Scroll events arrive in bursts;
 * easing toward them every frame keeps motion fluid.
 */
export function useSmoothProgress(progressRef: RefObject<number>, lambda = 7) {
  const value = useRef<number | null>(null);
  useFrame((state, dt) => {
    const target = progressRef.current ?? 0;
    value.current =
      value.current === null
        ? target
        : THREE.MathUtils.damp(value.current, target, lambda, Math.min(dt, 0.1));
    // Rendering is on demand: keep asking for frames only until the easing settles.
    if (Math.abs(value.current - target) > 0.0005) state.invalidate();
    else value.current = target;
  });
  return value;
}

/** Hands the canvas's `invalidate` to the scroll handler, and draws a frame when shown. */
function DemandBridge({
  invalidateRef,
  active,
}: {
  invalidateRef: RefObject<(() => void) | null>;
  active: boolean;
}) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const ref = invalidateRef as { current: (() => void) | null };
    ref.current = invalidate;
    return () => {
      ref.current = null;
    };
  }, [invalidate, invalidateRef]);
  useEffect(() => {
    if (active) invalidate();
  }, [active, invalidate]);
  return null;
}

/**
 * Updates a fat line (Line2) in place. LineGeometry.setPositions allocates new
 * GPU buffers on every call; this rewrites the existing ones instead.
 */
export function updateLinePositions(geometry: THREE.BufferGeometry, points: Float32Array) {
  const attr = geometry.getAttribute("instanceStart") as THREE.InterleavedBufferAttribute | undefined;
  if (!attr) return;
  const buffer = attr.data;
  const arr = buffer.array as Float32Array;
  const segments = Math.min(points.length / 3 - 1, arr.length / 6);
  for (let i = 0; i < segments; i++) {
    arr[i * 6] = points[i * 3];
    arr[i * 6 + 1] = points[i * 3 + 1];
    arr[i * 6 + 2] = points[i * 3 + 2];
    arr[i * 6 + 3] = points[i * 3 + 3];
    arr[i * 6 + 4] = points[i * 3 + 4];
    arr[i * 6 + 5] = points[i * 3 + 5];
  }
  buffer.needsUpdate = true;
  geometry.computeBoundingSphere();
}

/** Remaps t from [a, b] to [0, 1], clamped. */
export const range = (t: number, a: number, b: number) =>
  THREE.MathUtils.clamp((t - a) / (b - a), 0, 1);

export const easeInOut = (t: number) => t * t * (3 - 2 * t);

export function useMetalMaterials() {
  return useMemo(
    () => ({
      steel: new THREE.MeshStandardMaterial({ color: "#c9cfd9", metalness: 1, roughness: 0.2 }),
      brushed: new THREE.MeshStandardMaterial({ color: "#aeb4bf", metalness: 1, roughness: 0.34 }),
      brass: new THREE.MeshStandardMaterial({ color: "#d6b26e", metalness: 1, roughness: 0.22 }),
      // Standard (not physical/clearcoat) shading: far cheaper per pixel, near-identical gloss here.
      enamel: new THREE.MeshStandardMaterial({ color: "#1b2030", metalness: 0.3, roughness: 0.22 }),
      thread: new THREE.MeshStandardMaterial({
        color: PAGE.thread,
        metalness: 0.4,
        roughness: 0.4,
        emissive: "#5a4210",
        emissiveIntensity: 0.35,
      }),
    }),
    []
  );
}

/**
 * Invisible plane at z = 0 that only writes depth. It stands in for the page
 * surface so a needle passing "through the cloth" disappears behind it.
 */
export function PageSurface() {
  return (
    <mesh renderOrder={-1}>
      <planeGeometry args={[200, 200]} />
      <meshBasicMaterial colorWrite={false} />
    </mesh>
  );
}

/** Studio lighting plus a file-free environment so metal has real reflections. */
function StudioLighting() {
  return (
    <>
      <ambientLight intensity={0.5} color="#dfe6ff" />
      <directionalLight position={[3, 6, 6]} intensity={1.5} color="#fff1d6" />
      <directionalLight position={[-6, 2, 3]} intensity={0.45} color="#8fa9ff" />
      {/* Thin light strips over a dark room give polished metal crisp highlights, not a white glare. */}
      <Environment resolution={128} frames={1}>
        <color attach="background" args={["#05070d"]} />
        <Lightformer form="rect" intensity={2.6} color="#fff3df" position={[0, 5, 3]} scale={[12, 0.5, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#fff3df" position={[0, 3, 5]} scale={[10, 0.3, 1]} />
        <Lightformer form="rect" intensity={1.1} color="#9db5ff" position={[-7, 1, 2]} scale={[0.6, 8, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#ffd690" position={[7, 1, 2]} scale={[0.6, 7, 1]} />
        <Lightformer form="rect" intensity={0.6} color="#ffffff" position={[0, -4, 4]} scale={[8, 0.4, 1]} />
      </Environment>
    </>
  );
}

/**
 * Transparent canvas shared by all edge tools: fades in once the GPU is ready.
 * It draws only when asked (scroll movement, easing) and never while off screen.
 */
export function SceneShell({
  active,
  invalidateRef,
  camera,
  children,
}: {
  active: boolean;
  invalidateRef: RefObject<(() => void) | null>;
  camera: { position: [number, number, number]; fov: number };
  children: ReactNode;
}) {
  const [ready, setReady] = useState(false);
  return (
    <div
      style={{ position: "absolute", inset: 0, opacity: ready ? 1 : 0, transition: "opacity 700ms ease" }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={camera}
        frameloop={active ? "demand" : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={() => setReady(true)}
      >
        <DemandBridge invalidateRef={invalidateRef} active={active} />
        <StudioLighting />
        {children}
      </Canvas>
    </div>
  );
}
