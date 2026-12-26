'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useMotionContext } from './MotionProvider';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';

gsap.registerPlugin(SplitText, ScrollTrigger);

interface RevealTextProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span';
  className?: string;
  mode?: 'lines' | 'words' | 'block';
  triggerOnScroll?: boolean;
  delay?: number;
}

/**
 * Masked GSAP SplitText reveal for English typography.
 * Automatically disables character/word splitting on Kannada (`locale === 'kn'`)
 * to preserve complex-script shaping and ligatures.
 */
export function RevealText({
  children,
  as: Tag = 'div',
  className = '',
  mode = 'lines',
  triggerOnScroll = true,
  delay = 0,
}: RevealTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { reducedMotion, locale } = useMotionContext();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reducedMotion) return;

      const effectiveMode = locale === 'kn' ? 'block' : mode;
      let splitInstance: SplitText | null = null;
      let anim: gsap.core.Tween | null = null;

      const scrollConfig = triggerOnScroll
        ? {
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        : {};

      if (effectiveMode === 'block') {
        anim = gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: MOTION_DURATION.textReveal,
          delay,
          ease: MOTION_EASE.entrance,
          clearProps: 'transform,opacity',
          ...scrollConfig,
        });
      } else {
        splitInstance = new SplitText(el, {
          type: effectiveMode === 'words' ? 'words,lines' : 'lines',
          mask: 'lines',
          linesClass: 'kbl-split-line',
        });

        const targets =
          effectiveMode === 'words' ? splitInstance.words : splitInstance.lines;

        if (targets.length > 0) {
          anim = gsap.from(targets, {
            yPercent: 108,
            opacity: 0,
            duration: MOTION_DURATION.textReveal,
            stagger: MOTION_DURATION.stagger,
            delay,
            ease: MOTION_EASE.entrance,
            clearProps: 'transform,opacity',
            ...scrollConfig,
          });
        }
      }

      return () => {
        anim?.kill();
        splitInstance?.revert();
      };
    },
    { scope: ref, dependencies: [locale, mode, reducedMotion, triggerOnScroll, delay] }
  );

  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
