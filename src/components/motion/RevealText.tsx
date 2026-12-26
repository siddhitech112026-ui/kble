'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import type { Locale } from '@/config/business';
import { getProfileMetrics, MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';
import { detectIsKannada, useMotionProfile } from '@/lib/motion/useReducedMotion';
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
  const hasPlayedRef = useRef(false);
  const profile = useMotionProfile();
  const parentOwned = useIsParentOrchestrated(orchestrated);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || profile === 'reduced' || parentOwned) return;

      ensureGsapRegistered();

      const isKannada = detectIsKannada(locale);
      const metrics = getProfileMetrics(profile);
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

      // Enable masked line reveals for English display typography across both desktop (full)
      // and mobile/tablet (adaptive), while keeping Kannada as whole unclipped blocks.
      const useLineSplit = !isKannada && (variant === 'hero' || variant === 'editorial');

      if (useLineSplit) {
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
              // Never replay entrance if fonts finish late or orientation/resize re-wraps lines
              if (hasPlayedRef.current || cancelled) {
                gsap.set(self.lines, { yPercent: 0 });
                return;
              }
              hasPlayedRef.current = true;
              const baseDur =
                variant === 'hero' ? MOTION_DURATION.textReveal : MOTION_DURATION.sectionReveal;
              const tween = gsap.from(self.lines, {
                yPercent: 105,
                duration: baseDur * metrics.durationScale,
                stagger: metrics.staggerNormal,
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
        if (hasPlayedRef.current) return;
        hasPlayedRef.current = true;

        const yOffset =
          variant === 'number' || variant === 'supporting' || isKannada
            ? metrics.subtle
            : metrics.reveal;

        const baseDur =
          variant === 'supporting' ? MOTION_DURATION.sectionReveal : MOTION_DURATION.textReveal;

        activeTween = gsap.from(el, {
          y: variant === 'accent' ? 0 : yOffset,
          x: variant === 'accent' ? -metrics.subtle : 0,
          duration: baseDur * metrics.durationScale,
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
      dependencies: [variant, locale, triggerOnScroll, delay, profile, parentOwned],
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
