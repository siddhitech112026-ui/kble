'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useMotionContext } from './MotionProvider';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  offsetPercent?: number;
}

export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  offsetPercent = 8,
}: ParallaxImageProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useMotionContext();

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      if (!wrap || reducedMotion) return;
      const img = wrap.querySelector('img');
      if (!img) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        gsap.fromTo(
          img,
          { yPercent: -offsetPercent / 2, scale: 1.08 },
          {
            yPercent: offsetPercent / 2,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: wrapRef, dependencies: [offsetPercent, reducedMotion] }
  );

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
