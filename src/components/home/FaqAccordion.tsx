'use client';

import React, { useState } from 'react';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import type { FaqEntry } from '@/content/site-content';
import { MOTION_EASE } from '@/lib/motion/tokens';

export function FaqAccordion({ items }: { items: FaqEntry[] }) {
  const reduce = useReducedMotion();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="faq">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        const panelId = `kbl-faq-panel-${idx}`;
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#B51F32]"
            >
              <span className="font-display text-base font-bold text-[#101827] sm:text-[17px]">
                {item.q}
              </span>
              <span
                aria-hidden="true"
                className={`inline-flex rounded-full h-8 w-8 shrink-0 items-center justify-center border border-[#101827]/20 text-[#795922] transition-transform duration-300 ${
                  isOpen ? ' border-[#B51F32] text-[#B51F32]' : ''
                }`}
              >
                <Plus className={isOpen ? 'h-4 w-4 rotate-45' : 'h-4 w-4'} />
              </span>
            </button>

            <motion.div
              id={panelId}
              initial={false}
              inert={!isOpen}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.28, ease: MOTION_EASE.expressiveTuple }}
              className="overflow-hidden"
            >
              <p className="pb-6 pr-10 text-sm leading-relaxed text-[#475569]">{item.a}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
