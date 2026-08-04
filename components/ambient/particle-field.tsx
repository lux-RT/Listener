"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useAmbientPointer } from "./ambient-provider";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";

function Particles({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);
  const pointer = useAmbientPointer();
  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    const seeded = (index: number, salt: number) => {
      const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
      return value - Math.floor(value);
    };
    for (let index = 0; index < count; index += 1) {
      const radius = 3 + seeded(index, 1) * 7;
      const angle = seeded(index, 2) * Math.PI * 2;
      array[index * 3] = Math.cos(angle) * radius + (seeded(index, 3) - 0.5) * 4;
      array[index * 3 + 1] = Math.sin(angle) * radius * 0.58 + (seeded(index, 4) - 0.5) * 3;
      array[index * 3 + 2] = -2 - seeded(index, 5) * 8;
    }
    return array;
  }, [count]);

  useFrame(({ clock }) => {
    if (!points.current || document.hidden) return;
    const time = clock.getElapsedTime();
    points.current.rotation.z = time * 0.008;
    points.current.rotation.y += (pointer.current.x * 0.035 - points.current.rotation.y) * 0.018;
    points.current.rotation.x += (-pointer.current.y * 0.02 - points.current.rotation.x) * 0.018;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#c8f5f7" opacity={0.4} size={0.018} sizeAttenuation transparent depthWrite={false} />
    </points>
  );
}

export function ParticleField() {
  const reduceMotion = usePrefersReducedMotion();
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  if (reduceMotion) return null;

  return (
    <div aria-hidden="true" className="particle-field">
      <Canvas camera={{ fov: 55, position: [0, 0, 5] }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: false }}>
        <Particles count={isMobile ? 220 : 650} />
      </Canvas>
    </div>
  );
}
