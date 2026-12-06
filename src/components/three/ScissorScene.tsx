"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  PAGE,
  SceneShell,
  easeInOut,
  range,
  useMetalMaterials,
  useSmoothProgress,
  type SceneProps,
} from "./shared";

/*
 * Partners to Contact.
 * As Contact slides up over Partners, tailor's shears snip along its
 * leading edge, following a chalk line and leaving a clean gold hairline.
 */

const EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.035,
  bevelEnabled: true,
  bevelThickness: 0.014,
  bevelSize: 0.014,
  bevelSegments: 4,
  curveSegments: 40,
};

/** Blade profile, pivot at the origin, tip pointing +X. sign flips it for the lower blade. */
function bladeShape(sign: 1 | -1) {
  const y = (v: number) => v * sign;
  const s = new THREE.Shape();
  s.moveTo(-0.18, y(-0.015));
  s.lineTo(2.3, y(0));
  s.quadraticCurveTo(2.1, y(0.06), 1.4, y(0.14));
  s.quadraticCurveTo(0.55, y(0.215), 0.08, y(0.21));
  s.quadraticCurveTo(-0.18, y(0.2), -0.18, y(-0.015));
  return s;
}

/** A tapered strip following a curve: the shank joining blade and bow. */
function stripShape(curve: THREE.Curve<THREE.Vector2>, w0: number, w1: number) {
  const left: THREE.Vector2[] = [];
  const right: THREE.Vector2[] = [];
  const n = 28;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const p = curve.getPoint(t);
    const tan = curve.getTangent(t);
    const nrm = new THREE.Vector2(-tan.y, tan.x);
    const w = THREE.MathUtils.lerp(w0, w1, t) / 2;
    left.push(p.clone().addScaledVector(nrm, w));
    right.push(p.clone().addScaledVector(nrm, -w));
  }
  return new THREE.Shape([...left, ...right.reverse()]);
}

function bowShape(cx: number, cy: number, rx: number, ry: number, hx: number, hy: number) {
  const s = new THREE.Shape();
  s.absellipse(cx, cy, rx, ry, 0, Math.PI * 2, false, 0);
  const hole = new THREE.Path();
  hole.absellipse(cx, cy, hx, hy, 0, Math.PI * 2, true, 0);
  s.holes.push(hole);
  return s;
}

function useShearGeometry(sign: 1 | -1) {
  return useMemo(() => {
    const blade = new THREE.ExtrudeGeometry(bladeShape(sign), EXTRUDE);
    const lower = sign < 0;
    // Classic bent-trimmer shears: small thumb bow, long four-finger bow.
    const c = lower ? new THREE.Vector2(-1.3, -0.5) : new THREE.Vector2(-1.05, 0.47);
    const [rx, ry, hx, hy] = lower ? [0.48, 0.27, 0.36, 0.16] : [0.3, 0.26, 0.19, 0.155];
    const attach = new THREE.Vector2(c.x + rx * 0.6, c.y - sign * ry * 0.72);
    const curve = new THREE.QuadraticBezierCurve(
      new THREE.Vector2(0.04, sign * 0.1),
      new THREE.Vector2(-0.42, sign * 0.06),
      attach
    );
    const handle = new THREE.ExtrudeGeometry(
      [stripShape(curve, 0.21, 0.13), bowShape(c.x, c.y, rx, ry, hx, hy)],
      EXTRUDE
    );
    return { blade, handle };
  }, [sign]);
}

function createShadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, "rgba(0,0,0,0.5)");
  g.addColorStop(0.55, "rgba(0,0,0,0.16)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function Shears({ openRef }: { openRef: React.RefObject<number> }) {
  const m = useMetalMaterials();
  const upper = useShearGeometry(1);
  const lower = useShearGeometry(-1);
  const upperRef = useRef<THREE.Group>(null);
  const lowerRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const a = (openRef.current ?? 0) * 0.34;
    if (upperRef.current) upperRef.current.rotation.z = a;
    if (lowerRef.current) lowerRef.current.rotation.z = -a;
  });

  return (
    <group>
      <group ref={upperRef} position={[0, 0, 0.03]}>
        <mesh geometry={upper.blade} material={m.steel} />
        <mesh geometry={upper.handle} material={m.enamel} />
      </group>
      <group ref={lowerRef} position={[0, 0, -0.07]}>
        <mesh geometry={lower.blade} material={m.brushed} />
        <mesh geometry={lower.handle} material={m.enamel} />
      </group>
      {/* Pivot screw */}
      <mesh material={m.brass} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.02]}>
        <cylinderGeometry args={[0.085, 0.085, 0.2, 32]} />
      </mesh>
      <mesh material={m.enamel} position={[0, 0, 0.125]} rotation={[0, 0, 0.6]}>
        <boxGeometry args={[0.13, 0.018, 0.01]} />
      </mesh>
    </group>
  );
}

function EdgeCut({ progressRef }: { progressRef: SceneProps["progressRef"] }) {
  const { viewport } = useThree();
  const vw = viewport.width;
  const vh = viewport.height;
  const S = Math.min(vw * 0.3, vh * 1.25) / 3.6; // shears scale

  const smooth = useSmoothProgress(progressRef);
  const shearsRef = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Mesh>(null);
  const hairlineRef = useRef<THREE.Mesh>(null);
  const chalkRef = useRef<THREE.InstancedMesh>(null);
  const openRef = useRef(0);

  const shadowTex = useMemo(() => createShadowTexture(), []);
  const snips = Math.max(5, Math.round(vw / 1.1));

  // Chalk dashes marking the cut, ordered right to left so `count` hides what is already cut.
  const chalk = useMemo(() => {
    const xs: number[] = [];
    for (let x = vw / 2 + 0.3; x > -vw / 2 - 0.3; x -= 0.24) xs.push(x);
    return xs;
  }, [vw]);
  const chalkMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: "#e9e0c8", transparent: true, opacity: 0.6 }),
    []
  );
  const hairlineMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: PAGE.goldLight, transparent: true, opacity: 0.9 }),
    []
  );

  const startX = -vw / 2 - 2.3 * S - 0.2;
  const endX = vw / 2 + 0.2;

  useFrame(() => {
    const p = smooth.current ?? 0;
    const cut = range(p, 0.04, 0.74);
    const exit = easeInOut(range(p, 0.72, 0.9));

    // Snip cadence tied to the cut so the blades bite as they advance.
    const open = cut > 0 && cut < 1 ? 0.5 - 0.5 * Math.cos(cut * Math.PI * 2 * snips) : 0;
    openRef.current = open;
    const pivotX = THREE.MathUtils.lerp(startX, endX, cut) + exit * (vw * 0.5 + 3 * S);
    const cutX = cut >= 1 ? vw : pivotX + (0.5 + 1.4 * (1 - open)) * S;

    if (shearsRef.current) {
      shearsRef.current.position.set(pivotX, 0.012 * Math.sin(cut * 40), 0.2);
      shearsRef.current.rotation.z = -0.03 + open * 0.05;
      shearsRef.current.visible = exit < 1;
    }
    if (shadowRef.current) {
      shadowRef.current.position.set(pivotX + 0.3 * S, -0.16 * S, 0.01);
      (shadowRef.current.material as THREE.MeshBasicMaterial).opacity = 1 - exit;
    }
    // Gold hairline left behind on the freshly cut edge.
    if (hairlineRef.current) {
      const left = -vw / 2 - 0.3;
      const len = Math.max(0.001, Math.min(cutX, vw / 2 + 0.3) - left);
      hairlineRef.current.scale.x = len;
      hairlineRef.current.position.x = left + len / 2;
    }
    if (chalkRef.current) {
      let n = 0;
      while (n < chalk.length && chalk[n] > cutX) n++;
      chalkRef.current.count = n;
    }
  });

  const placeChalk = (mesh: THREE.InstancedMesh | null) => {
    chalkRef.current = mesh;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    chalk.forEach((x, i) => {
      m.makeTranslation(x, 0, 0.004);
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };

  return (
    <group>
      <instancedMesh frustumCulled={false} ref={placeChalk} args={[undefined, chalkMat, chalk.length]}>
        <planeGeometry args={[0.13, 0.02]} />
      </instancedMesh>
      <mesh ref={hairlineRef} material={hairlineMat} position={[0, 0, 0.003]}>
        <planeGeometry args={[1, 0.022]} />
      </mesh>
      <mesh ref={shadowRef} scale={[4.4 * S, 1.3 * S, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
      </mesh>
      <group ref={shearsRef} scale={S} rotation={[-0.35, 0.12, 0]}>
        <Shears openRef={openRef} />
      </group>
    </group>
  );
}

export default function ScissorScene({ progressRef, active, invalidateRef }: SceneProps) {
  return (
    <SceneShell active={active} invalidateRef={invalidateRef} camera={{ position: [0, 0, 6], fov: 30 }}>
      <EdgeCut progressRef={progressRef} />
    </SceneShell>
  );
}
