'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import type { ProcessStage } from '@/content/site-content';
import { getProfileMetrics, MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';
import { useIsCompactViewport, useMotionProfile } from '@/lib/motion/useReducedMotion';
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
  const verticalRailRef = useRef<SVGLineElement>(null);
  const hasPlayedRef = useRef(false);

  const profile = useMotionProfile();
  const compact = useIsCompactViewport();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || profile === 'reduced' || hasPlayedRef.current) return;

      ensureGsapRegistered();
      hasPlayedRef.current = true;

      const metrics = getProfileMetrics(profile);
      const cards = root.querySelectorAll<HTMLElement>('article');
      const badges = root.querySelectorAll<HTMLElement>('article b');
      const path = pathRef.current;
      const vRail = verticalRailRef.current;

      const tl = gsap.timeline({
        defaults: { ease: MOTION_EASE.entrance },
        scrollTrigger: {
          trigger: root,
          start: 'top 84%',
          once: true,
        },
      });

      if (path && !compact) {
        tl.fromTo(
          path,
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            duration: 1.05 * metrics.durationScale,
            ease: MOTION_EASE.standard,
            clearProps: 'strokeDashoffset,strokeDasharray',
          },
          0,
        );
      }

      if (vRail && compact) {
        tl.fromTo(
          vRail,
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            duration: 0.95 * metrics.durationScale,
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
            duration: MOTION_DURATION.interaction * metrics.durationScale,
            stagger: 0.12 * metrics.durationScale,
            clearProps: 'transform',
          },
          0.04,
        );
      }

      if (cards.length) {
        tl.from(
          cards,
          {
            y: compact ? metrics.subtle : 16,
            duration: MOTION_DURATION.sectionReveal * metrics.durationScale,
            stagger: 0.12 * metrics.durationScale,
            clearProps: 'transform',
          },
          0.08,
        );
      }

      return () => {
        tl.kill();
      };
    },
    { scope: rootRef, revertOnUpdate: true, dependencies: [profile, compact, stages] },
  );

  return (
    <div ref={rootRef} className="milestones">
      <svg className="milestones-desktop-svg" viewBox="0 0 900 60" preserveAspectRatio="none" aria-hidden>
        <path ref={pathRef} d="M0 30 Q150 -20 300 30 T600 30 T900 30" />
      </svg>
      <svg className="milestones-mobile-rail" viewBox="0 0 4 400" preserveAspectRatio="none" aria-hidden>
        <line ref={verticalRailRef} x1="2" y1="0" x2="2" y2="400" />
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
