'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import styles from './IntroAnimation.module.css';

const LETTERS = [
  { char: 'A', accent: false },
  { char: 'R', accent: false },
  { char: 'O', accent: false },
  { char: 'R', accent: false },
  { char: 'A', accent: false },
  { char: 'X', accent: true },
];

export default function IntroAnimation({ onComplete }) {
  const topPanelRef = useRef(null);
  const bottomPanelRef = useRef(null);
  const lineRef = useRef(null);
  const subtitleRef = useRef(null);
  const letterRefs = useRef([]);
  const onCompleteRef = useRef(onComplete);
  const [show, setShow] = useState(true);

  // Keep onComplete ref stable so useEffect doesn't re-run
  useEffect(() => { onCompleteRef.current = onComplete; }, [onComplete]);

  useEffect(() => {
    // Grab only valid letter elements
    const letters = letterRefs.current.filter(Boolean);
    if (!letters.length || !lineRef.current || !subtitleRef.current) return;

    // Set initial hidden state
    gsap.set(letters, { y: 60, opacity: 0 });
    gsap.set(lineRef.current, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(subtitleRef.current, { opacity: 0, y: 8 });

    const tl = gsap.timeline({
      onComplete: () => {
        setShow(false);
        onCompleteRef.current?.();
      },
    });

    tl
      .to(letters, {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.06,
        ease: 'power3.out',
        delay: 0.25,
      })
      .to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: 'power2.out',
      }, '-=0.3')
      .to(lineRef.current, {
        scaleX: 1,
        duration: 1.0,
        ease: 'power2.inOut',
      }, '-=0.2')
      // Pause
      .to({}, { duration: 0.15 })
      // Fade out content
      .to([...letters, subtitleRef.current, lineRef.current], {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.in',
      })
      // Curtain split
      .to(topPanelRef.current, {
        yPercent: -100,
        duration: 0.85,
        ease: 'power4.inOut',
      })
      .to(bottomPanelRef.current, {
        yPercent: 100,
        duration: 0.85,
        ease: 'power4.inOut',
      }, '<');

    return () => tl.kill();
  }, []); // Run once only

  if (!show) return null;

  return (
    <div className={styles.overlay}>
      <div ref={topPanelRef} className={styles.panelTop} />
      <div ref={bottomPanelRef} className={styles.panelBottom} />

      <div className={styles.content}>
        <div className={styles.logo}>
          {LETTERS.map((l, i) => (
            <span
              key={i}
              ref={el => { letterRefs.current[i] = el; }}
              className={`${styles.letter} ${l.accent ? styles.accent : ''}`}
            >
              {l.char}
            </span>
          ))}
        </div>

        <p ref={subtitleRef} className={styles.subtitle}>
          Creative Studio
        </p>

        <div className={styles.lineWrapper}>
          <div ref={lineRef} className={styles.line} />
        </div>
      </div>
    </div>
  );
}
