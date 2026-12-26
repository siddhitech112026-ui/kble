'use client';
import type { ProcessStage } from '@/content/site-content';
import { motion } from 'motion/react';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
export function ProcessTimeline({
  stages,
  detailed = false,
}: {
  stages: ProcessStage[];
  detailed?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="milestones">
      <svg viewBox="0 0 900 60" preserveAspectRatio="none" aria-hidden>
        <motion.path
          initial={{ pathLength: reduce ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: reduce ? 0 : 1 }}
          d="M0 30 Q150 -20 300 30 T600 30 T900 30"
        />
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
