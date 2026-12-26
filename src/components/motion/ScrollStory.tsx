'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import type { StoryChapter } from '@/content/site-content';
import { MOTION_EASE } from '@/lib/motion/tokens';
import { useMotionProfile } from '@/lib/motion/useReducedMotion';
import { RevealImage } from './RevealImage';
import { Photo } from './RevealImage';

export function ScrollStory({
  chapters,
  footnote,
}: {
  chapters: StoryChapter[];
  footnote: string;
}) {
  const [current, set] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const profile = useMotionProfile();
  const reduced = profile === 'reduced';

  // Use lightweight IntersectionObserver + fallback scroll check without body ResizeObserver loops
  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const items = Array.from(container.querySelectorAll<HTMLElement>('article'));
    if (!items.length) return;

    const visibleSet = new Set<number>();

    const selectClosest = () => {
      const targetY = window.innerHeight * 0.48;
      let best = 0;
      let bestDist = Infinity;

      items.forEach((item, idx) => {
        const rect = item.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.65) {
          const dist = Math.abs(rect.top + rect.height * 0.35 - targetY);
          if (visibleSet.has(idx) ? dist < bestDist + 80 : dist < bestDist) {
            bestDist = dist;
            best = idx;
          }
        }
      });

      set((prev) => (prev === best ? prev : best));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idx = items.indexOf(entry.target as HTMLElement);
          if (idx >= 0) {
            if (entry.isIntersecting) visibleSet.add(idx);
            else visibleSet.delete(idx);
          }
        }
        selectClosest();
      },
      { rootMargin: '-25% 0px -35% 0px', threshold: [0, 0.25, 0.5] },
    );

    items.forEach((el) => observer.observe(el));

    let raf = 0;
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0;
        selectClosest();
      });
    };

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue, { passive: true });
    selectClosest();

    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [chapters]);

  const activeChapter = chapters[current] ?? chapters[0];
  const progressRatio = (current + 1) / Math.max(1, chapters.length);

  return (
    <>
      {/* Mobile & Portrait Tablet sticky narrative HUD */}
      <div className="mobile-story-hud" aria-hidden="true">
        <div className="mobile-story-hud-inner">
          <span className="mobile-story-index">0{current + 1} / 0{chapters.length}</span>
          <span className="mobile-story-title">{activeChapter?.title}</span>
        </div>
        <div className="mobile-story-track">
          <div
            className="mobile-story-fill"
            style={{ transform: `scaleX(${progressRatio})` }}
          />
        </div>
      </div>

      <div ref={root} className="journey">
        <div className="sticky-stage" aria-hidden>
          {chapters.map((c, i) => (
            <Photo
              key={c.number}
              src={c.image}
              alt=""
              sizes="(max-width: 899px) 92vw, 46vw"
              data-current={current === i}
            />
          ))}
          <svg viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              pathLength="4"
              strokeDasharray="4"
              strokeDashoffset={3 - current}
            />
          </svg>
          <motion.b
            key={current}
            initial={reduced ? false : { opacity: 0.4, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduced ? { duration: 0 } : { duration: 0.24, ease: MOTION_EASE.expressiveTuple }
            }
          >
            0{current + 1}
          </motion.b>
        </div>

        <div className="journey-chapters">
          {chapters.map((c, i) => (
            <article key={c.number} data-current={current === i}>
              <div className="journey-mobile-media">
                <RevealImage
                  src={c.image}
                  alt={c.imageAlt}
                  variant="curtain"
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 899px) 92vw, 46vw"
                />
              </div>
              <div className="kicker">{c.number}</div>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
              <strong>{c.servicesLabel}</strong>
            </article>
          ))}
        </div>
      </div>
      <p className="text-sm text-[#475569]">{footnote}</p>
    </>
  );
}
