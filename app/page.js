'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import Footer from '@/components/Footer';
import IntroAnimation from '@/components/IntroAnimation';
import styles from './page.module.css';

// Dynamically import the Canvas scene to prevent SSR issues with Three.js
const CanvasScene = dynamic(() => import('@/components/CanvasScene'), {
  ssr: false,
  loading: () => <div className={styles.loadingScreen}>Initializing WebGL...</div>
});

export default function Home() {
  const containerRef = useRef();
  const title1Ref = useRef();
  const title2Ref = useRef();
  const descRef = useRef();
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    if (!introComplete) return;
    // Reveal animation after intro finishes
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(title1Ref.current, 
        { y: 80, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2, delay: 0.1 }
      )
      .fromTo(title2Ref.current, 
        { y: 80, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2 }, 
        "-=0.9"
      )
      .fromTo(descRef.current, 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1 }, 
        "-=0.6"
      );
  }, [introComplete]);

  return (
    <main className={styles.main} ref={containerRef}>
      {/* Intro animation — renders above everything, removes itself when done */}
      <IntroAnimation onComplete={() => setIntroComplete(true)} />

      {/* 3D Background & Interactions */}
      <CanvasScene />

      {/* Foreground Content */}
      <div className={styles.overlayText}>
        <div className={styles.titleMask}>
          <h1 ref={title1Ref} className={styles.titleLine}>AroraX</h1>
        </div>
        <div className={styles.titleMask}>
          <h1 ref={title2Ref} className={styles.titleLine2}>Studio.</h1>
        </div>
        
        <p ref={descRef} className={styles.subtitle}>
          Future-proof art direction & hyper-realistic visual identities 
          <br/> 
          crafted in warm minimalism by Kanav Arora.
        </p>
      </div>

      <Footer />
    </main>
  );
}
