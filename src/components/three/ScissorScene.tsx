"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface SceneProps {
  progress: number;
}

/**
 * Authentic master tailor shears (bent-trimmer style).
 * Handles on the left, sharp steel blades pointing forward (right).
 */
function TailorShearsModel({
  progress,
  cutStartX,
  cutEndX,
}: {
  progress: number;
  cutStartX: number;
  cutEndX: number;
}) {
  const group = useRef<THREE.Group>(null);
  const upperBlade = useRef<THREE.Group>(null);
  const lowerBlade = useRef<THREE.Group>(null);
  const sparks = useRef<THREE.Points>(null);

  const steelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#edf0f7",
        metalness: 0.95,
        roughness: 0.12,
      }),
    []
  );

  const handleMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#181a20",
        metalness: 0.35,
        roughness: 0.45,
      }),
    []
  );

  const brassMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c9a96e",
        metalness: 0.9,
        roughness: 0.18,
      }),
    []
  );

  // Deterministic micro cut sparks
  const sparkGeo = useMemo(() => {
    const count = 28;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = 0.08 + (i % 4) * 0.05;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.sin(a) * r * 0.7;
      pos[i * 3 + 2] = ((i % 3) - 1) * 0.06;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  useFrame((_, delta) => {
    if (!group.current || !upperBlade.current || !lowerBlade.current) return;

    // Advance smoothly across the full cloth span
    const targetX = THREE.MathUtils.lerp(cutStartX, cutEndX, progress);
    group.current.position.x = THREE.MathUtils.damp(
      group.current.position.x,
      targetX,
      12,
      delta
    );

    // Realistic scissor snipping cadence
    const cycle = Math.sin(progress * Math.PI * 16);
    const snip = Math.abs(cycle) * 0.22;

    upperBlade.current.rotation.z = 0.04 + snip;
    lowerBlade.current.rotation.z = -0.02 - snip * 0.35;

    if (sparks.current) {
      sparks.current.position.x = group.current.position.x + 0.9;
      sparks.current.rotation.z += delta * 5;
    }
  });

  return (
    <group ref={group} position={[cutStartX, 0, 0.3]} scale={0.82}>
      {/* Heavy Brass Pivot Bolt */}
      <mesh material={brassMat} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.05]}>
        <cylinderGeometry args={[0.13, 0.13, 0.24, 24]} />
      </mesh>
      <mesh material={handleMat} position={[0, 0, 0.17]}>
        <boxGeometry args={[0.18, 0.03, 0.02]} />
      </mesh>

      {/* UPPER BLADE & THUMB BOW (Handles on left -X, blade points right +X) */}
      <group ref={upperBlade}>
        {/* Long forged steel cutting blade */}
        <mesh position={[1.05, 0.07, 0.04]} rotation={[0, 0, -0.04]} material={steelMat}>
          <boxGeometry args={[2.1, 0.13, 0.03]} />
        </mesh>
        {/* Tapered sharp blade tip */}
        <mesh position={[2.18, 0.03, 0.04]} rotation={[0, 0, -Math.PI / 2]} material={steelMat}>
          <coneGeometry args={[0.065, 0.45, 16]} />
        </mesh>
        {/* Bevel strip */}
        <mesh position={[1.05, 0.01, 0.056]} rotation={[0, 0, -0.04]} material={brassMat}>
          <boxGeometry args={[2.05, 0.02, 0.008]} />
        </mesh>

        {/* Bent handle shank */}
        <mesh position={[-0.45, 0.22, 0.04]} rotation={[0, 0, 0.45]} material={handleMat}>
          <cylinderGeometry args={[0.075, 0.1, 0.65, 16]} />
        </mesh>

        {/* Thumb Bow */}
        <group position={[-0.92, 0.52, 0.04]}>
          <mesh material={handleMat}>
            <torusGeometry args={[0.28, 0.07, 16, 32]} />
          </mesh>
        </group>
      </group>

      {/* LOWER BLADE & 4-FINGER BOW */}
      <group ref={lowerBlade}>
        {/* Table-gliding flat spine blade */}
        <mesh position={[1.05, -0.07, -0.04]} rotation={[0, 0, 0.02]} material={steelMat}>
          <boxGeometry args={[2.1, 0.14, 0.03]} />
        </mesh>
        {/* Rounded safety nose tip */}
        <mesh position={[2.15, -0.06, -0.04]} rotation={[0, 0, -Math.PI / 2]} material={steelMat}>
          <capsuleGeometry args={[0.055, 0.2, 8, 16]} />
        </mesh>

        {/* Bent lower shank */}
        <mesh position={[-0.45, -0.18, -0.04]} rotation={[0, 0, -0.38]} material={handleMat}>
          <cylinderGeometry args={[0.075, 0.1, 0.6, 16]} />
        </mesh>

        {/* Extended 4-finger Bow */}
        <group position={[-1.12, -0.46, -0.04]} scale={[1.4, 0.85, 1]}>
          <mesh material={handleMat}>
            <torusGeometry args={[0.34, 0.07, 16, 32]} />
          </mesh>
        </group>
      </group>

      <points ref={sparks} geometry={sparkGeo}>
        <pointsMaterial color="#ffd875" size={0.055} transparent opacity={0.8} />
      </points>
    </group>
  );
}

/**
 * Full page width cloth with realistic 3D waves, ripples, and draping ridges.
 */
function RidgedFabricSheet({
  progress,
  width,
}: {
  progress: number;
  width: number;
}) {
  const topMesh = useRef<THREE.Mesh>(null);
  const bottomMesh = useRef<THREE.Mesh>(null);
  const cutSeam = useRef<THREE.Mesh>(null);

  // Generate realistic textile ridges and cloth drape
  const [topGeo, bottomGeo] = useMemo(() => {
    const halfH = 1.35;
    const segX = Math.min(180, Math.floor(width * 14));
    const segY = 24;

    const buildGeo = (isTop: boolean) => {
      const geo = new THREE.PlaneGeometry(width, halfH, segX, segY);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        // Rich suiting textile ridges and natural drape ripples
        const ridge1 = Math.sin(x * 2.8 + (isTop ? y : -y) * 1.5) * 0.09;
        const ridge2 = Math.cos(x * 1.4 - y * 2.2) * 0.05;
        const hemFray = Math.sin(y * 8) * 0.025;
        pos.setZ(i, ridge1 + ridge2 + hemFray);
      }
      geo.computeVertexNormals();
      return geo;
    };

    return [buildGeo(true), buildGeo(false)];
  }, [width]);

  const fabricMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#141b33",
        roughness: 0.82,
        metalness: 0.12,
        side: THREE.DoubleSide,
      }),
    []
  );

  const cutGlowMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c9a96e",
        metalness: 0.85,
        roughness: 0.2,
      }),
    []
  );

  useFrame(() => {
    if (!topMesh.current || !bottomMesh.current) return;
    // As tailor shears cut through, fabric halves curl apart cleanly
    const sep = THREE.MathUtils.lerp(0, 0.45, progress);
    const curl = THREE.MathUtils.lerp(0, 0.22, progress);

    topMesh.current.position.y = 0.72 + sep;
    topMesh.current.rotation.x = -curl;

    bottomMesh.current.position.y = -0.72 - sep;
    bottomMesh.current.rotation.x = curl;

    if (cutSeam.current) {
      const cutLen = Math.max(0.01, progress * width);
      cutSeam.current.scale.x = cutLen;
      cutSeam.current.position.x = -width / 2 + cutLen / 2;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Top half with natural ridges */}
      <mesh ref={topMesh} geometry={topGeo} position={[0, 0.72, 0]} material={fabricMat} />

      {/* Bottom half with natural ridges */}
      <mesh ref={bottomMesh} geometry={bottomGeo} position={[0, -0.72, 0]} material={fabricMat} />

      {/* Golden cut seam trailing behind shears */}
      <mesh ref={cutSeam} position={[-width / 2, 0, 0.03]} material={cutGlowMat}>
        <planeGeometry args={[1, 0.03]} />
      </mesh>
    </group>
  );
}

function SceneContent({ progress }: { progress: number }) {
  const { viewport } = useThree();
  const isMobile = viewport.width < 7;
  const clothWidth = Math.max(viewport.width + 3, 20);
  const cutStartX = -clothWidth / 2 + (isMobile ? 0.8 : 1.2);
  const cutEndX = clothWidth / 2 - 0.5;

  return (
    <group scale={isMobile ? 0.75 : 1}>
      <ambientLight intensity={0.9} color="#edf2ff" />
      <directionalLight position={[6, 8, 5]} intensity={2.6} color="#ffffff" />
      <directionalLight position={[-6, -4, 3]} intensity={1.1} color="#9cb5e6" />
      <pointLight position={[0, 0, 2.5]} intensity={1.4} color="#ffe8aa" />

      <RidgedFabricSheet progress={progress} width={clothWidth} />
      <TailorShearsModel
        progress={progress}
        cutStartX={cutStartX}
        cutEndX={cutEndX}
      />
    </group>
  );
}

export default function ScissorScene({ progress }: SceneProps) {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <SceneContent progress={progress} />
      </Canvas>

      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 pointer-events-none text-center px-4 w-full">
        <span className="text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.22em] text-accent-gold/90 font-semibold bg-primary-dark/90 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full border border-accent-gold/25 backdrop-blur-md shadow-md whitespace-nowrap inline-block">
          ✂️ Master Tailor Shears — Precision Cut
        </span>
      </div>
    </div>
  );
}
