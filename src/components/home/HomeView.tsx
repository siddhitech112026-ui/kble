'use client';

import { BusinessAddress } from '@/components/brand/BusinessAddress';
import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, House, Files, HardHat, Landmark, Car, Plane } from 'lucide-react';
import { contactLinks } from '@/components/brand/contactLinks';
import { localePath, type Locale } from '@/config/business';
import { SERVICE_DIVISIONS } from '@/content/services';
import { SITE_CONTENT } from '@/content/site-content';
import { getProfileMetrics, MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';
import { useMotionProfile } from '@/lib/motion/useReducedMotion';
import { ensureGsapRegistered } from '@/lib/motion/orchestration';
import { AnimatedLink } from '@/components/motion/AnimatedLink';
import { MotionButton } from '@/components/motion/MotionButton';
import { RevealImage } from '@/components/motion/RevealImage';
import { RevealText } from '@/components/motion/RevealText';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { ScrollStatement } from '@/components/motion/ScrollStatement';
import { ScrollStory } from '@/components/motion/ScrollStory';
import { SectionChoreography } from '@/components/motion/SectionChoreography';
import { ExpandableServiceTile, ServiceRowPreview } from './ExpandableServiceTile';
import { FaqAccordion } from './FaqAccordion';
import { HeroSection } from './HeroSection';
import { ProcessTimeline } from './ProcessTimeline';
import { ServiceShowroom } from './ServiceShowroom';

function SectionEyebrow({
  children,
  light = false,
  choreo,
}: {
  children: string;
  light?: boolean;
  choreo?: string;
}) {
  return (
    <div className="mb-4 inline-flex items-center gap-3" data-choreo={choreo}>
      <span
        className={`h-[1px] w-7 ${light ? 'bg-[#C5A059]' : 'bg-[#795922]'}`}
        aria-hidden="true"
      />
      <span
        className={`text-[11px] font-bold uppercase tracking-[0.22em] ${
          light ? 'text-[#C5A059]' : 'text-[#795922]'
        }`}
      >
        {children}
      </span>
    </div>
  );
}

export function HomeView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const isKannada = locale === 'kn';
  const profile = useMotionProfile();

  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [gridCols, setGridCols] = useState(3);
  const stripRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const stripPlayedRef = useRef(false);
  const gridPlayedRef = useRef(false);

  useEffect(() => {
    function syncCols() {
      setGridCols(window.innerWidth >= 1280 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    }
    syncCols();
    window.addEventListener('resize', syncCols, { passive: true });
    return () => window.removeEventListener('resize', syncCols);
  }, []);

  // Stagger the six division links below the hero curve
  useGSAP(
    () => {
      const strip = stripRef.current;
      if (!strip || profile === 'reduced' || stripPlayedRef.current) return;
      ensureGsapRegistered();
      const links = strip.querySelectorAll('a');
      if (!links.length) return;
      stripPlayedRef.current = true;
      const metrics = getProfileMetrics(profile);
      const anim = gsap.from(links, {
        y: metrics.subtle,
        duration: MOTION_DURATION.interaction * metrics.durationScale,
        stagger: metrics.staggerTight,
        ease: MOTION_EASE.standard,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: strip,
          start: 'top 92%',
          once: true,
        },
      });
      return () => anim.kill();
    },
    { scope: stripRef, revertOnUpdate: true, dependencies: [profile] },
  );

  // Grouped row-by-row entrance for the 6 service tiles
  useGSAP(
    () => {
      const grid = gridRef.current;
      if (!grid || profile === 'reduced' || gridPlayedRef.current) return;
      ensureGsapRegistered();
      const cards = Array.from(grid.querySelectorAll<HTMLElement>('.division'));
      if (!cards.length) return;
      gridPlayedRef.current = true;
      const metrics = getProfileMetrics(profile);

      const triggers = ScrollTrigger.batch(cards, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {
            y: metrics.reveal,
            duration: MOTION_DURATION.sectionReveal * metrics.durationScale,
            stagger: metrics.staggerNormal,
            ease: MOTION_EASE.entrance,
            clearProps: 'transform',
          });
        },
      });

      return () => {
        triggers.forEach((st) => st.kill());
      };
    },
    { scope: gridRef, revertOnUpdate: true, dependencies: [profile] },
  );

  const previewLabel = isKannada ? 'ತ್ವರಿತ ವಿವರ' : 'Quick preview';
  const closePreviewLabel = isKannada ? 'ಮುಚ್ಚಿ' : 'Hide preview';
  const audiencesLabel = content.serviceDetail.whoItsForTitle;
  const moreOfferingsLabel = isKannada ? 'ಹೆಚ್ಚುವರಿ ಸೇವೆಗಳು' : 'Additional offerings';

  return (
    <>
      {/* 2. Cinematic Hero */}
      <HeroSection locale={locale} />

      {/* 3. Service Division Strip */}
      <section ref={stripRef} id="kbl-divisions" aria-label={content.stripLabel}>
        <div className="wrap">
          {SERVICE_DIVISIONS.map((s, i) => {
            const Icon = [House, Files, HardHat, Landmark, Car, Plane][i];
            return (
              <AnimatedLink
                key={s.slug}
                href={localePath(locale, '/services/' + s.slug)}
                className="division-strip-link"
              >
                <Icon strokeWidth={1.45} />
                <span>{s.short[locale]}</span>
              </AnimatedLink>
            );
          })}
        </div>
      </section>

      {/* 4. About the Enterprise + Scroll-Driven Brand Statement */}
      <section className="kbl-section-pad bg-[#FAF8F3]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionChoreography className="intro" isKannada={isKannada}>
            <RevealImage
              src="/images/documentation.jpg"
              alt={SERVICE_DIVISIONS[1].imageAlt[locale]}
              aspectClass="aspect-square"
              sizes="(max-width: 899px) 92vw, 45vw"
              variant="arch"
              goldFrame
            />
            <div>
              <SectionEyebrow choreo="eyebrow">{content.aboutIntro.eyebrow}</SectionEyebrow>
              <RevealText as="h2" variant="editorial" locale={locale} className="kbl-h2 text-[#101827]">
                {content.aboutIntro.titleStart}{' '}
                <span className="kbl-editorial-accent block text-[#795922]">
                  {content.aboutIntro.titleAccent}
                </span>
              </RevealText>
              <div className="mt-6" data-choreo="body">
                <p className="text-base leading-relaxed text-[#475569]">
                  {content.aboutIntro.body}
                </p>
              </div>
              <div className="mt-6" data-choreo="cta">
                <AnimatedLink
                  href={localePath(locale, '/about')}
                  variant="text"
                  className="group inline-flex items-center gap-3 pb-1 text-xs font-bold uppercase tracking-[0.14em] text-[#101827]"
                >
                  <span>{content.aboutIntro.cta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#795922] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </AnimatedLink>
              </div>
            </div>
          </SectionChoreography>

          <div className="mt-16 border-y border-[#101827]/12 py-10 text-center sm:py-14">
            <ScrollStatement
              locale={locale}
              text={content.aboutIntro.statement}
              className="font-display text-2xl font-bold leading-snug tracking-tight text-[#101827] sm:text-4xl lg:text-5xl"
            />
          </div>
        </div>
      </section>

      {/* 5. Our Expertise — Service Grid with Single-Open Inline Preview */}
      <section className="kbl-section-pad bg-[#E9E4DA]/65">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionChoreography className="flex flex-col items-center gap-4 text-center" isKannada={isKannada}>
            <div className="max-w-4xl">
              <SectionEyebrow choreo="eyebrow">{content.expertise.eyebrow}</SectionEyebrow>
              <RevealText as="h2" variant="editorial" locale={locale} className="kbl-h2 text-[#101827]">
                {content.expertise.titleStart}{' '}
                <span className="kbl-editorial-accent text-[#795922]">
                  {content.expertise.titleAccent}
                </span>
              </RevealText>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-[#475569]" data-choreo="body">
              {content.expertise.subtitle}
            </p>
          </SectionChoreography>

          <div
            ref={gridRef}
            className="mt-14 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {(() => {
              const expandedIndex = expandedSlug
                ? SERVICE_DIVISIONS.findIndex((s) => s.slug === expandedSlug)
                : -1;
              const expandedService =
                expandedIndex >= 0 ? SERVICE_DIVISIONS[expandedIndex] : null;
              const insertAfter =
                expandedIndex >= 0
                  ? Math.min(
                      SERVICE_DIVISIONS.length,
                      (Math.floor(expandedIndex / gridCols) + 1) * gridCols,
                    )
                  : -1;

              const nodes: React.ReactNode[] = [];
              SERVICE_DIVISIONS.forEach((service, idx) => {
                nodes.push(
                  <ExpandableServiceTile
                    key={service.slug}
                    service={service}
                    locale={locale}
                    forLabel={content.expertise.forLabel}
                    exploreLabel={content.expertise.exploreLabel}
                    previewLabel={previewLabel}
                    closePreviewLabel={closePreviewLabel}
                    isExpanded={expandedSlug === service.slug}
                    onToggle={() =>
                      setExpandedSlug((prev) => (prev === service.slug ? null : service.slug))
                    }
                  />,
                );
                if (expandedService && idx + 1 === insertAfter) {
                  nodes.push(
                    <AnimatePresence key="service-row-preview" initial={false}>
                      <ServiceRowPreview
                        key="active-row-preview"
                        service={expandedService}
                        locale={locale}
                        exploreLabel={content.expertise.exploreLabel}
                        enquiryLabel={content.nav.cta}
                        closeLabel={closePreviewLabel}
                        audiencesLabel={audiencesLabel}
                        moreOfferingsLabel={moreOfferingsLabel}
                        onClose={() => setExpandedSlug(null)}
                      />
                    </AnimatePresence>,
                  );
                }
              });
              return nodes;
            })()}
          </div>
        </div>
      </section>

      {/* 6. Interactive Six-Service Showroom */}
      <ServiceShowroom locale={locale} />

      {/* 7. Visual Customer Journey (Sticky Desktop Narrative) */}
      <section className="kbl-section-pad bg-[#FAF8F3]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionChoreography className="mx-auto max-w-3xl text-center" isKannada={isKannada}>
            <SectionEyebrow choreo="eyebrow">{content.story.eyebrow}</SectionEyebrow>
            <RevealText as="h2" variant="editorial" locale={locale} className="kbl-h2 text-[#101827]">
              {content.story.titleStart}{' '}
              <span className="kbl-editorial-accent text-[#795922]">
                {content.story.titleAccent}
              </span>
            </RevealText>
          </SectionChoreography>

          <ScrollStory chapters={content.story.chapters} footnote={content.story.footnote} />
        </div>
      </section>

      {/* 8. Who We Serve */}
      <section className="kbl-section-pad border-t border-[#101827]/10 bg-[#E9E4DA]/55">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionChoreography className="flex flex-col items-center gap-4 text-center" isKannada={isKannada}>
            <div className="max-w-4xl">
              <SectionEyebrow choreo="eyebrow">{content.whoWeServe.eyebrow}</SectionEyebrow>
              <RevealText as="h2" variant="section" locale={locale} className="kbl-h2 text-[#101827]">
                {content.whoWeServe.titleStart}{' '}
                <span className="kbl-editorial-accent text-[#795922]">
                  {content.whoWeServe.titleAccent}
                </span>
              </RevealText>
            </div>
            <div className="flex flex-col items-center gap-4" data-choreo="body">
              <p className="max-w-2xl text-sm leading-relaxed text-[#475569]">
                {content.whoWeServe.subtitle}
              </p>
              <AnimatedLink
                href={localePath(locale, '/who-we-serve')}
                variant="text"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#101827]"
              >
                <span>{content.nav.items[3]?.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#795922]" />
              </AnimatedLink>
            </div>
          </SectionChoreography>

          <ScrollReveal
            variant="editorial"
            staggerChildren=".audience-card"
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {content.whoWeServe.groups.map((group) => (
              <article key={group.title} className="audience-card">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#101827]">{group.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {group.description}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#101827]/10 pt-3">
                  {group.relevantDivisions.map((div) => (
                    <span
                      key={div}
                      className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#795922]"
                    >
                      {div}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* 9. Why KBL */}
      <section className="kbl-section-pad bg-[#FAF8F3]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <SectionChoreography className="lg:col-span-6" isKannada={isKannada}>
            <SectionEyebrow choreo="eyebrow">{content.whyKbl.eyebrow}</SectionEyebrow>
            <RevealText as="h2" variant="editorial" locale={locale} className="kbl-h2 text-[#101827]">
              {content.whyKbl.titleStart}{' '}
              <span className="kbl-editorial-accent block text-[#795922]">
                {content.whyKbl.titleAccent}
              </span>
            </RevealText>
          </SectionChoreography>

          <ScrollReveal
            variant="stagger"
            staggerChildren=".why-card"
            className="grid gap-8 sm:grid-cols-2 lg:col-span-6"
          >
            {content.whyKbl.items.map((item) => (
              <div key={item.index} className="why-card">
                <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#795922]">
                  {item.index}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#101827]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.description}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* 10. Our Process */}
      <section className="kbl-section-pad border-t border-[#101827]/10 bg-[#FAF8F3]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionChoreography className="flex flex-col items-center gap-4 text-center" isKannada={isKannada}>
            <div>
              <SectionEyebrow choreo="eyebrow">{content.process.eyebrow}</SectionEyebrow>
              <RevealText as="h2" variant="section" locale={locale} className="kbl-h2 text-[#101827]">
                {content.process.titleStart}{' '}
                <span className="kbl-editorial-accent text-[#795922]">
                  {content.process.titleAccent}
                </span>
              </RevealText>
            </div>
            <div data-choreo="cta">
              <AnimatedLink
                href={localePath(locale, '/process')}
                variant="text"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#101827]"
              >
                <span>{content.process.linkLabel}</span>
                <ArrowUpRight className="h-4 w-4 text-[#795922]" />
              </AnimatedLink>
            </div>
          </SectionChoreography>

          <ProcessTimeline stages={content.process.stages} />
        </div>
      </section>

      {/* 11. Requirement-Based Quotations Band */}
      <section className="kbl-section-pad bg-[#101827] text-[#FAF8F3]">
        <SectionChoreography
          className="mx-auto max-w-4xl px-5 text-center sm:px-8"
          isKannada={isKannada}
        >
          <SectionEyebrow light choreo="eyebrow">
            {content.quotation.eyebrow}
          </SectionEyebrow>
          <RevealText as="h2" variant="editorial" locale={locale} className="kbl-h2 text-[#FAF8F3]">
            {content.quotation.titleStart}{' '}
            <span className="kbl-editorial-accent block text-[#C5A059]">
              {content.quotation.titleAccent}
            </span>
          </RevealText>
          <p
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#FAF8F3]/80"
            data-choreo="body"
          >
            {content.quotation.body}
          </p>
          <div className="mt-9 flex justify-center" data-choreo="cta">
            <MotionButton
              href={localePath(locale, '/enquiry')}
              variant="primary"
              className="group inline-flex items-center gap-3 bg-[#B51F32] px-8 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3]"
            >
              <span>{content.quotation.cta}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MotionButton>
          </div>
        </SectionChoreography>
      </section>

      {/* 12. FAQ */}
      <section className="kbl-section-pad bg-[#FAF8F3]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <SectionChoreography className="lg:col-span-4" isKannada={isKannada}>
            <SectionEyebrow choreo="eyebrow">{content.faq.eyebrow}</SectionEyebrow>
            <RevealText as="h2" variant="section" locale={locale} className="kbl-h2 text-[#101827]">
              {content.faq.titleStart}{' '}
              <span className="kbl-editorial-accent block text-[#795922]">
                {content.faq.titleAccent}
              </span>
            </RevealText>
          </SectionChoreography>
          <div className="lg:col-span-8">
            <FaqAccordion items={content.faq.items} />
          </div>
        </div>
      </section>

      {/* 13. Split Contact Experience */}
      <section className="kbl-section-pad border-t border-[#101827]/12 bg-[#E9E4DA]/65">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <SectionChoreography className="lg:col-span-6" isKannada={isKannada}>
            <SectionEyebrow choreo="eyebrow">{content.contactSplit.eyebrow}</SectionEyebrow>
            <RevealText as="h2" variant="editorial" locale={locale} className="kbl-h2 text-[#101827]">
              {content.contactSplit.titleStart}{' '}
              <span className="kbl-editorial-accent text-[#795922]">
                {content.contactSplit.titleAccent}
              </span>
            </RevealText>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569]" data-choreo="body">
              {content.contactSplit.body}
            </p>
            <div className="mt-8" data-choreo="cta">
              <MotionButton
                href={localePath(locale, '/enquiry')}
                variant="primary"
                className="group inline-flex items-center gap-3 bg-[#B51F32] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3]"
              >
                <span>{content.contactSplit.enquiryCta}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MotionButton>
            </div>
          </SectionChoreography>

          <ScrollReveal
            variant="directional-right"
            className="border border-[#101827]/15 bg-[#FAF8F3] p-7 sm:p-10 lg:col-span-6"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#795922]">
              {content.contactSplit.directContactLabel}
            </p>
            <div className="mt-5 divide-y divide-[#101827]/10">
              {contactLinks.map(({ href, display, Icon }) => (
                <a
                  key={display}
                  href={href}
                  className="group flex items-center justify-between py-4 text-lg font-bold text-[#101827] transition-colors hover:text-[#B51F32]"
                >
                  <span className="inline-flex items-center gap-3">
                    <Icon className="h-4 w-4 text-[#795922] transition-transform duration-200 group-hover:scale-110" />
                    <span>{display}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#795922] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
            <BusinessAddress locale={locale} />
            <p className="mt-5 border-t border-[#101827]/10 pt-4 text-xs leading-relaxed text-[#475569]">
              {content.contactSplit.whatsappPending}
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
