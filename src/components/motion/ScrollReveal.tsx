'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { getProfileMetrics, MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';
import { useMotionProfile } from '@/lib/motion/useReducedMotion';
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
  const hasPlayedRef = useRef(false);
  const profile = useMotionProfile();
  const parentOwned = useIsParentOrchestrated(orchestrated);
  const mode = variant ?? direction;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || profile === 'reduced' || parentOwned || hasPlayedRef.current) return;

      ensureGsapRegistered();

      const targets = staggerChildren ? el.querySelectorAll(staggerChildren) : el;
      if (staggerChildren && (targets as NodeListOf<Element>).length === 0) return;

      hasPlayedRef.current = true;
      const metrics = getProfileMetrics(profile);
      const isAdaptive = profile === 'adaptive';
      const dist = metrics.reveal;

      const fromVars: gsap.TweenVars = {
        duration:
          (mode === 'editorial' ? MOTION_DURATION.textReveal : MOTION_DURATION.sectionReveal) *
          metrics.durationScale,
        delay,
        stagger: staggerChildren
          ? mode === 'editorial'
            ? metrics.staggerNormal
            : metrics.staggerTight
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
        fromVars.x = isAdaptive ? -metrics.subtle : -dist;
      } else if (mode === 'right' || mode === 'directional-right') {
        fromVars.x = isAdaptive ? metrics.subtle : dist;
      } else if (mode === 'scale') {
        fromVars.scale = isAdaptive ? 0.975 : 0.965;
      } else if (mode === 'editorial') {
        fromVars.y = dist;
        fromVars.scale = 0.985;
      } else if (mode === 'mask') {
        fromVars.clipPath = isAdaptive
          ? 'inset(0% 0% 80% 0%)'
          : 'inset(0% 0% 100% 0%)';
        fromVars.y = metrics.subtle;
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
      dependencies: [delay, mode, profile, staggerChildren, parentOwned, triggerStart],
    },
  );

  return (
    <div ref={ref} data-choreo={parentOwned ? 'body' : undefined} className={className}>
      {children}
    </div>
  );
}
