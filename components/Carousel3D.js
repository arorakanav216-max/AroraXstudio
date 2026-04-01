'use client';

import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Image, Html, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

const CAROUSEL_PROJECTS = [
  { id: 1, url: '/project_1.png', title: 'Luxury Identity', desc: 'A sophisticated brand identity system featuring minimalist geometry, premium typography, and warm sienna accents to establish high-end market positioning.' },
  { id: 2, url: '/project_2.png', title: 'Minimal Branding', desc: 'Detailed case study showcasing the hyper-realistic textures. AroraX Studio applies a "Warm Minimalist" approach, reducing visual noise to highlight raw artistic quality.' },
  { id: 3, url: '/project_3.png', title: 'Future Web 3D', desc: 'An immersive digital experience pushing the boundaries of WebGL. Fluid 3D sculptures merge with elegant UI to create a breathtaking modern portfolio.' },
  { id: 4, url: '/project_4.png', title: 'Web Designing', desc: 'Full-stack web design crafted for impact — seamless UX flows, elegant and premium interfaces, and sienna-accented components that turn every pixel into a statement of intent.' },
];

function Card({ url, title, desc, position, onSelect, isActive, index, baseScale }) {
  const groupRef = useRef();
  const [hovered, hover] = useState(false);

  useFrame((state, delta) => {
    // Smooth hover effect combined with base scale
    const s = baseScale * (hovered ? 1.08 : 1);
    groupRef.current.scale.lerp(new THREE.Vector3(s, s, 1), 0.08);
    
    // Extremely subtle floating motion
    groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + index) * 0.02;
  });

  return (
    <group position={position} ref={groupRef}>
      {/* Liquid Glass Circular Frame (Coin-shaped) behind the image */}
      <Cylinder args={[1.15, 1.15, 0.05, 64]} rotation={[Math.PI/2, 0, 0]} position={[0, 0, -0.05]}>
        <meshPhysicalMaterial 
          transmission={1}
          ior={1.5}
          roughness={0.2}
          thickness={0.5}
          clearcoat={1}
          transparent
          opacity={1}
          color="#ffffff"
        />
      </Cylinder>

      <Image
        url={url}
        transparent
        side={THREE.DoubleSide}
        onPointerOver={() => hover(true)}
        onPointerOut={() => hover(false)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect({ url, title, desc });
        }}
        scale={[2, 2, 1]} // perfect square for circular clipping
        toneMapped={false}
        radius={1.0} // half of scale to create a perfect circle
      />
      {/* Title snippet floating significantly below the circular image */}
      <Html position={[0, -1.8, 0.2]} center zIndexRange={[100, 0]}>
        <div style={{
          color: '#F0EDE8', 
          fontSize: '0.9rem', 
          fontWeight: '600',
          letterSpacing: '0.5px',
          whiteSpace: 'nowrap',
          opacity: hovered ? 1 : 0.8,
          transform: `translateY(${hovered ? '0px' : '5px'})`,
          transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: '20px',
          padding: '10px 24px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          pointerEvents: 'none',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale'
        }}>
          {title}
        </div>
      </Html>
    </group>
  );
}

export default function Carousel3D({ onSelect, activeImage }) {
  const groupRef = useRef();
  const { viewport, pointer } = useThree();

  const isMobile = viewport.width < 5;
  const n = CAROUSEL_PROJECTS.length;
  const center = (n - 1) / 2;

  const desktopGap = Math.min(viewport.width / 3.2, 3.2);
  const getDesktopScale = (idx) => (Math.abs(idx - center) < 1 ? 1.0 : 0.72);
  const getDesktopZ = (idx) => (Math.abs(idx - center) < 1 ? 0.3 : -0.3);
  const getDesktopPos = (idx) => [(idx - center) * desktopGap, 0, getDesktopZ(idx)];

  const mobileXGap = viewport.width * 0.42;
  const mobileYGap = viewport.height * 0.28;
  const getMobilePos = (idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    return [(col - 0.5) * mobileXGap, (0.5 - row) * mobileYGap, 0];
  };

  useFrame(() => {
    const targetX = isMobile ? 0 : (pointer.x * viewport.width) / 12;
    const targetY = isMobile ? 0 : (pointer.y * viewport.height) / 24;
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.03);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.03);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, 0, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0, 0.05);
  });

  return (
    <group ref={groupRef} position={[0, isMobile ? 0.2 : -0.5, 0]}>
      {CAROUSEL_PROJECTS.map((proj, idx) => (
        <Card
          key={proj.id}
          index={idx}
          url={proj.url}
          title={proj.title}
          desc={proj.desc}
          position={isMobile ? getMobilePos(idx) : getDesktopPos(idx)}
          baseScale={isMobile ? 0.68 : getDesktopScale(idx)}
          onSelect={onSelect}
          isActive={activeImage?.url === proj.url}
        />
      ))}
    </group>
  );
}
