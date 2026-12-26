'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import type { ProcessStage } from '@/content/site-content';
import { MOTION_DISTANCE, MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';
import { useIsCompactViewport, useReducedMotion } from '@/lib/motion/useReducedMotion';
import { ensureGsapRegistered } from '@/lib/motion/orchestration';

export function ProcessTimeline({
  stages,
  detailed = false,
}: {
  stages: ProcessStage[];
  detailed?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reduce = useReducedMotion();
  const compact = useIsCompactViewport();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || reduce) return;

      ensureGsapRegistered();

      const cards = root.querySelectorAll<HTMLElement>('article');
      const badges = root.querySelectorAll<HTMLElement>('article b');
      const path = pathRef.current;

      const tl = gsap.timeline({
        defaults: { ease: MOTION_EASE.entrance },
        scrollTrigger: {
          trigger: root,
          start: 'top 82%',
          once: true,
        },
      });

      if (path && !compact) {
        tl.fromTo(
          path,
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            duration: 1.05,
            ease: MOTION_EASE.standard,
            clearProps: 'strokeDashoffset,strokeDasharray',
          },
          0,
        );
      }

      if (badges.length) {
        tl.from(
          badges,
          {
            scale: 0.86,
            duration: MOTION_DURATION.interaction,
            stagger: 0.14,
            clearProps: 'transform',
          },
          0.05,
        );
      }

      if (cards.length) {
        tl.from(
          cards,
          {
            y: compact ? MOTION_DISTANCE.subtle : 16,
            duration: MOTION_DURATION.sectionReveal,
            stagger: 0.14,
            clearProps: 'transform',
          },
          0.08,
        );
      }

      return () => {
        tl.kill();
      };
    },
    { scope: rootRef, revertOnUpdate: true, dependencies: [reduce, compact, stages] },
  );

  return (
    <div ref={rootRef} className="milestones">
      <svg viewBox="0 0 900 60" preserveAspectRatio="none" aria-hidden>
        <path ref={pathRef} d="M0 30 Q150 -20 300 30 T600 30 T900 30" />
      </svg>
      {stages.map((s) => (
        <article key={s.index}>
          <b>{s.index}</b>
          <h3>{s.title}</h3>
          <p>{s.summary}</p>
          {detailed && <p>{s.detail}</p>}
        </article>
      ))}
    </div>
  );
}
