'use client';

import React, { useId, useState } from 'react';
import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import type { FaqEntry } from '@/content/site-content';
import { controlSpring, MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

export function FaqAccordion({ items }: { items: FaqEntry[] }) {
  const reduce = useReducedMotion();
  const baseId = useId();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="faq">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        const panelId = `${baseId}-panel-${idx}`;
        return (
          <div key={item.q} data-open={isOpen}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="group flex min-h-[48px] w-full items-start justify-between gap-3 py-4 text-left transition-colors hover:text-[#B51F32] sm:items-center sm:gap-4 sm:py-5"
            >
              <span className="min-w-0 flex-1 font-display text-base font-bold text-[#101827] transition-colors group-hover:text-[#B51F32] sm:text-[17px]">
                {item.q}
              </span>
              {/* Keep outer circle stationary so rotated SVG stays strictly within button bounds */}
              <span
                aria-hidden="true"
                className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border transition-colors duration-200 sm:mt-0 ${
                  isOpen
                    ? 'border-[#B51F32] text-[#B51F32]'
                    : 'border-[#101827]/20 text-[#795922]'
                }`}
              >
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={reduce ? { duration: 0 } : controlSpring}
                  className="inline-flex"
                >
                  <Plus className="h-4 w-4" />
                </motion.span>
              </span>
            </button>

            <motion.div
              id={panelId}
              initial={false}
              inert={!isOpen}
              animate={{
                height: isOpen ? 'auto' : 0,
                opacity: isOpen ? 1 : 0,
              }}
              transition={{
                duration: reduce ? 0 : MOTION_DURATION.interaction,
                ease: MOTION_EASE.expressiveTuple,
              }}
              className="overflow-hidden"
            >
              <motion.p
                initial={false}
                animate={{ y: isOpen ? 0 : reduce ? 0 : -4 }}
                transition={{
                  duration: reduce ? 0 : 0.22,
                  ease: MOTION_EASE.expressiveTuple,
                }}
                className="pb-5 pr-2 text-sm leading-relaxed text-[#475569] sm:pb-6 sm:pr-8"
              >
                {item.a}
              </motion.p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
