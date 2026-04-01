'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './HeroOverlay.module.css';
import { X } from 'lucide-react';

export default function HeroOverlay({ activeImage, onClose }) {
  const overlayRef = useRef(null);
  const imageWrapperRef = useRef(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    if (activeImage) {
      // Setup the timeline
      const tl = gsap.timeline();
      
      tl.to(overlayRef.current, {
        autoAlpha: 1, // GSAP sets opacity to 1 and visibility to visible
        duration: 0.4,
        ease: "power2.out",
        backdropFilter: "blur(20px)",
      })
      .fromTo(imageWrapperRef.current, 
        { scale: 0.8, y: 100, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.6, ease: "expo.out" },
        "-=0.2"
      )
      .fromTo(detailsRef.current.children,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: "power2.out"},
        "-=0.4"
      );
    } else {
      // Reverse transition gracefully
      if(overlayRef.current && Number(gsap.getProperty(overlayRef.current, 'opacity')) > 0 ) {
         gsap.to(overlayRef.current, {
           autoAlpha: 0,
           duration: 0.3,
           backdropFilter: "blur(0px)",
           onComplete: () => {
             gsap.set(imageWrapperRef.current, { clearProps: "all" });
             gsap.set(detailsRef.current.children, { clearProps: "all" });
           }
         });
      }
    }
  }, [activeImage]);

  return (
    <div ref={overlayRef} className={styles.overlayWrapper} style={{ visibility: 'hidden', opacity: 0 }}>
      {/* Close button with micro-interactions */}
      <button className={styles.closeBtn} onClick={onClose} aria-label="Close Project">
        <X size={24} color="#EFEBE9" />
      </button>

      <div className={styles.content}>
         <div ref={imageWrapperRef} className={styles.imageContainer}>
            {activeImage && (
              <img 
                 src={activeImage.url} 
                 alt={activeImage.title} 
                 className={styles.heroImage} 
              />
            )}
         </div>

         <div ref={detailsRef} className={styles.detailsContainer}>
             {activeImage && (
               <>
                 <h2 className={styles.title}>{activeImage.title}</h2>
                 <p className={styles.description}>
                   {activeImage.desc}
                 </p>
               </>
             )}
         </div>
      </div>
    </div>
  );
}
