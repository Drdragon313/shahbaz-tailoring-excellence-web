"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface SceneProps {
  progress: number;
}

function NeedleModel({
  progress,
  startX,
  endX,
}: {
  progress: number;
  startX: number;
  endX: number;
}) {
  const needleGroup = useRef<THREE.Group>(null);

  const goldMetal = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#e6c36a",
        metalness: 0.95,
        roughness: 0.12,
      }),
    []
  );

  const eyeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#fae08c",
        metalness: 0.85,
        roughness: 0.18,
      }),
    []
  );

  useFrame((_, delta) => {
    if (!needleGroup.current) return;

    // Needle moves across the full seam span
    const targetX = THREE.MathUtils.lerp(startX, endX, progress);
    needleGroup.current.position.x = THREE.MathUtils.damp(
      needleGroup.current.position.x,
      targetX,
      12,
      delta
    );

    // Dipping up and down sewing motion (piercing through fabric)
    const stitchCycle = Math.sin(progress * Math.PI * 22);
    needleGroup.current.position.y = stitchCycle * 0.42;
    needleGroup.current.position.z = Math.cos(progress * Math.PI * 22) * 0.22;

    // Dynamic needle angle as it pierces through the cloth
    needleGroup.current.rotation.z = THREE.MathUtils.degToRad(-30 + stitchCycle * 22);
    needleGroup.current.rotation.x = THREE.MathUtils.degToRad(stitchCycle * 16);
  });

  return (
    <group ref={needleGroup} position={[startX, 0, 0]} scale={0.72}>
      {/* Needle Point / Tip */}
      <mesh position={[0, -1.2, 0]} material={goldMetal}>
        <coneGeometry args={[0.04, 0.5, 16]} />
      </mesh>

      {/* Needle Shaft */}
      <mesh position={[0, 0, 0]} material={goldMetal}>
        <cylinderGeometry args={[0.04, 0.04, 2.0, 16]} />
      </mesh>

      {/* Needle Head with Eyelet */}
      <mesh position={[0, 1.15, 0]} material={eyeMaterial}>
        <cylinderGeometry args={[0.06, 0.04, 0.35, 16]} />
      </mesh>

      {/* Needle Eye Hole (Toroid/Ring) */}
      <mesh position={[0, 1.25, 0]} rotation={[0, Math.PI / 2, 0]} material={eyeMaterial}>
        <torusGeometry args={[0.06, 0.02, 12, 24]} />
      </mesh>

      {/* Gold Thread Trailing from Needle */}
      <mesh position={[0.22, 1.45, 0.1]} rotation={[0, 0, -0.6]}>
        <cylinderGeometry args={[0.015, 0.015, 0.9, 8]} />
        <meshBasicMaterial color="#ffd875" />
      </mesh>
    </group>
  );
}

function RidgedJoinedFabrics({
  progress,
  width,
}: {
  progress: number;
  width: number;
}) {
  const topCloth = useRef<THREE.Mesh>(null);
  const bottomCloth = useRef<THREE.Mesh>(null);

  // Generate realistic fabric drape with physical 3D ripples/ridges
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
        const ridge1 = Math.sin(x * 2.6 + (isTop ? y : -y) * 1.8) * 0.085;
        const ridge2 = Math.cos(x * 1.3 - y * 2.0) * 0.045;
        const hemFray = Math.sin(y * 7) * 0.02;
        pos.setZ(i, ridge1 + ridge2 + hemFray);
      }
      geo.computeVertexNormals();
      return geo;
    };

    return [buildGeo(true), buildGeo(false)];
  }, [width]);

  const navyMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#161e38",
        roughness: 0.85,
        metalness: 0.1,
        side: THREE.DoubleSide,
      }),
    []
  );

  const stitchMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#ffd875",
        roughness: 0.2,
        metalness: 0.85,
      }),
    []
  );

  // Stitches distributed across the full width
  const totalStitches = Math.max(24, Math.floor(width * 2.4));
  const stitches = useMemo(() => {
    const startX = -width / 2 + 1.2;
    const endX = width / 2 - 1.2;
    return Array.from({ length: totalStitches }, (_, i) => {
      const x = THREE.MathUtils.lerp(startX, endX, i / (totalStitches - 1));
      return { x, angle: (i % 2 === 0 ? 1 : -1) * 0.28 };
    });
  }, [width, totalStitches]);

  useFrame(() => {
    if (!topCloth.current || !bottomCloth.current) return;
    // Two separated fabric sections get sewn tightly together
    const gap = THREE.MathUtils.lerp(0.38, 0.03, progress);
    topCloth.current.position.y = 0.72 + gap;
    bottomCloth.current.position.y = -0.72 - gap;
  });

  const visibleStitchCount = Math.floor(progress * (totalStitches + 1));

  return (
    <group position={[0, 0, 0]}>
      {/* Upper Section Cloth with Ridges */}
      <mesh ref={topCloth} geometry={topGeo} position={[0, 0.72, 0]} material={navyMaterial} />

      {/* Lower Section Cloth with Ridges */}
      <mesh ref={bottomCloth} geometry={bottomGeo} position={[0, -0.72, 0]} material={navyMaterial} />

      {/* Dynamic Gold Stitches Joining the Two Clothes */}
      <group position={[0, 0, 0.06]}>
        {stitches.slice(0, visibleStitchCount).map((st, idx) => (
          <mesh
            key={idx}
            position={[st.x, 0, 0]}
            rotation={[0, 0, st.angle]}
            material={stitchMaterial}
          >
            <capsuleGeometry args={[0.025, 0.18, 8, 8]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function SceneContent({ progress }: { progress: number }) {
  const { viewport } = useThree();
  const clothWidth = Math.max(viewport.width + 3, 20);
  const isMobile = viewport.width < 7;
  const startX = -clothWidth / 2 + (isMobile ? 0.8 : 1.4);
  const endX = clothWidth / 2 - (isMobile ? 0.6 : 1.0);

  return (
    <group scale={isMobile ? 0.75 : 1}>
      <ambientLight intensity={0.9} color="#edf3ff" />
      <directionalLight position={[4, 6, 4]} intensity={2.6} color="#ffe5a3" />
      <directionalLight position={[-4, -3, 2]} intensity={0.9} color="#9ec0ff" />
      <pointLight position={[0, 0, 2]} intensity={1.6} color="#ffd466" />

      <RidgedJoinedFabrics progress={progress} width={clothWidth} />
      <NeedleModel progress={progress} startX={startX} endX={endX} />
    </group>
  );
}

export default function NeedleScene({ progress }: SceneProps) {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 4.0], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <SceneContent progress={progress} />
      </Canvas>

      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 pointer-events-none text-center px-4 w-full">
        <span className="text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.22em] text-accent-gold/90 font-semibold bg-primary-dark/90 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full border border-accent-gold/25 backdrop-blur-md shadow-md whitespace-nowrap inline-block">
          🧵 Hand-Stitched Heritage Bonding
        </span>
      </div>
    </div>
  );
}
