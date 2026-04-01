'use client';

import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Preload } from '@react-three/drei';
import BackgroundSculpture from './BackgroundSculpture';
import Carousel3D from './Carousel3D';
import HeroOverlay from './HeroOverlay';
import styles from './CanvasScene.module.css';

export default function CanvasScene() {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <div className={styles.sceneContainer}>
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <color attach="background" args={['#0D0D0D']} />
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 10]} intensity={2.0} color="#ffffff" castShadow />
        <directionalLight position={[-10, -10, -10]} intensity={0.8} color="#C1723A" />
        
        <Suspense fallback={null}>
          <Environment preset="studio" />
          <BackgroundSculpture />
          <Carousel3D onSelect={setActiveImage} activeImage={activeImage} />
          <Preload all />
        </Suspense>
      </Canvas>
      
      <HeroOverlay activeImage={activeImage} onClose={() => setActiveImage(null)} />
    </div>
  );
}
