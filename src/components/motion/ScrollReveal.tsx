'use client';

import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'scale';
  delay?: number;
  staggerChildren?: string;
}

export function ScrollReveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  staggerChildren,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reducedMotion) return;

      const targets = staggerChildren ? el.querySelectorAll(staggerChildren) : el;
      if (staggerChildren && (targets as NodeListOf<Element>).length === 0) return;

      const fromVars: gsap.TweenVars = {
        duration: MOTION_DURATION.textReveal,
        delay,
        stagger: staggerChildren ? MOTION_DURATION.stagger : 0,
        ease: MOTION_EASE.entrance,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      };

      if (direction === 'up') fromVars.y = 26;
      if (direction === 'left') fromVars.x = -28;
      if (direction === 'right') fromVars.x = 28;
      if (direction === 'scale') fromVars.scale = 0.96;

      const anim = gsap.from(targets, fromVars);
      return () => anim.kill();
    },
    {
      scope: ref,
      revertOnUpdate: true,
      dependencies: [delay, direction, reducedMotion, staggerChildren],
    },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
