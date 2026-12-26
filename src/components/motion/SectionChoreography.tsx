'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MOTION_DISTANCE, MOTION_DURATION, MOTION_EASE, MOTION_STAGGER } from '@/lib/motion/tokens';
import { useIsCompactViewport, useReducedMotion } from '@/lib/motion/useReducedMotion';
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
  const reduced = useReducedMotion();
  const compact = useIsCompactViewport();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || reduced) return;

      ensureGsapRegistered();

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
              start: 'top 84%',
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
            duration: MOTION_DURATION.interaction,
            clearProps: 'transform',
          },
          pos,
        );
        pos += 0.06;
      }

      if (images.length) {
        if (compact) {
          tl.from(
            images,
            {
              opacity: 0.25,
              scale: 1.03,
              duration: MOTION_DURATION.sectionReveal,
              clearProps: 'transform,opacity',
            },
            pos,
          );
        } else {
          tl.fromTo(
            images,
            { clipPath: 'inset(6% 4% 6% 4% round 28px)', scale: 1.055, opacity: 0.35 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 0px)',
              scale: 1,
              opacity: 1,
              duration: MOTION_DURATION.imageReveal,
              clearProps: 'clipPath,transform,opacity',
            },
            pos,
          );
        }
      }

      if (eyebrow.length) {
        tl.from(
          eyebrow,
          {
            x: compact ? 0 : -12,
            y: compact ? 8 : 0,
            duration: MOTION_DURATION.interaction,
            clearProps: 'transform',
          },
          pos + 0.04,
        );
      }

      if (heading.length) {
        tl.from(
          heading,
          {
            y: isKannada ? MOTION_DISTANCE.subtle : MOTION_DISTANCE.reveal,
            duration: MOTION_DURATION.sectionReveal,
            stagger: MOTION_STAGGER.tight,
            clearProps: 'transform',
          },
          pos + 0.1,
        );
      }

      if (body.length) {
        tl.from(
          body,
          {
            y: MOTION_DISTANCE.subtle,
            duration: MOTION_DURATION.sectionReveal,
            stagger: MOTION_STAGGER.tight,
            clearProps: 'transform',
          },
          pos + 0.18,
        );
      }

      if (cta.length) {
        tl.from(
          cta,
          {
            y: 10,
            duration: MOTION_DURATION.interaction,
            stagger: MOTION_STAGGER.tight,
            clearProps: 'transform',
          },
          pos + 0.24,
        );
      }

      if (items.length) {
        tl.from(
          items,
          {
            y: compact ? 10 : MOTION_DISTANCE.reveal,
            duration: MOTION_DURATION.sectionReveal,
            stagger: MOTION_STAGGER.normal,
            clearProps: 'transform',
          },
          pos + 0.16,
        );
      }

      return () => {
        tl.kill();
      };
    },
    {
      scope: ref,
      revertOnUpdate: true,
      dependencies: [reduced, compact, triggerOnScroll, isKannada],
    },
  );

  return (
    <OrchestrationProvider active={!reduced}>
      <Tag ref={ref as React.Ref<never>} className={className}>
        {children}
      </Tag>
    </OrchestrationProvider>
  );
}
