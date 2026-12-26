'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { getProfileMetrics, MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';
import { useMotionProfile } from '@/lib/motion/useReducedMotion';
import { ensureGsapRegistered, OrchestrationProvider } from '@/lib/motion/orchestration';

/**
 * Single-owner section timeline orchestrating child markers:
 * - [data-choreo="frame"]
 * - [data-choreo="image"] (animates inner .kbl-reveal-media so hover img scales stay independent)
 * - [data-choreo="eyebrow"]
 * - [data-choreo="heading"]
 * - [data-choreo="body"]
 * - [data-choreo="cta"]
 * - [data-choreo="item"]
 */
export function SectionChoreography({
  children,
  className = '',
  as: Tag = 'div',
  triggerOnScroll = true,
  isKannada = false,
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article';
  triggerOnScroll?: boolean;
  isKannada?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const hasPlayedRef = useRef(false);
  const profile = useMotionProfile();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || profile === 'reduced' || hasPlayedRef.current) return;

      ensureGsapRegistered();
      hasPlayedRef.current = true;

      const metrics = getProfileMetrics(profile);
      const isAdaptive = profile === 'adaptive';

      const frame = root.querySelectorAll('[data-choreo="frame"]');
      const images = root.querySelectorAll('[data-choreo="image"] .kbl-reveal-media');
      const eyebrow = root.querySelectorAll('[data-choreo="eyebrow"]');
      const heading = root.querySelectorAll('[data-choreo="heading"]');
      const body = root.querySelectorAll('[data-choreo="body"]');
      const cta = root.querySelectorAll('[data-choreo="cta"]');
      const items = root.querySelectorAll('[data-choreo="item"]');

      const tl = gsap.timeline({
        defaults: { ease: MOTION_EASE.entrance },
        scrollTrigger: triggerOnScroll
          ? {
              trigger: root,
              start: 'top 86%',
              once: true,
            }
          : undefined,
      });

      let pos = 0;

      if (frame.length) {
        tl.from(
          frame,
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: MOTION_DURATION.interaction * metrics.durationScale,
            clearProps: 'transform',
          },
          pos,
        );
        pos += 0.05;
      }

      if (images.length) {
        tl.fromTo(
          images,
          {
            clipPath: isAdaptive
              ? 'inset(5% 3% 5% 3% round 22px)'
              : 'inset(6% 4% 6% 4% round 28px)',
            scale: isAdaptive ? 1.04 : 1.055,
            opacity: 0.45,
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            scale: 1,
            opacity: 1,
            duration: MOTION_DURATION.imageReveal * metrics.durationScale,
            clearProps: 'clipPath,transform,opacity',
          },
          pos,
        );
      }

      if (eyebrow.length) {
        tl.from(
          eyebrow,
          {
            x: isAdaptive ? 0 : -metrics.subtle,
            y: isAdaptive ? metrics.subtle : 0,
            duration: MOTION_DURATION.interaction * metrics.durationScale,
            clearProps: 'transform',
          },
          pos + 0.04,
        );
      }

      if (heading.length) {
        tl.from(
          heading,
          {
            y: isKannada ? metrics.subtle : metrics.reveal,
            duration: MOTION_DURATION.sectionReveal * metrics.durationScale,
            stagger: metrics.staggerTight,
            clearProps: 'transform',
          },
          pos + 0.08,
        );
      }

      if (body.length) {
        tl.from(
          body,
          {
            y: metrics.subtle,
            duration: MOTION_DURATION.sectionReveal * metrics.durationScale,
            stagger: metrics.staggerTight,
            clearProps: 'transform',
          },
          pos + 0.14,
        );
      }

      if (cta.length) {
        tl.from(
          cta,
          {
            y: metrics.subtle,
            duration: MOTION_DURATION.interaction * metrics.durationScale,
            stagger: metrics.staggerTight,
            clearProps: 'transform',
          },
          pos + 0.2,
        );
      }

      if (items.length) {
        tl.from(
          items,
          {
            y: metrics.reveal,
            duration: MOTION_DURATION.sectionReveal * metrics.durationScale,
            stagger: metrics.staggerNormal,
            clearProps: 'transform',
          },
          pos + 0.14,
        );
      }

      return () => {
        tl.kill();
      };
    },
    {
      scope: ref,
      revertOnUpdate: true,
      dependencies: [profile, triggerOnScroll, isKannada],
    },
  );

  return (
    <OrchestrationProvider active={profile !== 'reduced'}>
      <Tag ref={ref as React.Ref<never>} className={className}>
        {children}
      </Tag>
    </OrchestrationProvider>
  );
}
