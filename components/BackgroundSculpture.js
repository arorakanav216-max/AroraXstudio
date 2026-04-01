'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function BackgroundSculpture() {
  const knotRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.07;
      knotRef.current.rotation.y = t * 0.12;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.05;
      ring1Ref.current.rotation.x = Math.sin(t * 0.3) * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.04;
      ring2Ref.current.rotation.y = Math.cos(t * 0.2) * 0.3;
    }
  });

  return (
    <group position={[0, 0, -4]}>
      {/* Central Torus Knot — reduced segments for smooth 60fps */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[1.8, 0.45, 80, 12, 2, 3]} />
        <meshStandardMaterial
          color="#C1723A"
          emissive="#3a1a05"
          emissiveIntensity={0.5}
          roughness={0.2}
          metalness={0.85}
        />
      </mesh>

      {/* Orbiting glow ring 1 */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[3.5, 0.02, 8, 80]} />
        <meshBasicMaterial color="#C1723A" transparent opacity={0.3} />
      </mesh>

      {/* Orbiting glow ring 2 */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 4, Math.PI / 6, 0]}>
        <torusGeometry args={[4.2, 0.012, 8, 80]} />
        <meshBasicMaterial color="#F0EDE8" transparent opacity={0.07} />
      </mesh>
    </group>
  );
}
