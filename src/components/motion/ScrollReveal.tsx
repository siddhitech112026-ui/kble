'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MOTION_DISTANCE, MOTION_DURATION, MOTION_EASE, MOTION_STAGGER } from '@/lib/motion/tokens';
import { useIsCompactViewport, useReducedMotion } from '@/lib/motion/useReducedMotion';
import { ensureGsapRegistered, useIsParentOrchestrated } from '@/lib/motion/orchestration';

export type ScrollRevealVariant =
  | 'up'
  | 'left'
  | 'right'
  | 'scale'
  | 'rise'
  | 'directional-left'
  | 'directional-right'
  | 'mask'
  | 'group'
  | 'stagger'
  | 'editorial'
  | 'line';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'scale';
  variant?: ScrollRevealVariant;
  delay?: number;
  staggerChildren?: string;
  orchestrated?: boolean;
  triggerStart?: string;
}

export function ScrollReveal({
  children,
  className = '',
  direction = 'up',
  variant,
  delay = 0,
  staggerChildren,
  orchestrated,
  triggerStart = 'top 86%',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const compact = useIsCompactViewport();
  const parentOwned = useIsParentOrchestrated(orchestrated);
  const mode = variant ?? direction;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reducedMotion || parentOwned) return;

      ensureGsapRegistered();

      const targets = staggerChildren ? el.querySelectorAll(staggerChildren) : el;
      if (staggerChildren && (targets as NodeListOf<Element>).length === 0) return;

      const dist = compact ? MOTION_DISTANCE.subtle : MOTION_DISTANCE.reveal;
      const fromVars: gsap.TweenVars = {
        duration:
          mode === 'line'
            ? MOTION_DURATION.sectionReveal
            : mode === 'editorial'
              ? MOTION_DURATION.textReveal
              : MOTION_DURATION.sectionReveal,
        delay,
        stagger: staggerChildren
          ? mode === 'editorial'
            ? MOTION_STAGGER.expressive
            : MOTION_STAGGER.normal
          : 0,
        ease: mode === 'editorial' ? MOTION_EASE.entrance : MOTION_EASE.standard,
        clearProps: 'transform,clipPath',
        scrollTrigger: {
          trigger: el,
          start: triggerStart,
          once: true,
        },
      };

      if (mode === 'up' || mode === 'rise' || mode === 'group' || mode === 'stagger') {
        fromVars.y = dist;
      } else if (mode === 'left' || mode === 'directional-left') {
        fromVars.x = compact ? 0 : -dist;
        if (compact) fromVars.y = dist;
      } else if (mode === 'right' || mode === 'directional-right') {
        fromVars.x = compact ? 0 : dist;
        if (compact) fromVars.y = dist;
      } else if (mode === 'scale') {
        fromVars.scale = 0.965;
      } else if (mode === 'editorial') {
        fromVars.y = dist;
        fromVars.scale = 0.985;
      } else if (mode === 'mask') {
        fromVars.clipPath = compact
          ? undefined
          : 'inset(0% 0% 100% 0%)';
        fromVars.y = compact ? dist : 10;
      } else if (mode === 'line') {
        fromVars.scaleX = 0;
        fromVars.transformOrigin = 'left center';
      }

      const anim = gsap.from(targets, fromVars);
      return () => anim.kill();
    },
    {
      scope: ref,
      revertOnUpdate: true,
      dependencies: [delay, mode, reducedMotion, compact, staggerChildren, parentOwned, triggerStart],
    },
  );

  return (
    <div ref={ref} data-choreo={parentOwned ? 'body' : undefined} className={className}>
      {children}
    </div>
  );
}
