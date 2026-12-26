'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { localePath, type Locale } from '@/config/business';
import { SITE_CONTENT } from '@/content/site-content';
import { useMotionContext } from '@/components/motion/MotionProvider';
import { AnimatedLink } from '@/components/motion/AnimatedLink';
import { RollingText } from '@/components/motion/RollingText';
import { MOTION_EASE } from '@/lib/motion/tokens';

gsap.registerPlugin(SplitText, ScrollTrigger);

export function HeroSection({ locale }: { locale: Locale }) {
  const heroRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useMotionContext();
  const content = SITE_CONTENT[locale];

  useGSAP(
    () => {
      const hero = heroRef.current;
      const headline = headlineRef.current;
      const mediaWrap = mediaWrapRef.current;
      if (!hero || !headline || reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.entrance } });
      let split: SplitText | null = null;

      tl.from('.hero-eyebrow', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        clearProps: 'transform,opacity',
      });

      if (locale === 'kn') {
        tl.from(
          headline,
          {
            y: 28,
            opacity: 0,
            duration: 0.72,
            clearProps: 'transform,opacity',
          },
          0.12
        );
      } else {
        split = new SplitText(headline, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'kbl-split-line',
        });
        tl.from(
          split.lines,
          {
            yPercent: 105,
            opacity: 0,
            duration: 0.78,
            stagger: 0.09,
            clearProps: 'transform,opacity',
          },
          0.12
        );
      }

      tl.from(
        '.hero-copy',
        {
          y: 18,
          opacity: 0,
          duration: 0.6,
          clearProps: 'transform,opacity',
        },
        0.34
      )
        .from(
          '.hero-cta-item',
          {
            y: 16,
            opacity: 0,
            duration: 0.52,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          0.44
        )
        .from(
          '.hero-scroll-cue',
          {
            opacity: 0,
            y: 10,
            duration: 0.5,
            clearProps: 'transform,opacity',
          },
          0.6
        );

      if (mediaWrap) {
        const img = mediaWrap.querySelector('img');
        tl.fromTo(
          mediaWrap,
          { clipPath: 'inset(0% 0% 0% 100%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.95,
            ease: MOTION_EASE.curtain,
            clearProps: 'clipPath',
          },
          0.18
        );
        if (img) {
          tl.fromTo(
            img,
            { scale: 1.08 },
            { scale: 1, duration: 1.1, ease: MOTION_EASE.entrance, clearProps: 'transform' },
            0.18
          );
        }
      }

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const img = mediaWrap?.querySelector('img');
        if (!img) return;
        gsap.to(img, {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      return () => {
        mm.revert();
        tl.kill();
        split?.revert();
      };
    },
    { scope: heroRef, dependencies: [locale, reducedMotion] }
  );

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#090F1A] text-[#FAF8F3]"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 68% 54% at 80% 25%, rgba(197,160,89,0.14), transparent 65%), linear-gradient(155deg, #070B14 0%, #101827 55%, #162135 100%)',
      }}
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 pb-12 pt-8 sm:px-8 sm:pt-12 lg:min-h-[min(76vh,675px)] lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pb-12 lg:pt-10">
        {/* Editorial Typography Column */}
        <div className="relative z-10 lg:col-span-7">
          <div className="hero-eyebrow mb-6 inline-flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#C5A059]" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#C5A059]">
              {content.hero.eyebrow}
            </span>
          </div>

          <h1 ref={headlineRef} className="kbl-hero-title text-[#FAF8F3]">
            <span className="block">{content.hero.line1}</span>
            <span className="kbl-editorial-accent block text-[#C5A059]">
              {content.hero.line2Accent}
            </span>
            <span className="block">{content.hero.line3}</span>
          </h1>

          <p className="hero-copy mt-7 max-w-xl text-base leading-relaxed text-[#FAF8F3]/80 sm:text-[17px]">
            {content.hero.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <AnimatedLink
              href={localePath(locale, '/services')}
              className="hero-cta-item group inline-flex items-center gap-3 bg-[#B51F32] px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF8F3] transition-colors duration-200 hover:bg-[#961828]"
            >
              <RollingText text={content.hero.primaryCta} />
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </AnimatedLink>

            <AnimatedLink
              href={localePath(locale, '/enquiry')}
              className="hero-cta-item group inline-flex items-center gap-3 border border-[#C5A059]/60 bg-transparent px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF8F3] transition-colors duration-200 hover:border-[#C5A059] hover:bg-[#C5A059]/10"
            >
              <RollingText text={content.hero.secondaryCta} />
              <ArrowUpRight className="h-4 w-4 text-[#C5A059] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </AnimatedLink>
          </div>
        </div>

        {/* Masked Architectural Composition */}
        <div className="relative lg:col-span-5">
          <div
            ref={mediaWrapRef}
            className="relative aspect-[4/3] w-full overflow-hidden border border-[#C5A059]/25 bg-[#101827] shadow-[0_28px_60px_rgba(4,8,16,0.55)] lg:aspect-[4/4.6]"
          >
            <img
              src="/images/architecture.png"
              alt={content.hero.imageAlt}
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(9,15,26,0.12) 0%, rgba(9,15,26,0.08) 55%, rgba(9,15,26,0.72) 100%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-[#090F1A]/75 px-5 py-3.5 backdrop-blur-sm">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                {content.hero.bottomTag}
              </span>
              <span className="h-2 w-2 rotate-45 bg-[#B51F32]" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero-scroll-cue mx-auto flex max-w-[1440px] items-center justify-between border-t border-white/10 px-5 py-3.5 sm:px-8 lg:px-12 lg:pr-64">
        <a
          href="#kbl-divisions"
          className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FAF8F3]/75 transition-colors hover:text-[#C5A059]"
        >
          <span className="flex h-6 w-4 justify-center rounded-full border border-[#C5A059]/60 pt-1">
            <span className="kbl-scroll-dot h-1.5 w-1 rounded-full bg-[#C5A059]" />
          </span>
          <span>{content.hero.scrollHint}</span>
          <ArrowDown className="h-3 w-3 text-[#C5A059]" />
        </a>
        <span className="hidden text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FAF8F3]/60 sm:inline">
          KBL ENTERPRISES
        </span>
      </div>
    </section>
  );
}
