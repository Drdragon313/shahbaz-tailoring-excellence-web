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
 * Our Story to the Shop.
 * The shop panel arrives creased. A pressing iron glides along its leading
 * edge with a breath of steam; behind it the cloth lies flat and smooth.
 */

/** Soleplate outline seen from above: square heel, pointed nose toward +X. */
function soleShape(scale = 1) {
  const s = new THREE.Shape();
  const k = (v: number) => v * scale;
  s.moveTo(k(-0.95), k(-0.48));
  s.lineTo(k(0.25), k(-0.48));
  s.quadraticCurveTo(k(1.0), k(-0.34), k(1.2), k(0));
  s.quadraticCurveTo(k(1.0), k(0.34), k(0.25), k(0.48));
  s.lineTo(k(-0.95), k(0.48));
  s.quadraticCurveTo(k(-1.05), k(0), k(-0.95), k(-0.48));
  return s;
}

/**
 * Crease relief for the band of cloth just below the edge, as white and black
 * alpha so it lightens ridges and darkens folds on whatever is behind it.
 */
function createCreaseTexture() {
  const w = 512;
  const h = 160;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(w, h);
  const height = (x: number, y: number) =>
    Math.sin(x * 0.045 + y * 0.03) * 1.0 +
    Math.sin(x * 0.021 - y * 0.06 + 1.7) * 0.8 +
    Math.sin(x * 0.11 + y * 0.012 + 0.4) * 0.35 +
    Math.sin((x + y * 0.4) * 0.007) * 1.4;
  for (let y = 0; y < h; y++) {
    const fade = Math.pow(1 - y / h, 1.4); // strongest at the edge, fading down
    for (let x = 0; x < w; x++) {
      const dx = height(x + 1, y) - height(x - 1, y);
      const dy = height(x, y + 1) - height(x, y - 1);
      const light = THREE.MathUtils.clamp((-dx * 0.7 - dy * 0.7) * 1.6, -1, 1);
      const i = (y * w + x) * 4;
      const v = light > 0 ? 255 : 0;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = Math.abs(light) * 120 * fade;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function createPuffTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function Iron() {
  const m = useMetalMaterials();
  const ivory = useMemo(
    () =>
      new THREE.MeshStandardMaterial({ color: "#ece4d2", roughness: 0.28, metalness: 0.05 }),
    []
  );
  const geo = useMemo(() => {
    const sole = new THREE.ExtrudeGeometry(soleShape(), {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
      curveSegments: 32,
    });
    const body = new THREE.ExtrudeGeometry(soleShape(0.9), {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.12,
      bevelSegments: 8,
      curveSegments: 32,
    });
    body.translate(-0.04, 0, 0.12);
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.85, 0, 0.42),
      new THREE.Vector3(-0.7, 0, 0.82),
      new THREE.Vector3(-0.1, 0, 0.9),
      new THREE.Vector3(0.45, 0, 0.62),
      new THREE.Vector3(0.55, 0, 0.45),
    ]);
    const handle = new THREE.TubeGeometry(handleCurve, 48, 0.085, 16, false);
    return { sole, body, handle };
  }, []);

  return (
    <group>
      <mesh geometry={geo.sole} material={m.steel} />
      <mesh geometry={geo.body} material={ivory} />
      <mesh geometry={geo.handle} material={m.enamel} />
      {/* Temperature dial and cord guard */}
      <mesh material={m.brass} position={[0.3, 0, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.05, 32]} />
      </mesh>
      <mesh material={m.brass} position={[-0.92, 0, 0.3]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.1, 0.02, 10, 32]} />
      </mesh>
    </group>
  );
}

const PUFFS = 7;

function Pressing({ progressRef }: { progressRef: SceneProps["progressRef"] }) {
  const { viewport } = useThree();
  const vw = viewport.width;
  const vh = viewport.height;
  const S = Math.min(vw * 0.13, vh * 0.42); // iron scale
  const bandH = vh / 2;

  const smooth = useSmoothProgress(progressRef);
  const iron = useRef<THREE.Group>(null);
  const creases = useRef<THREE.Mesh>(null);
  const sheen = useRef<THREE.Mesh>(null);
  const puffs = useRef<(THREE.Sprite | null)[]>([]);

  const creaseTex = useMemo(() => createCreaseTexture(), []);
  const puffTex = useMemo(() => createPuffTexture(), []);
  const creaseMat = useMemo(
    () => new THREE.MeshBasicMaterial({ map: creaseTex, transparent: true, depthWrite: false }),
    [creaseTex]
  );
  const sheenMat = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 8;
    const ctx = c.getContext("2d")!;
    const g = ctx.createLinearGradient(0, 0, 256, 0);
    g.addColorStop(0, "rgba(255,240,210,0)");
    g.addColorStop(1, "rgba(255,240,210,0.18)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 8);
    return new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(c),
      transparent: true,
      depthWrite: false,
    });
  }, []);

  const startX = -vw / 2 - 1.4 * S;
  const endX = vw / 2 + 1.4 * S;

  useFrame((state) => {
    const p = smooth.current ?? 0;
    const press = range(p, 0.06, 0.8);
    const x = THREE.MathUtils.lerp(startX, endX, easeInOut(press));
    const t = state.clock.elapsedTime;

    if (iron.current) {
      iron.current.position.set(x, -0.42 * S, 0.06);
      // A slight rocking glide, like a hand pressing.
      iron.current.rotation.set(-0.55, 0.06 * Math.sin(press * 30), 0.02 * Math.sin(press * 22));
    }

    // Creases remain only ahead of the iron.
    const right = vw / 2 + 0.4;
    const left = Math.min(right, x + 0.9 * S);
    if (creases.current) {
      const len = Math.max(0.001, right - left);
      creases.current.scale.set(len, bandH, 1);
      creases.current.position.set(left + len / 2, -bandH / 2, 0.01);
      const map = (creases.current.material as THREE.MeshBasicMaterial).map;
      if (map) {
        map.repeat.x = len / 4;
        map.offset.x = left / 4;
      }
      creases.current.visible = len > 0.01;
    }
    // A soft pressed sheen trails just behind it.
    if (sheen.current) {
      const len = Math.min(3 * S, Math.max(0.001, x - (-vw / 2 - 0.4)));
      sheen.current.scale.set(len, 0.9 * S, 1);
      sheen.current.position.set(x - len / 2 - 0.4 * S, -0.42 * S, 0.012);
      (sheen.current.material as THREE.MeshBasicMaterial).opacity = press > 0 && press < 1 ? 1 : 0;
    }

    // Steam drifts while pressing, so keep drawing frames until the iron is done.
    if (press > 0.02 && press < 0.98) state.invalidate();
    // Steam drifts up from the nose while pressing.
    puffs.current.forEach((sp, i) => {
      if (!sp) return;
      const life = (t * 0.6 + i / PUFFS) % 1;
      const active = press > 0.02 && press < 0.98 ? 1 : 0;
      sp.position.set(x + (0.9 + life * 0.6) * S, -0.25 * S + life * 1.1 * S, 0.5 + life * 0.6);
      const s = (0.25 + life * 0.7) * S;
      sp.scale.set(s, s, 1);
      (sp.material as THREE.SpriteMaterial).opacity = active * Math.sin(life * Math.PI) * 0.5;
    });
  });

  return (
    <group>
      <mesh ref={creases} material={creaseMat}>
        <planeGeometry args={[1, 1]} />
      </mesh>
      <mesh ref={sheen} material={sheenMat}>
        <planeGeometry args={[1, 1]} />
      </mesh>
      <group ref={iron} scale={S}>
        <Iron />
      </group>
      {Array.from({ length: PUFFS }, (_, i) => (
        <sprite
          key={i}
          ref={(el) => {
            puffs.current[i] = el;
          }}
        >
          <spriteMaterial map={puffTex} transparent depthWrite={false} opacity={0} />
        </sprite>
      ))}
    </group>
  );
}

export default function IronScene({ progressRef, active, invalidateRef }: SceneProps) {
  return (
    <SceneShell active={active} invalidateRef={invalidateRef} camera={{ position: [0, 0, 6], fov: 30 }}>
      <Pressing progressRef={progressRef} />
    </SceneShell>
  );
}
