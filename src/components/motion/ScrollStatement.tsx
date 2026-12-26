'use client';

import React, { useMemo, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import type { Locale } from '@/config/business';
import { detectIsKannada, useReducedMotion } from '@/lib/motion/useReducedMotion';
import { ensureGsapRegistered } from '@/lib/motion/orchestration';

/**
 * Progressive scroll-linked statement emphasis.
 * - Uses accessible Slate (#475569, >7:1 on Warm Ivory) transitioning to Navy (#101827)
 *   and Ink Gold (#795922, >5.8:1) so contrast remains WCAG AA compliant at every scroll position.
 * - Splits only at whitespace so Kannada conjuncts and vowel signs remain intact.
 */
export function ScrollStatement({
  text,
  className,
  locale,
}: {
  text: string;
  className: string;
  locale?: Locale;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();

  const segments = useMemo(() => {
    const tokens = text.trim().split(/\s+/);
    const startAccent = Math.floor(tokens.length / 3);
    const endAccent = Math.ceil((tokens.length * 2) / 3);
    return tokens.map((token, idx) => ({
      token,
      isAccent: idx >= startAccent && idx < endAccent,
    }));
  }, [text]);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;

      ensureGsapRegistered();
      const isKannada = detectIsKannada(locale);
      const targets = el.querySelectorAll<HTMLElement>('[data-statement-word]');
      if (!targets.length) return;

      const tween = gsap.fromTo(
        targets,
        {
          color: '#475569',
        },
        {
          color: (_i: number, target: HTMLElement) =>
            target.dataset.accent === 'true' ? '#795922' : '#101827',
          stagger: isKannada ? 0.08 : 0.05,
          ease: 'none',
          clearProps: 'color',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            end: 'bottom 48%',
            scrub: 0.35,
          },
        },
      );

      return () => tween.kill();
    },
    {
      scope: ref,
      revertOnUpdate: true,
      dependencies: [text, locale, reduced],
    },
  );

  return (
    <p ref={ref} className={className}>
      {segments.map((seg, i) => (
        <React.Fragment key={`${seg.token}-${i}`}>
          <span
            data-statement-word=""
            data-accent={seg.isAccent ? 'true' : undefined}
            className={seg.isAccent ? 'text-[#795922]' : undefined}
          >
            {seg.token}
          </span>
          {i < segments.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </p>
  );
}
