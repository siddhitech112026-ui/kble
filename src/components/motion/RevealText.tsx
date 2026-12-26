'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import type { Locale } from '@/config/business';
import { MOTION_DISTANCE, MOTION_DURATION, MOTION_EASE, MOTION_STAGGER } from '@/lib/motion/tokens';
import { detectIsKannada, useIsCompactViewport, useReducedMotion } from '@/lib/motion/useReducedMotion';
import { ensureGsapRegistered, useIsParentOrchestrated } from '@/lib/motion/orchestration';

export type RevealTextVariant =
  | 'hero'
  | 'editorial'
  | 'section'
  | 'supporting'
  | 'accent'
  | 'number';

interface RevealTextProps {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span';
  variant?: RevealTextVariant;
  locale?: Locale;
  children: React.ReactNode;
  className?: string;
  triggerOnScroll?: boolean;
  delay?: number;
  orchestrated?: boolean;
}

export function RevealText({
  as: Tag = 'div',
  variant = 'section',
  locale,
  children,
  className = '',
  triggerOnScroll = true,
  delay = 0,
  orchestrated,
}: RevealTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const compact = useIsCompactViewport();
  const parentOwned = useIsParentOrchestrated(orchestrated);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced || parentOwned) return;

      ensureGsapRegistered();

      const isKannada = detectIsKannada(locale);
      let cancelled = false;
      let splitInstance: SplitText | null = null;
      let activeTween: gsap.core.Tween | null = null;

      const scrollTriggerConfig = triggerOnScroll
        ? {
            trigger: el,
            start: 'top 88%',
            once: true,
          }
        : undefined;

      // Kannada and supporting/number/accent variants use whole-block transforms
      // to protect conjunct glyphs, vowel signs, and descenders from clipping.
      const useLineSplit =
        !isKannada && !compact && (variant === 'hero' || variant === 'editorial');

      if (useLineSplit) {
        let hasAnimated = false;
        const initSplit = async () => {
          try {
            await document.fonts.ready;
          } catch {
            // Proceed safely if document.fonts is unavailable
          }
          if (cancelled || !ref.current) return;

          splitInstance = SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            aria: 'auto',
            autoSplit: true,
            onSplit(self) {
              if (hasAnimated || cancelled) {
                gsap.set(self.lines, { yPercent: 0, opacity: 1 });
                return;
              }
              hasAnimated = true;
              const tween = gsap.from(self.lines, {
                yPercent: 105,
                duration: variant === 'hero' ? MOTION_DURATION.textReveal : MOTION_DURATION.sectionReveal,
                stagger: MOTION_STAGGER.normal,
                delay,
                ease: MOTION_EASE.entrance,
                clearProps: 'transform',
                scrollTrigger: scrollTriggerConfig,
              });
              activeTween = tween;
              return tween;
            },
          });
        };

        void initSplit();
      } else {
        const yOffset =
          variant === 'number'
            ? MOTION_DISTANCE.subtle
            : variant === 'supporting'
              ? MOTION_DISTANCE.subtle
              : isKannada
                ? MOTION_DISTANCE.subtle
                : MOTION_DISTANCE.reveal;

        activeTween = gsap.from(el, {
          y: variant === 'accent' ? 0 : yOffset,
          x: variant === 'accent' ? -MOTION_DISTANCE.subtle : 0,
          duration:
            variant === 'supporting' ? MOTION_DURATION.sectionReveal : MOTION_DURATION.textReveal,
          delay,
          ease: MOTION_EASE.entrance,
          clearProps: 'transform',
          scrollTrigger: scrollTriggerConfig,
        });
      }

      return () => {
        cancelled = true;
        activeTween?.kill();
        splitInstance?.revert();
      };
    },
    {
      scope: ref,
      revertOnUpdate: true,
      dependencies: [variant, locale, triggerOnScroll, delay, reduced, compact, parentOwned],
    },
  );

  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-choreo={parentOwned ? 'heading' : undefined}
      className={className}
    >
      {children}
    </Tag>
  );
}
