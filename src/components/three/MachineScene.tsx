"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface SceneProps {
  progress: number;
}

function SewingMachine({
  progress,
  isMobile,
}: {
  progress: number;
  isMobile: boolean;
}) {
  const needleBar = useRef<THREE.Group>(null);
  const handwheel = useRef<THREE.Mesh>(null);
  const spoolRef = useRef<THREE.Mesh>(null);
  const machineGroup = useRef<THREE.Group>(null);

  const machineNavy = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#151c33",
        metalness: 0.5,
        roughness: 0.35,
      }),
    []
  );

  const goldTrim = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#d4af37",
        metalness: 0.9,
        roughness: 0.15,
      }),
    []
  );

  const silverPlate = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#e8efff",
        metalness: 0.95,
        roughness: 0.1,
      }),
    []
  );

  useFrame((_, delta) => {
    if (!needleBar.current || !handwheel.current || !spoolRef.current) return;

    // Reciprocating needle stroke
    const stitchSpeed = progress * 42;
    const stroke = Math.sin(stitchSpeed * Math.PI) * 0.14;
    needleBar.current.position.y = -0.3 + stroke;

    // Mechanical wheel and thread spool spin
    handwheel.current.rotation.x += delta * 12;
    spoolRef.current.rotation.y += delta * 8;

    if (machineGroup.current) {
      const baseY = isMobile ? -0.05 : -0.15;
      machineGroup.current.position.y = baseY + Math.sin(stitchSpeed * 2) * 0.005;
    }
  });

  const posX = isMobile ? 0.05 : 0.55;
  const posY = isMobile ? -0.05 : -0.15;
  const scale = isMobile ? 0.65 : 0.78;

  return (
    <group ref={machineGroup} position={[posX, posY, 0.2]} rotation={[0.18, -0.4, 0]} scale={scale}>
      {/* Base / Bed */}
      <mesh position={[0, -0.9, 0]} material={machineNavy}>
        <boxGeometry args={[3.2, 0.28, 1.4]} />
      </mesh>

      {/* Chrome Throat Plate */}
      <mesh position={[-0.7, -0.74, 0]} material={silverPlate}>
        <boxGeometry args={[0.7, 0.04, 0.6]} />
      </mesh>

      {/* Upright Pillar */}
      <mesh position={[1.0, 0.1, 0]} material={machineNavy}>
        <boxGeometry args={[0.65, 1.8, 0.7]} />
      </mesh>

      {/* Overhanging Arm */}
      <mesh position={[0.1, 0.9, 0]} material={machineNavy}>
        <boxGeometry args={[2.4, 0.45, 0.65]} />
      </mesh>

      {/* Machine Head */}
      <mesh position={[-0.9, 0.65, 0]} material={machineNavy}>
        <boxGeometry args={[0.6, 0.75, 0.6]} />
      </mesh>
      <mesh position={[-0.9, 0.65, 0.31]} material={goldTrim}>
        <boxGeometry args={[0.5, 0.65, 0.02]} />
      </mesh>

      {/* Top Spool of Gold Thread */}
      <mesh ref={spoolRef} position={[0.8, 1.35, 0]} material={goldTrim}>
        <cylinderGeometry args={[0.12, 0.12, 0.35, 16]} />
      </mesh>

      {/* Balance Handwheel */}
      <mesh ref={handwheel} position={[1.36, 0.7, 0]} rotation={[0, 0, Math.PI / 2]} material={goldTrim}>
        <cylinderGeometry args={[0.36, 0.36, 0.1, 24]} />
      </mesh>

      {/* Needle Bar */}
      <group ref={needleBar} position={[-0.9, -0.3, 0]}>
        <mesh position={[0, 0.3, 0]} material={silverPlate}>
          <cylinderGeometry args={[0.02, 0.02, 0.6, 12]} />
        </mesh>
        <mesh position={[0, 0.05, 0]} material={goldTrim}>
          <boxGeometry args={[0.08, 0.08, 0.08]} />
        </mesh>
        <mesh position={[0, -0.22, 0]} material={silverPlate}>
          <coneGeometry args={[0.015, 0.45, 12]} />
        </mesh>
      </group>

      {/* Presser Foot */}
      <group position={[-0.9, -0.68, 0]}>
        <mesh position={[0, 0.12, 0]} material={silverPlate}>
          <cylinderGeometry args={[0.02, 0.02, 0.28, 8]} />
        </mesh>
        <mesh position={[0, 0, 0]} material={silverPlate}>
          <boxGeometry args={[0.14, 0.03, 0.24]} />
        </mesh>
      </group>
    </group>
  );
}

function SmoothFedCloth({
  progress,
  width,
  isMobile,
}: {
  progress: number;
  width: number;
  isMobile: boolean;
}) {
  const clothRef = useRef<THREE.Mesh>(null);

  const clothMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#12182e",
        roughness: 0.85,
        metalness: 0.1,
      }),
    []
  );

  const goldStitchMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#ffe066",
        emissive: "#ffd700",
        emissiveIntensity: 0.85,
        metalness: 0.9,
        roughness: 0.12,
      }),
    []
  );

  const totalPoints = Math.max(32, Math.floor(width * 3.2));
  const stitches = useMemo(() => {
    const startX = -width / 2 + 1.2;
    const endX = width / 2 - 1.2;
    return Array.from({ length: totalPoints }, (_, i) => ({
      x: THREE.MathUtils.lerp(startX, endX, i / (totalPoints - 1)),
    }));
  }, [width, totalPoints]);

  useFrame(() => {
    if (!clothRef.current) return;
    clothRef.current.position.x = (progress - 0.5) * 1.4;
  });

  const activeStitches = Math.floor(progress * (totalPoints + 1));
  const posX = isMobile ? 0.05 : 0.55;
  const posY = isMobile ? -0.64 : -0.74;
  const scale = isMobile ? 0.65 : 0.78;

  return (
    <group position={[posX, posY, 0.2]} rotation={[0.18, -0.4, 0]} scale={scale}>
      {/* Flat smooth full-width cloth feeding through machine bed */}
      <mesh ref={clothRef} position={[0, 0, 0]} material={clothMat}>
        <boxGeometry args={[width, 0.024, 1.35]} />
      </mesh>

      {/* Brilliant Golden Stitch Line running along the cloth */}
      <group position={[0, 0.02, 0]}>
        {stitches.slice(0, activeStitches).map((st, idx) => (
          <mesh key={idx} position={[st.x, 0, 0]} material={goldStitchMat}>
            <boxGeometry args={[0.16, 0.02, 0.035]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function SceneContent({ progress }: { progress: number }) {
  const { viewport } = useThree();
  const isMobile = viewport.width < 7;
  const clothWidth = Math.max(viewport.width + 4, 22);

  return (
    <>
      <ambientLight intensity={0.95} color="#edf3ff" />
      <directionalLight position={[5, 7, 5]} intensity={2.6} color="#ffe5a3" />
      <directionalLight position={[-5, -2, 3]} intensity={0.8} color="#9cbfff" />
      <pointLight position={[-0.3, 0.4, 2.0]} intensity={2.0} color="#ffd466" />

      <SewingMachine progress={progress} isMobile={isMobile} />
      <SmoothFedCloth progress={progress} width={clothWidth} isMobile={isMobile} />
    </>
  );
}

export default function MachineScene({ progress }: SceneProps) {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0.8, 4.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <SceneContent progress={progress} />
      </Canvas>

      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 pointer-events-none text-center px-4 w-full">
        <span className="text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.22em] text-accent-gold/90 font-semibold bg-primary-dark/90 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full border border-accent-gold/25 backdrop-blur-md shadow-md whitespace-nowrap inline-block">
          ⚙️ Industrial Machine Stitching
        </span>
      </div>
    </div>
  );
}
