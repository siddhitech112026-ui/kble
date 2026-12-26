'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import type { ProcessStage } from '@/content/site-content';
import { useMotionContext } from '@/components/motion/MotionProvider';
import { MOTION_EASE } from '@/lib/motion/tokens';

gsap.registerPlugin(ScrollTrigger);

export function ProcessTimeline({
  stages,
  detailed = false,
}: {
  stages: ProcessStage[];
  detailed?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useMotionContext();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || reducedMotion) return;

      const line = root.querySelector('.process-progress-line');
      const cards = root.querySelectorAll('.process-stage-card');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 82%',
          once: true,
        },
      });

      if (line) {
        tl.fromTo(
          line,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.85, ease: MOTION_EASE.entrance, clearProps: 'transform' }
        );
      }

      if (cards.length) {
        tl.from(
          cards,
          {
            y: 22,
            opacity: 0,
            duration: 0.58,
            stagger: 0.1,
            ease: MOTION_EASE.entrance,
            clearProps: 'transform,opacity',
          },
          0.12
        );
      }

      return () => tl.kill();
    },
    { scope: ref, dependencies: [reducedMotion] }
  );

  return (
    <div ref={ref} className="relative mt-12">
      {/* Desktop horizontal connecting rail */}
      <div
        aria-hidden="true"
        className="mb-8 hidden h-[2px] w-full bg-[#101827]/12 lg:block"
      >
        <div className="process-progress-line h-full w-full bg-gradient-to-r from-[#B51F32] via-[#C5A059] to-[#101827]" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage) => (
          <article
            key={stage.index}
            className="process-stage-card border-t-2 border-[#101827]/20 bg-[#FAF8F3] pt-6 lg:border-t-0 lg:pt-0"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-7 w-7 items-center justify-center border border-[#86672E]/50 font-mono text-xs font-bold text-[#86672E]">
                {stage.index}
              </span>
              <span className="h-[1px] flex-1 bg-[#101827]/10" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-[#101827]">{stage.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{stage.summary}</p>
            {detailed && (
              <p className="mt-3 border-t border-[#101827]/10 pt-3 text-xs leading-relaxed text-[#475569]/90">
                {stage.detail}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
