"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import {
  PAGE,
  SceneShell,
  easeInOut,
  range,
  updateLinePositions,
  useMetalMaterials,
  useSmoothProgress,
  type SceneProps,
} from "./shared";

/*
 * Shop to Partners.
 * As Partners slides up over the shop, a classic machine sitting on its
 * leading edge runs a straight gold seam across, then glides away.
 */

const NEEDLE_X = -1.125; // under the head
const NEEDLE_Z = 0.12;
const PITCH = 0.14;
const STROKE = 0.15;

// Per-frame scratch objects, kept outside React.
const CAM = {
  path: new Float32Array(18),
};

function useBodyGeometry() {
  return useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0.72, 0);
    s.lineTo(1.62, 0);
    s.quadraticCurveTo(1.5, 0.14, 1.5, 0.42);
    s.lineTo(1.5, 1.25);
    s.quadraticCurveTo(1.5, 1.45, 1.3, 1.45);
    s.lineTo(-0.82, 1.45);
    s.quadraticCurveTo(-0.88, 1.53, -1.0, 1.53);
    s.lineTo(-1.25, 1.53);
    s.quadraticCurveTo(-1.4, 1.53, -1.4, 1.38);
    s.lineTo(-1.4, 0.68);
    s.quadraticCurveTo(-1.4, 0.55, -1.27, 0.55);
    s.lineTo(-0.98, 0.55);
    s.quadraticCurveTo(-0.85, 0.55, -0.85, 0.68);
    s.lineTo(-0.85, 0.9);
    s.quadraticCurveTo(-0.85, 1.05, -0.68, 1.05);
    s.lineTo(0.62, 1.05);
    s.quadraticCurveTo(0.95, 1.05, 0.95, 0.74);
    s.lineTo(0.95, 0.42);
    s.quadraticCurveTo(0.95, 0.14, 0.72, 0);
    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.6,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.07,
      bevelSegments: 4,
      curveSegments: 20,
    });
    geo.translate(0, 0, -0.3);
    return geo;
  }, []);
}

function Emblem() {
  const tex = useTexture("/images/logos/shahbaz-logo.svg", (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
  });
  return (
    <mesh position={[1.22, 0.78, 0.372]}>
      <circleGeometry args={[0.17, 48]} />
      <meshStandardMaterial map={tex} roughness={0.4} metalness={0.2} />
    </mesh>
  );
}

function Handwheel({ wheelRef }: { wheelRef: React.RefObject<THREE.Group | null> }) {
  const m = useMetalMaterials();
  return (
    <group position={[1.64, 1.18, 0]}>
      <group ref={wheelRef}>
        <mesh material={m.brass} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.3, 0.045, 20, 64]} />
        </mesh>
        <mesh material={m.brushed} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.075, 0.075, 0.14, 32]} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} material={m.brass} rotation={[(i / 5) * Math.PI * 2, 0, 0]} position={[0, 0, 0]}>
            <boxGeometry args={[0.04, 0.03, 0.56]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Machine({
  needleBarRef,
  wheelRef,
  spoolRef,
  thread,
  threadRef,
}: {
  needleBarRef: React.RefObject<THREE.Group | null>;
  wheelRef: React.RefObject<THREE.Group | null>;
  spoolRef: React.RefObject<THREE.Group | null>;
  thread: Line2;
  threadRef: React.RefObject<Line2 | null>;
}) {
  const m = useMetalMaterials();
  const body = useBodyGeometry();

  return (
    <group>
      <mesh geometry={body} material={m.enamel} />

      {/* Gold pinstripes along the arm and pillar */}
      <mesh material={m.brass} position={[0.2, 1.37, 0.372]}>
        <boxGeometry args={[2.0, 0.012, 0.004]} />
      </mesh>
      <mesh material={m.brass} position={[-0.05, 1.13, 0.372]}>
        <boxGeometry args={[1.25, 0.012, 0.004]} />
      </mesh>
      <mesh material={m.brass} position={[1.42, 0.82, 0.372]}>
        <boxGeometry args={[0.012, 0.75, 0.004]} />
      </mesh>
      <mesh material={m.brass} position={[1.22, 0.78, 0.371]}>
        <torusGeometry args={[0.18, 0.012, 12, 48]} />
      </mesh>
      <Suspense fallback={null}>
        <Emblem />
      </Suspense>

      <Handwheel wheelRef={wheelRef} />

      {/* Spool pin and spool */}
      <mesh material={m.steel} position={[0.45, 1.66, -0.05]}>
        <cylinderGeometry args={[0.014, 0.014, 0.3, 12]} />
      </mesh>
      <group ref={spoolRef} position={[0.45, 1.66, -0.05]}>
        <mesh material={m.brushed} position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.02, 32]} />
        </mesh>
        <mesh material={m.thread}>
          <cylinderGeometry args={[0.078, 0.078, 0.18, 32]} />
        </mesh>
        <mesh material={m.brushed} position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.02, 32]} />
        </mesh>
      </group>

      {/* Thread guide and tension knob on the head */}
      <mesh material={m.brass} position={[-1.05, 1.61, 0.15]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.035, 0.01, 8, 24]} />
      </mesh>
      <mesh material={m.brass} position={[-1.125, 1.2, 0.41]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.06, 32]} />
      </mesh>

      {/* Presser foot */}
      <group position={[NEEDLE_X, 0, 0]}>
        <mesh material={m.steel} position={[0, 0.3, -0.03]}>
          <cylinderGeometry args={[0.022, 0.022, 0.5, 16]} />
        </mesh>
        <mesh material={m.steel} position={[0, 0.06, 0.04]} rotation={[0.9, 0, 0]}>
          <boxGeometry args={[0.03, 0.12, 0.03]} />
        </mesh>
        <mesh material={m.steel} position={[-0.038, 0.016, NEEDLE_Z]}>
          <boxGeometry args={[0.045, 0.02, 0.22]} />
        </mesh>
        <mesh material={m.steel} position={[0.038, 0.016, NEEDLE_Z]}>
          <boxGeometry args={[0.045, 0.02, 0.22]} />
        </mesh>
      </group>

      {/* Needle bar, clamp and needle (moves as one) */}
      <group ref={needleBarRef} position={[NEEDLE_X, 0, NEEDLE_Z]}>
        <mesh material={m.steel} position={[0, 0.47, 0]}>
          <cylinderGeometry args={[0.024, 0.024, 0.3, 16]} />
        </mesh>
        <mesh material={m.brass} position={[0, 0.33, 0]}>
          <boxGeometry args={[0.07, 0.05, 0.07]} />
        </mesh>
        <mesh material={m.steel} position={[0, 0.215, 0]}>
          <cylinderGeometry args={[0.009, 0.009, 0.19, 12]} />
        </mesh>
        <mesh material={m.steel} position={[0, 0.105, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.009, 0.03, 12]} />
        </mesh>
      </group>

      <primitive ref={threadRef} object={thread} />
    </group>
  );
}

function SewingStation({ progressRef }: { progressRef: SceneProps["progressRef"] }) {
  const { viewport } = useThree();
  const vw = viewport.width;
  const scale = Math.min(0.78, vw / 6.2);
  const baseX = vw / 2 - 2.9 * scale - 0.35;
  const needleWorldX = baseX + NEEDLE_X * scale;
  const leftWorldX = -vw / 2 - 0.3;
  const stitchCount = Math.ceil((needleWorldX - leftWorldX) / (PITCH * scale));

  const smooth = useSmoothProgress(progressRef);
  const m = useMetalMaterials();

  const machine = useRef<THREE.Group>(null);
  const needleBar = useRef<THREE.Group>(null);
  const wheel = useRef<THREE.Group>(null);
  const spool = useRef<THREE.Group>(null);
  const stitches = useRef<THREE.InstancedMesh>(null);
  const threadRef = useRef<Line2>(null);

  const thread = useMemo(() => {
    const geo = new LineGeometry();
    geo.setPositions(new Array(18).fill(0));
    return new Line2(geo, new LineMaterial({ color: new THREE.Color(PAGE.thread), linewidth: 1.8 }));
  }, []);
  useEffect(() => () => {
    thread.geometry.dispose();
    thread.material.dispose();
  }, [thread]);

  useFrame(() => {
    const p = smooth.current ?? 0;
    const feed = range(p, 0.04, 0.78);
    const exit = easeInOut(range(p, 0.78, 0.96));
    const phase = feed * stitchCount;

    if (stitches.current) stitches.current.count = Math.min(stitchCount, Math.floor(phase));

    const stroke = STROKE * (0.5 - 0.5 * Math.cos(phase * Math.PI * 2));
    if (needleBar.current) needleBar.current.position.y = -stroke;
    if (wheel.current) wheel.current.rotation.x = -phase * Math.PI * 2;
    if (spool.current) spool.current.rotation.y = phase * 0.6;

    // Once the seam reaches the far edge, the machine glides off to the right.
    if (machine.current) {
      machine.current.position.set(baseX + exit * (vw * 0.45 + 3), exit * 0.25, exit * 0.6);
      machine.current.rotation.set(0.2, -0.3 - exit * 0.35, 0);
      machine.current.visible = exit < 1;
    }

    // Thread: spool, guide, tension, down the head, needle eye.
    const eyeY = 0.135 - stroke;
    const pts: [number, number, number][] = [
      [0.45, 1.76, -0.05],
      [-1.05, 1.61, 0.15],
      [-1.125, 1.24, 0.44],
      [-1.2, 0.86, 0.4],
      [-1.125, 0.62, 0.2],
      [NEEDLE_X, eyeY, NEEDLE_Z + 0.012],
    ];
    pts.forEach((v, i) => CAM.path.set(v, i * 3));
    if (threadRef.current) updateLinePositions(threadRef.current.geometry, CAM.path);
  });

  // Seam stitches run left from the needle along the section edge.
  const placeStitches = (mesh: THREE.InstancedMesh | null) => {
    stitches.current = mesh;
    if (!mesh) return;
    const mtx = new THREE.Matrix4();
    const rot = new THREE.Matrix4().makeRotationZ(Math.PI / 2);
    const sc = new THREE.Matrix4().makeScale(scale, scale, scale);
    for (let k = 0; k < stitchCount; k++) {
      const x = needleWorldX - (k + 0.5) * PITCH * scale;
      mtx.makeTranslation(x, 0, 0.02).multiply(rot).multiply(sc);
      mesh.setMatrixAt(k, mtx);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };

  return (
    <group>
      <instancedMesh frustumCulled={false} ref={placeStitches} args={[undefined, m.thread, stitchCount]}>
        <capsuleGeometry args={[0.016, PITCH * 0.62, 4, 10]} />
      </instancedMesh>
      <group ref={machine} scale={scale} position={[baseX, 0, 0]} rotation={[0.2, -0.3, 0]}>
        {/* Depth-only table top: hides the needle point once it passes into the cloth. */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[NEEDLE_X, 0, NEEDLE_Z]} renderOrder={-1}>
          <planeGeometry args={[1.2, 1.2]} />
          <meshBasicMaterial colorWrite={false} />
        </mesh>
        <Machine needleBarRef={needleBar} wheelRef={wheel} spoolRef={spool} thread={thread} threadRef={threadRef} />
      </group>
    </group>
  );
}

export default function MachineScene({ progressRef, active, invalidateRef }: SceneProps) {
  return (
    <SceneShell active={active} invalidateRef={invalidateRef} camera={{ position: [0, 0, 6], fov: 30 }}>
      <SewingStation progressRef={progressRef} />
    </SceneShell>
  );
}
