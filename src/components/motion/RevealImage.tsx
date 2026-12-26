'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useMotionContext } from './MotionProvider';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';

gsap.registerPlugin(ScrollTrigger);

interface RevealImageProps {
  src: string;
  alt: string;
  direction?: 'horizontal' | 'vertical' | 'center';
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  hoverZoom?: boolean;
  overlay?: React.ReactNode;
}

export function RevealImage({
  src,
  alt,
  direction = 'horizontal',
  aspectClass = 'aspect-[16/10]',
  className = '',
  imgClassName = '',
  priority = false,
  hoverZoom = true,
  overlay,
}: RevealImageProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useMotionContext();

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      if (!wrap || reducedMotion) return;
      const img = wrap.querySelector('img');
      if (!img) return;

      const fromClip =
        direction === 'vertical'
          ? 'inset(100% 0% 0% 0%)'
          : direction === 'center'
            ? 'inset(8% 8% 8% 8%)'
            : 'inset(0% 100% 0% 0%)';

      const tl = gsap.timeline({
        scrollTrigger: priority
          ? undefined
          : {
              trigger: wrap,
              start: 'top 86%',
              once: true,
            },
      });

      tl.fromTo(
        wrap,
        { clipPath: fromClip },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: MOTION_DURATION.imageReveal,
          ease: MOTION_EASE.curtain,
          clearProps: 'clipPath',
        }
      ).fromTo(
        img,
        { scale: 1.07 },
        {
          scale: 1,
          duration: MOTION_DURATION.imageReveal + 0.15,
          ease: MOTION_EASE.entrance,
          clearProps: 'transform',
        },
        0
      );

      return () => {
        tl.kill();
      };
    },
    { scope: wrapRef, dependencies: [direction, priority, reducedMotion, src] }
  );

  return (
    <div
      ref={wrapRef}
      className={`group relative overflow-hidden bg-[#101827] ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${
          hoverZoom
            ? 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]'
            : ''
        } ${imgClassName}`}
      />
      {overlay}
    </div>
  );
}
