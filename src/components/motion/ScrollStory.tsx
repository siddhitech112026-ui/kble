'use client';

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useMotionContext } from './MotionProvider';
import type { StoryChapter } from '@/content/site-content';

gsap.registerPlugin(ScrollTrigger);

interface ScrollStoryProps {
  chapters: StoryChapter[];
  footnote: string;
}

/**
 * Sticky desktop visual storytelling paired with naturally scrolling chapters.
 * Falls back cleanly to stacked editorial cards on mobile and tablet (<1024px)
 * and never hijacks or traps user scrolling.
 */
export function ScrollStory({ chapters, footnote }: ScrollStoryProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { reducedMotion } = useMotionContext();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const items = container.querySelectorAll('.kbl-story-chapter');
        items.forEach((item, idx) => {
          ScrollTrigger.create({
            trigger: item,
            start: 'top 54%',
            end: 'bottom 46%',
            onEnter: () => setActiveIndex(idx),
            onEnterBack: () => setActiveIndex(idx),
          });
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [chapters.length, reducedMotion] }
  );

  const current = chapters[activeIndex] ?? chapters[0];

  return (
    <div ref={containerRef} className="mt-14">
      {/* Desktop: Sticky Visual Stage + Scrolling Editorial Chapters */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <div className="sticky top-28">
            <div className="relative aspect-[16/11] overflow-hidden border border-[#101827]/10 bg-[#101827]">
              {chapters.map((chapter, idx) => (
                <img
                  key={chapter.number}
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    idx === activeIndex
                      ? 'scale-100 opacity-100'
                      : 'pointer-events-none scale-[1.03] opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#090F1A]/85 via-[#090F1A]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-7 text-[#FAF8F3]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A059]">
                    {current.number} · {current.tag}
                  </p>
                  <p className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white">
                    {current.title}
                  </p>
                </div>
                <span className="font-mono text-xs tracking-[0.2em] text-[#FAF8F3]/75">
                  0{activeIndex + 1} / 0{chapters.length}
                </span>
              </div>
            </div>

            {/* Chapter Progress Bar */}
            <div className="mt-5 flex items-center gap-3">
              {chapters.map((chapter, idx) => (
                <button
                  key={chapter.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`${chapter.number} ${chapter.title}`}
                  className="group flex flex-1 flex-col gap-1.5 text-left"
                >
                  <span
                    className={`block h-[2px] w-full transition-colors duration-300 ${
                      idx === activeIndex
                        ? 'bg-[#B51F32]'
                        : idx < activeIndex
                          ? 'bg-[#86672E]/70'
                          : 'bg-[#101827]/15 group-hover:bg-[#101827]/35'
                    }`}
                  />
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                      idx === activeIndex ? 'text-[#101827]' : 'text-[#475569]'
                    }`}
                  >
                    {chapter.number.split('/')[1]?.trim() || chapter.number}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8 lg:col-span-6">
          {chapters.map((chapter, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={chapter.number}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`kbl-story-chapter border-t border-[#101827]/15 py-12 transition-opacity duration-500 ${
                  isActive ? 'opacity-100' : 'opacity-65 hover:opacity-90'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em]">
                  <span className="text-[#86672E]">{chapter.number}</span>
                  <span className="text-[#475569]">{chapter.tag}</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#101827]">
                  {chapter.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#475569]">
                  {chapter.description}
                </p>
                <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#101827]">
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#B51F32]" />
                  {chapter.servicesLabel}
                </p>
              </article>
            );
          })}
          <p className="border-t border-[#101827]/15 pt-6 text-xs text-[#475569]">{footnote}</p>
        </div>
      </div>

      {/* Mobile & Tablet: Natural Stacked Editorial Cards */}
      <div className="grid gap-8 md:grid-cols-2 lg:hidden">
        {chapters.map((chapter) => (
          <article
            key={chapter.number}
            className="overflow-hidden border border-[#101827]/12 bg-[#FAF8F3]"
          >
            <div className="relative aspect-[16/10] bg-[#101827]">
              <img
                src={chapter.image}
                alt={chapter.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090F1A]/75 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                {chapter.number}
              </span>
            </div>
            <div className="p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#86672E]">
                {chapter.tag}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#101827]">
                {chapter.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {chapter.description}
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#101827]">
                {chapter.servicesLabel}
              </p>
            </div>
          </article>
        ))}
        <p className="text-xs text-[#475569] md:col-span-2">{footnote}</p>
      </div>
    </div>
  );
}
