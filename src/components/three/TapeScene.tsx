"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  SceneShell,
  easeInOut,
  range,
  useMetalMaterials,
  useSmoothProgress,
  type SceneProps,
} from "./shared";

/*
 * Hero to Services.
 * A tailor's tape measure unrolls from its case along the services panel's
 * leading edge, its tip hook running out to the far side: measured to fit.
 */

const TAPE_W = 0.2; // tape width in scene units
const UNIT = 0.5; // scene units per printed "inch"

/** One printed inch of tape: champagne gold with navy ticks and a number slot. */
function createTapeTexture() {
  const w = 256;
  const h = 64;
  const c = document.createElement("canvas");
  c.width = w * 10;
  c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#dcc489";
  ctx.fillRect(0, 0, c.width, h);
  // Fine woven-tape grain
  ctx.fillStyle = "rgba(120,90,30,0.12)";
  for (let y = 0; y < h; y += 3) ctx.fillRect(0, y, c.width, 1);
  ctx.fillStyle = "#1a2240";
  for (let inch = 0; inch < 10; inch++) {
    const x0 = inch * w;
    for (let k = 0; k < 8; k++) {
      const x = x0 + (k * w) / 8;
      const len = k === 0 ? h * 0.55 : k === 4 ? h * 0.38 : k % 2 === 0 ? h * 0.26 : h * 0.16;
      ctx.fillRect(x, 0, k === 0 ? 4 : 2, len);
      ctx.fillRect(x, h - len * 0.5, k === 0 ? 4 : 2, len * 0.5);
    }
    ctx.font = "bold 22px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText(String(inch + 1), x0 + w - 40, h * 0.72);
  }
  // Edge binding
  ctx.fillStyle = "rgba(26,34,64,0.35)";
  ctx.fillRect(0, 0, c.width, 3);
  ctx.fillRect(0, h - 3, c.width, 3);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function TapeCase({ spinRef }: { spinRef: React.RefObject<THREE.Group | null> }) {
  const m = useMetalMaterials();
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <group ref={spinRef}>
        <mesh material={m.enamel}>
          <cylinderGeometry args={[0.42, 0.42, 0.26, 64]} />
        </mesh>
        <mesh material={m.brass} position={[0, 0.135, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.02, 64]} />
        </mesh>
        <mesh material={m.steel} position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.03, 32]} />
        </mesh>
        {/* Winding crank */}
        <mesh material={m.brass} position={[0.16, 0.16, 0]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.24, 0.025, 0.05]} />
        </mesh>
      </group>
      <mesh material={m.brass} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.02, 12, 64]} />
      </mesh>
    </group>
  );
}

function Measure({ progressRef }: { progressRef: SceneProps["progressRef"] }) {
  const { viewport } = useThree();
  const vw = viewport.width;
  const vh = viewport.height;
  const S = Math.min(1, vh / 3.2, vw / 5);

  const smooth = useSmoothProgress(progressRef);
  const tape = useRef<THREE.Mesh>(null);
  const tip = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const caseRef = useRef<THREE.Group>(null);

  const tapeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: createTapeTexture(),
        roughness: 0.75,
        metalness: 0.05,
      }),
    []
  );
  const m = useMetalMaterials();

  const caseX = -vw / 2 + 0.75 * S;
  const endX = vw / 2 + 0.3;

  useFrame(() => {
    const p = smooth.current ?? 0;
    const arrive = easeInOut(range(p, 0.0, 0.12));
    const pull = easeInOut(range(p, 0.08, 0.82));
    const cx = THREE.MathUtils.lerp(caseX - 2 * S, caseX, arrive);
    const tipX = THREE.MathUtils.lerp(cx + 0.35 * S, endX, pull);
    const len = Math.max(0.001, tipX - cx);

    if (caseRef.current) caseRef.current.position.set(cx, 0.02, 0.2);
    if (spin.current) spin.current.rotation.y = -(len / (0.42 * S));

    if (tape.current) {
      tape.current.scale.set(len, TAPE_W * S, 1);
      tape.current.position.set(cx + len / 2, 0, 0.12);
      const map = (tape.current.material as THREE.MeshStandardMaterial).map;
      if (map) {
        // Numbers count up from the case.
        map.repeat.x = len / (UNIT * S * 10);
        map.offset.x = 0;
      }
    }
    if (tip.current) {
      tip.current.position.set(tipX, 0, 0.12);
      tip.current.visible = pull > 0.001;
    }
  });

  return (
    <group>
      <mesh ref={tape} material={tapeMat} rotation={[-0.12, 0, 0]}>
        <planeGeometry args={[1, 1]} />
      </mesh>
      {/* Brass end hook */}
      <group ref={tip} scale={S}>
        <mesh material={m.brass} position={[0.03, 0, 0]}>
          <boxGeometry args={[0.06, TAPE_W + 0.03, 0.03]} />
        </mesh>
        <mesh material={m.brass} position={[0.06, 0, 0.05]}>
          <boxGeometry args={[0.02, TAPE_W + 0.03, 0.1]} />
        </mesh>
      </group>
      <group ref={caseRef} scale={S}>
        <TapeCase spinRef={spin} />
      </group>
    </group>
  );
}

export default function TapeScene({ progressRef, active, invalidateRef }: SceneProps) {
  return (
    <SceneShell active={active} invalidateRef={invalidateRef} camera={{ position: [0, 0, 6], fov: 30 }}>
      <Measure progressRef={progressRef} />
    </SceneShell>
  );
}
