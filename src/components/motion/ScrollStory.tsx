'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import type { StoryChapter } from '@/content/site-content';
import { MOTION_EASE } from '@/lib/motion/tokens';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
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
  const reduced = useReducedMotion();

  useEffect(() => {
    const items = Array.from(root.current?.querySelectorAll('article') ?? []);
    let frame = 0;
    let previous = -1;

    function measure() {
      frame = 0;
      const next = items.reduce(
        (n, item, i) => (item.getBoundingClientRect().top <= innerHeight * 0.55 ? i : n),
        0,
      );
      if (next !== previous) {
        previous = next;
        set(next);
      }
    }

    function queue() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    const observer = new ResizeObserver(queue);
    observer.observe(document.body);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue, { passive: true });
    measure();

    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [chapters]);

  return (
    <>
      <div ref={root} className="journey">
        <div className="sticky-stage" aria-hidden>
          {chapters.map((c, i) => (
            <Photo key={c.number} src={c.image} alt="" data-current={current === i} />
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
        <div>
          {chapters.map((c, i) => (
            <article key={c.number} data-current={current === i}>
              <Photo src={c.image} alt={c.imageAlt} />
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
