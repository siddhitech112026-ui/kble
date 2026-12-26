'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import type { FaqEntry } from '@/content/site-content';
import { MOTION_EASE } from '@/lib/motion/tokens';

export function FaqAccordion({ items }: { items: FaqEntry[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#101827]/15 border-y border-[#101827]/15">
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
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#101827]/20 text-[#86672E] transition-transform duration-300 ${
                  isOpen ? 'rotate-45 border-[#B51F32] text-[#B51F32]' : ''
                }`}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: MOTION_EASE.expressiveTuple }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-10 text-sm leading-relaxed text-[#475569]">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
