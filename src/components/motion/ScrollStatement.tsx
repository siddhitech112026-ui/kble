'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useMotionContext } from './MotionProvider';

gsap.registerPlugin(ScrollTrigger);

interface ScrollStatementProps {
  text: string;
  className?: string;
}

/**
 * Progressive scroll-scrubbed word emphasis for signature editorial statements.
 * Starts muted (yet WCAG readable) and brightens words progressively as the user scrolls.
 * Preserves Kannada ligatures by grouping by whitespace-delimited words without splitting glyphs.
 */
export function ScrollStatement({ text, className = '' }: ScrollStatementProps) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const { reducedMotion } = useMotionContext();
  const words = text.split(' ');

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reducedMotion) return;
      const spans = el.querySelectorAll('.kbl-scrub-word');
      if (!spans.length) return;

      const anim = gsap.fromTo(
        spans,
        { opacity: 0.28 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            end: 'bottom 45%',
            scrub: 0.4,
          },
        }
      );

      return () => anim.kill();
    },
    { scope: ref, dependencies: [reducedMotion, text] }
  );

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="kbl-scrub-word inline-block">{word}</span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </p>
  );
}
