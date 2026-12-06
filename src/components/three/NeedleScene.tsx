"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import {
  PAGE,
  PageSurface,
  SceneShell,
  easeInOut,
  range,
  updateLinePositions,
  useMetalMaterials,
  useSmoothProgress,
  type SceneProps,
} from "./shared";

/*
 * Services to Our Story.
 * As the story section slides up over Services, a needle whip-stitches a
 * gold border along its leading edge. The finished seam stays as its trim.
 */

const THREAD_POINTS = 14;

// Per-frame scratch objects (one needle scene on the page), kept outside React.
const TMP = {
  tip: new THREE.Vector3(),
  next: new THREE.Vector3(),
  body: new THREE.Vector3(),
  eye: new THREE.Vector3(),
  anchor: new THREE.Vector3(),
  mid: new THREE.Vector3(),
  q: new THREE.Quaternion(),
  up: new THREE.Vector3(0, 1, 0),
  pts: new Float32Array(THREAD_POINTS * 3),
};

function useNeedleGeometry() {
  return useMemo(() => {
    // Tip at the origin, body along +Y.
    const profile = [
      [0, 0],
      [0.004, 0.02],
      [0.012, 0.09],
      [0.017, 0.2],
      [0.018, 0.95],
      [0.022, 1.03],
      [0.024, 1.11],
      [0.02, 1.17],
      [0.0, 1.19],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(profile, 32);
  }, []);
}

function Seam({ progressRef }: { progressRef: SceneProps["progressRef"] }) {
  const { viewport } = useThree();
  const vw = viewport.width;
  const vh = viewport.height;
  const u = Math.min(vh / 3.2, vw / 4); // unit scale; smaller on narrow screens

  const smooth = useSmoothProgress(progressRef);
  const m = useMetalMaterials();
  const needleGeo = useNeedleGeometry();

  const needle = useRef<THREE.Group>(null);
  const stitchesRef = useRef<THREE.InstancedMesh>(null);

  // Whip stitch layout: slanted stitches crossing the seam.
  const h = 0.11 * u;
  const dx = 0.13 * u;
  const pitch = 0.24 * u;
  const x0 = -vw / 2 - 0.4;
  const count = Math.ceil((vw + 0.8) / pitch);
  const A = (i: number) => new THREE.Vector3(x0 + i * pitch - dx / 2, -h, 0);
  const B = (i: number) => new THREE.Vector3(x0 + i * pitch + dx / 2, h, 0);

  const stitchGeo = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-dx / 2, -h, 0),
      new THREE.Vector3(0, 0, 0.04 * u),
      new THREE.Vector3(dx / 2, h, 0)
    );
    return new THREE.TubeGeometry(curve, 16, 0.012 * u, 8, false);
  }, [dx, h, u]);

  const thread = useMemo(() => {
    const geo = new LineGeometry();
    geo.setPositions(new Array(THREAD_POINTS * 3).fill(0));
    const mat = new LineMaterial({ color: new THREE.Color(PAGE.thread), linewidth: 2.6 });
    return new Line2(geo, mat);
  }, []);
  useEffect(() => () => {
    thread.geometry.dispose();
    thread.material.dispose();
  }, [thread]);

  const tmp = TMP;
  const threadRef = useRef<Line2>(null);

  /** Tip position for a stitch phase f (whole part = stitch index). */
  const tipAt = (f: number, out: THREE.Vector3) => {
    const i = Math.floor(f);
    const t = f - i;
    if (t < 0.55) {
      // Arc over the seam from hole A_i, then dive in at B_i.
      const s = t / 0.55;
      const e = easeInOut(s);
      out.lerpVectors(A(i), B(i), e);
      out.z = (0.5 * Math.sin(Math.PI * s) - 0.12 * s * s * s) * u;
    } else {
      // Travel under the cloth and surface at A_{i+1}.
      const s = (t - 0.55) / 0.45;
      out.lerpVectors(B(i), A(i + 1), s);
      out.z = -0.12 * (1 - s) * u;
    }
    return out;
  };

  useFrame((_, dt) => {
    const p = smooth.current ?? 0;
    const sew = range(p, 0.03, 0.8);
    const f = sew * count;

    if (stitchesRef.current) {
      stitchesRef.current.count = Math.min(count, Math.max(0, Math.floor(f + 0.45)));
    }

    // Needle: follow the tip path; once the seam is done it lifts away to the right.
    const g = needle.current;
    if (!g) return;
    const exit = easeInOut(range(p, 0.8, 0.95));
    const fc = Math.min(f, count - 0.001);
    tipAt(fc, tmp.tip);
    tipAt(fc + 0.02, tmp.next);
    tmp.body.subVectors(tmp.tip, tmp.next).normalize();
    tmp.body.z = Math.max(tmp.body.z, 0.55);
    tmp.body.normalize();
    tmp.tip.x += exit * (vw * 0.6);
    tmp.tip.z += exit * 1.6 * u;

    g.position.copy(tmp.tip);
    tmp.q.setFromUnitVectors(tmp.up, tmp.body);
    g.quaternion.slerp(tmp.q, 1 - Math.exp(-14 * Math.min(dt, 0.1)));
    g.visible = exit < 1;
    const line = threadRef.current;
    if (!line) return;
    line.visible = exit < 1 && sew > 0;

    // Thread runs from the needle's eye back to the last hole it left.
    tmp.eye.set(0, 1.1 * 1.05 * u, 0).applyQuaternion(g.quaternion).add(g.position);
    const i = Math.floor(fc);
    tmp.anchor.copy(fc - i < 0.55 ? A(i) : B(i));
    tmp.mid.lerpVectors(tmp.anchor, tmp.eye, 0.5);
    tmp.mid.y -= 0.08 * u;
    tmp.mid.z += 0.06 * u;
    for (let k = 0; k < THREAD_POINTS; k++) {
      const t = k / (THREAD_POINTS - 1);
      const a = (1 - t) * (1 - t);
      const bq = 2 * (1 - t) * t;
      const c = t * t;
      tmp.pts[k * 3] = a * tmp.anchor.x + bq * tmp.mid.x + c * tmp.eye.x;
      tmp.pts[k * 3 + 1] = a * tmp.anchor.y + bq * tmp.mid.y + c * tmp.eye.y;
      tmp.pts[k * 3 + 2] = a * tmp.anchor.z + bq * tmp.mid.z + c * tmp.eye.z;
    }
    updateLinePositions(line.geometry, tmp.pts);
  });

  const placeStitches = (mesh: THREE.InstancedMesh | null) => {
    stitchesRef.current = mesh;
    if (!mesh) return;
    const mtx = new THREE.Matrix4();
    for (let i = 0; i < count; i++) {
      mtx.makeTranslation(x0 + i * pitch, 0, 0.003);
      mesh.setMatrixAt(i, mtx);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };

  return (
    <group>
      <PageSurface />
      <instancedMesh frustumCulled={false} ref={placeStitches} args={[stitchGeo, m.thread, count]} />
      <group ref={needle} scale={1.05 * u}>
        <mesh geometry={needleGeo} material={m.steel} />
        {/* Eye: a dark slot through the head */}
        <mesh position={[0, 1.1, 0]} scale={[1, 1, 4.2]}>
          <capsuleGeometry args={[0.0065, 0.05, 4, 12]} />
          <meshBasicMaterial color="#0b0f1c" />
        </mesh>
      </group>
      <primitive ref={threadRef} object={thread} />
    </group>
  );
}

export default function NeedleScene({ progressRef, active, invalidateRef }: SceneProps) {
  return (
    <SceneShell active={active} invalidateRef={invalidateRef} camera={{ position: [0, 0, 6], fov: 30 }}>
      <Seam progressRef={progressRef} />
    </SceneShell>
  );
}
