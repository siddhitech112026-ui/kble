'use client';

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { localePath, type Locale } from '@/config/business';
import { SERVICE_DIVISIONS } from '@/content/services';
import { SITE_CONTENT } from '@/content/site-content';
import { useMotionContext } from '@/components/motion/MotionProvider';
import { AnimatedLink } from '@/components/motion/AnimatedLink';
import { MOTION_DURATION, MOTION_EASE, MOTION_SPRING } from '@/lib/motion/tokens';

export function ServiceShowroom({ locale }: { locale: Locale }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useMotionContext();

  const content = SITE_CONTENT[locale];
  const current = SERVICE_DIVISIONS[activeIndex];
  const total = SERVICE_DIVISIONS.length;

  useGSAP(
    () => {
      if (reducedMotion || !mediaRef.current || !copyRef.current) return;

      gsap.killTweensOf([mediaRef.current, copyRef.current]);
      const img = mediaRef.current.querySelector('img');
      if (img) gsap.killTweensOf(img);

      const tl = gsap.timeline();
      tl.fromTo(
        mediaRef.current,
        { clipPath: 'inset(0% 100% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.65,
          ease: MOTION_EASE.curtain,
          clearProps: 'clipPath',
        }
      );

      if (img) {
        tl.fromTo(
          img,
          { scale: 1.07 },
          { scale: 1, duration: 0.75, ease: MOTION_EASE.entrance, clearProps: 'transform' },
          0
        );
      }

      const items = copyRef.current.querySelectorAll('.showroom-stagger');
      if (items.length) {
        tl.fromTo(
          items,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: MOTION_DURATION.stagger * 0.7,
            ease: MOTION_EASE.entrance,
            clearProps: 'transform,opacity',
          },
          0.08
        );
      }

      return () => tl.kill();
    },
    { scope: panelRef, dependencies: [activeIndex, locale, reducedMotion] }
  );

  const selectIndex = (next: number) => {
    setActiveIndex((next + total) % total);
  };

  const onTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectIndex(idx + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectIndex(idx - 1);
    }
  };

  return (
    <section
      id="kbl-showroom"
      className="bg-[#101827] py-20 text-[#FAF8F3] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#C5A059]" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C5A059]">
                {content.showroom.eyebrow}
              </span>
            </div>
            <h2 className="kbl-h2 text-[#FAF8F3]">
              {content.showroom.titleStart}{' '}
              <span className="kbl-editorial-accent block text-[#C5A059] sm:inline">
                {content.showroom.titleAccent}
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#FAF8F3]/75 lg:text-right">
              {content.showroom.subtitle}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectIndex(activeIndex - 1)}
                aria-label={content.showroom.previousLabel}
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-[#FAF8F3] transition-colors hover:border-[#C5A059] hover:text-[#C5A059]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="px-3 font-mono text-xs tracking-[0.18em] text-[#C5A059]">
                {current.index} / 0{total}
              </span>
              <button
                type="button"
                onClick={() => selectIndex(activeIndex + 1)}
                aria-label={content.showroom.nextLabel}
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-[#FAF8F3] transition-colors hover:border-[#C5A059] hover:text-[#C5A059]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Motion Shared-Layout Tabs */}
        <div
          role="tablist"
          aria-label={content.showroom.eyebrow}
          className="mt-10 flex gap-2 overflow-x-auto border-b border-white/15 pb-px sm:gap-6"
        >
          {SERVICE_DIVISIONS.map((service, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={service.slug}
                role="tab"
                id={`showroom-tab-${service.slug}`}
                aria-selected={isSelected}
                aria-controls="kbl-showroom-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => onTabKeyDown(e, idx)}
                className={`relative shrink-0 px-2 pb-4 pt-2 text-left text-xs font-semibold uppercase tracking-[0.14em] transition-colors sm:px-1 ${
                  isSelected ? 'text-[#FAF8F3]' : 'text-[#FAF8F3]/60 hover:text-[#FAF8F3]'
                }`}
              >
                <span className="mr-2 font-mono text-[10px] text-[#C5A059]">{service.index}</span>
                <span>{service.short[locale]}</span>
                {isSelected && (
                  <motion.span
                    layoutId="kbl-showroom-tab-indicator"
                    transition={MOTION_SPRING.tabIndicator}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C5A059]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* GSAP-Scoped Showroom Stage */}
        <div
          id="kbl-showroom-panel"
          role="tabpanel"
          aria-labelledby={`showroom-tab-${current.slug}`}
          ref={panelRef}
          className="mt-10 grid overflow-hidden border border-white/12 bg-[#162135] lg:grid-cols-12"
        >
          <div
            ref={mediaRef}
            className="relative aspect-[16/10] bg-[#090F1A] lg:col-span-7 lg:aspect-auto lg:min-h-[450px]"
          >
            <img
              src={current.image}
              alt={current.imageAlt[locale]}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090F1A]/80 via-[#090F1A]/15 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#FAF8F3]">
              <span className="text-[#C5A059]">{current.category[locale]}</span>
              <span className="font-mono">{current.index} / 0{total}</span>
            </div>
          </div>

          <div
            ref={copyRef}
            className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5 lg:p-12"
          >
            <div>
              <p className="showroom-stagger text-[10px] font-bold uppercase tracking-[0.22em] text-[#C5A059]">
                {current.index} · {current.name[locale]}
              </p>
              <h3 className="showroom-stagger mt-3 font-display text-2xl font-bold leading-tight text-[#FAF8F3] sm:text-3xl">
                {current.headline[locale]}{' '}
                <span className="kbl-editorial-accent text-[#C5A059]">
                  {current.headlineAccent[locale]}
                </span>
              </h3>
              <p className="showroom-stagger mt-4 text-sm leading-relaxed text-[#FAF8F3]/75 sm:text-base">
                {current.desc[locale]}
              </p>

              <div className="showroom-stagger mt-6">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#FAF8F3]/60">
                  {content.showroom.highlightsLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {current.items[locale].slice(0, 4).map((item) => (
                    <span
                      key={item}
                      className="border border-white/15 bg-[#090F1A]/50 px-3 py-1.5 text-xs text-[#FAF8F3]/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="showroom-stagger mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
              <AnimatedLink
                href={localePath(locale, `/services/${current.slug}`)}
                className="group inline-flex items-center gap-2.5 bg-[#B51F32] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF8F3] transition-colors hover:bg-[#961828]"
              >
                <span>
                  {content.showroom.explorePrefix} {current.short[locale]}
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </AnimatedLink>
              <AnimatedLink
                href={`${localePath(locale, '/enquiry')}?service=${encodeURIComponent(current.slug)}`}
                underline
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C5A059]"
              >
                {content.nav.cta}
              </AnimatedLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
