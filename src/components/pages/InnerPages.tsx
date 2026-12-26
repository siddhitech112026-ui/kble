'use client';

import { BusinessAddress } from '@/components/brand/BusinessAddress';
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { contactLinks } from '@/components/brand/contactLinks';
import { localePath, type Locale, type ServiceSlug } from '@/config/business';
import { getServiceBySlug, SERVICE_DIVISIONS } from '@/content/services';
import { SITE_CONTENT } from '@/content/site-content';
import { AnimatedLink } from '@/components/motion/AnimatedLink';
import { MotionButton } from '@/components/motion/MotionButton';
import { RevealImage, type RevealImageVariant } from '@/components/motion/RevealImage';
import { RevealText } from '@/components/motion/RevealText';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { SectionChoreography } from '@/components/motion/SectionChoreography';
import { FaqAccordion } from '@/components/home/FaqAccordion';
import { ProcessTimeline } from '@/components/home/ProcessTimeline';
import { EnquiryForm } from '@/components/forms/EnquiryForm';

function Eyebrow({
  children,
  light = false,
  choreo,
}: {
  children: React.ReactNode;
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

const SERVICE_MOTION_PROFILE: Record<
  ServiceSlug,
  { imageVariant: RevealImageVariant; goldFrame: boolean; listVariant: 'stagger' | 'editorial' }
> = {
  'real-estate-property': { imageVariant: 'arch', goldFrame: true, listVariant: 'editorial' },
  'registration-documentation': {
    imageVariant: 'curtain',
    goldFrame: false,
    listVariant: 'stagger',
  },
  'construction-planning': { imageVariant: 'card', goldFrame: true, listVariant: 'stagger' },
  'financial-assistance': { imageVariant: 'subtle', goldFrame: false, listVariant: 'editorial' },
  'automobile-rto': { imageVariant: 'curtain', goldFrame: false, listVariant: 'stagger' },
  'tours-travels': { imageVariant: 'portal', goldFrame: true, listVariant: 'editorial' },
};

export function AboutPageView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const p = content.aboutPage;
  const isKannada = locale === 'kn';

  return (
    <>
      <section className="page-heading kbl-inner-hero kbl-inner-hero-dark bg-[#101827] text-[#FAF8F3]">
        <SectionChoreography
          triggerOnScroll={false}
          isKannada={isKannada}
          className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"
        >
          <Eyebrow light choreo="eyebrow">
            {p.eyebrow}
          </Eyebrow>
          <RevealText
            as="h1"
            variant="hero"
            locale={locale}
            className="kbl-hero-title max-w-4xl text-[#FAF8F3]"
            triggerOnScroll={false}
          >
            {p.titleStart}{' '}
            <span className="kbl-editorial-accent block text-[#C5A059]">{p.titleAccent}</span>
          </RevealText>
          <p
            data-choreo="body"
            className="mt-7 max-w-2xl text-base leading-relaxed text-[#FAF8F3]/80 sm:text-lg"
          >
            {p.lead}
          </p>
        </SectionChoreography>
      </section>

      <section className="kbl-section-pad bg-[#FAF8F3]">
        <SectionChoreography
          isKannada={isKannada}
          className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12"
        >
          <div className="lg:col-span-6">
            <RevealImage
              src="/images/finance.jpg"
              alt={SERVICE_DIVISIONS[3].imageAlt[locale]}
              aspectClass="aspect-[16/11]"
              sizes="(max-width: 1023px) 92vw, 46vw"
              variant="arch"
              goldFrame
            />
          </div>

          <div className="space-y-5 lg:col-span-6" data-choreo="body">
            {p.paragraphs.map((para) => (
              <p key={para} className="text-base leading-relaxed text-[#475569]">
                {para}
              </p>
            ))}

            <div className="note border border-[#C5A059]/60 bg-[#E9E4DA]/60 p-6">
              <h2 className="font-display text-lg font-bold text-[#101827]">{p.approachTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{p.approachBody}</p>
            </div>

            <p className="text-xs leading-relaxed text-[#475569]/90">{p.notice}</p>

            <div className="pt-2" data-choreo="cta">
              <MotionButton
                href={localePath(locale, '/services')}
                variant="primary"
                className="group inline-flex items-center gap-3 bg-[#B51F32] px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3]"
              >
                <span>{p.cta}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MotionButton>
            </div>
          </div>
        </SectionChoreography>
      </section>
    </>
  );
}

export function ServicesOverviewView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const p = content.servicesPage;
  const isKannada = locale === 'kn';

  return (
    <>
      <section className="page-heading kbl-inner-hero kbl-inner-hero-dark bg-[#101827] text-[#FAF8F3]">
        <SectionChoreography
          triggerOnScroll={false}
          isKannada={isKannada}
          className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"
        >
          <Eyebrow light choreo="eyebrow">
            {p.eyebrow}
          </Eyebrow>
          <RevealText
            as="h1"
            variant="hero"
            locale={locale}
            className="kbl-hero-title max-w-4xl text-[#FAF8F3]"
            triggerOnScroll={false}
          >
            {p.titleStart}{' '}
            <span className="kbl-editorial-accent block text-[#C5A059]">{p.titleAccent}</span>
          </RevealText>
          <p
            data-choreo="body"
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF8F3]/80"
          >
            {p.subtitle}
          </p>
        </SectionChoreography>
      </section>

      <section className="kbl-section-pad bg-[#FAF8F3]">
        <div className="mx-auto max-w-[1440px] space-y-12 px-5 sm:space-y-16 sm:px-8 lg:px-12">
          {SERVICE_DIVISIONS.map((service, idx) => (
            <SectionChoreography
              key={service.slug}
              as="article"
              isKannada={isKannada}
              className="grid items-center gap-8 border-t border-[#101827]/15 pt-10 sm:gap-10 sm:pt-12 lg:grid-cols-12"
            >
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <RevealImage
                  src={service.image}
                  alt={service.imageAlt[locale]}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 1023px) 92vw, 46vw"
                  variant={idx % 2 === 0 ? 'curtain' : 'arch'}
                />
              </div>
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p
                  data-choreo="eyebrow"
                  className="font-mono text-xs font-bold tracking-[0.2em] text-[#795922]"
                >
                  {service.index} / {service.category[locale]}
                </p>
                <h2
                  data-choreo="heading"
                  className="mt-3 font-display text-3xl font-bold text-[#101827]"
                >
                  {service.name[locale]}
                </h2>
                <p data-choreo="body" className="mt-3 text-base leading-relaxed text-[#475569]">
                  {service.desc[locale]}
                </p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2" data-choreo="body">
                  {service.items[locale].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 border border-[#101827]/10 bg-white px-3.5 py-2 text-xs font-semibold text-[#101827]"
                    >
                      <span className="h-1.5 w-1.5 rotate-45 bg-[#B51F32]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap items-center gap-4" data-choreo="cta">
                  <MotionButton
                    href={localePath(locale, `/services/${service.slug}`)}
                    variant="secondary"
                    className="group inline-flex items-center gap-2.5 bg-[#101827] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF8F3]"
                  >
                    <span>{p.exploreCta}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </MotionButton>
                  <AnimatedLink
                    href={`${localePath(locale, '/enquiry')}?service=${encodeURIComponent(service.slug)}`}
                    variant="text"
                    className="text-xs font-bold uppercase tracking-[0.14em] text-[#795922]"
                  >
                    {content.nav.cta}
                  </AnimatedLink>
                </div>
              </div>
            </SectionChoreography>
          ))}
        </div>
      </section>
    </>
  );
}

export function ServiceDetailView({ locale, slug }: { locale: Locale; slug: ServiceSlug }) {
  const content = SITE_CONTENT[locale];
  const service = getServiceBySlug(slug);
  const d = content.serviceDetail;
  const relatedDivisions = SERVICE_DIVISIONS.filter((s) => service.related.includes(s.slug));
  const profile = SERVICE_MOTION_PROFILE[slug];
  const isKannada = locale === 'kn';

  return (
    <>
      {/* Editorial Division Hero */}
      <section className="kbl-inner-hero kbl-inner-hero-dark bg-[#090F1A] text-[#FAF8F3]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <nav
            aria-label={locale === 'kn' ? 'ಪುಟದ ಮಾರ್ಗ' : 'Breadcrumb'}
            className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#FAF8F3]/65"
          >
            <AnimatedLink href={localePath(locale, '/')} className="hover:text-[#C5A059]">
              {d.breadcrumbHome}
            </AnimatedLink>
            <span>/</span>
            <AnimatedLink href={localePath(locale, '/services')} className="hover:text-[#C5A059]">
              {d.breadcrumbServices}
            </AnimatedLink>
            <span>/</span>
            <span className="text-[#C5A059]">{service.name[locale]}</span>
          </nav>

          <SectionChoreography
            triggerOnScroll={false}
            isKannada={isKannada}
            className="grid items-center gap-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <Eyebrow light choreo="eyebrow">
                {service.index} · {service.category[locale]}
              </Eyebrow>
              <RevealText
                as="h1"
                variant="hero"
                locale={locale}
                triggerOnScroll={false}
                className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#FAF8F3] sm:text-5xl lg:text-6xl"
              >
                {service.headline[locale]}{' '}
                <span className="kbl-editorial-accent block text-[#C5A059]">
                  {service.headlineAccent[locale]}
                </span>
              </RevealText>
              <p
                data-choreo="body"
                className="mt-6 max-w-xl text-base leading-relaxed text-[#FAF8F3]/80"
              >
                {service.desc[locale]}
              </p>
              <div className="mt-8" data-choreo="cta">
                <MotionButton
                  href={`${localePath(locale, '/enquiry')}?service=${encodeURIComponent(service.slug)}`}
                  variant="primary"
                  className="group inline-flex items-center gap-3 bg-[#B51F32] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3]"
                >
                  <span>{d.ctaButton}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MotionButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <RevealImage
                src={service.image}
                alt={service.imageAlt[locale]}
                priority
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 1023px) 92vw, 46vw"
                variant={profile.imageVariant}
                goldFrame={profile.goldFrame}
                className="service-portrait"
              />
            </div>
          </SectionChoreography>
        </div>
      </section>

      {/* Explanation + Advertised Subservices */}
      <section className="kbl-section-pad bg-[#FAF8F3]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <SectionChoreography className="lg:col-span-6" isKannada={isKannada}>
            <Eyebrow choreo="eyebrow">{d.howWeHelpEyebrow}</Eyebrow>
            <RevealText as="h2" variant="editorial" locale={locale} className="kbl-h2 text-[#101827]">
              {d.howWeHelpTitleStart}{' '}
              <span className="kbl-editorial-accent block text-[#795922]">
                {d.howWeHelpTitleAccent}
              </span>
            </RevealText>
            <p data-choreo="body" className="mt-5 text-base leading-relaxed text-[#475569]">
              {service.overview[locale]}
            </p>
            {service.note && (
              <p
                data-choreo="body"
                className="note mt-5 border border-[#C5A059]/60 bg-[#E9E4DA]/65 p-4 text-xs leading-relaxed text-[#475569]"
              >
                {service.note[locale]}
              </p>
            )}

            <div className="mt-8" data-choreo="body">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#795922]">
                {d.whoItsForTitle}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {service.audiences[locale].map((aud) => (
                  <li key={aud} className="flex items-start gap-3 text-sm text-[#101827]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B51F32]" />
                    <span>{aud}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SectionChoreography>

          <ScrollReveal
            variant={profile.listVariant}
            staggerChildren=".subservice-row"
            className="lg:col-span-6"
          >
            <h3 className="font-display text-2xl font-bold text-[#101827]">{d.offeringsTitle}</h3>
            <div className="mt-6 divide-y divide-[#101827]/15 border-y border-[#101827]/15">
              {service.items[locale].map((item, idx) => (
                <div
                  key={item}
                  className="subservice-row flex items-center justify-between gap-4 py-4"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs font-bold text-[#795922]">0{idx + 1}</span>
                    <span className="text-base font-semibold text-[#101827]">{item}</span>
                  </div>
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A059]" aria-hidden="true" />
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Process */}
      <section className="kbl-section-pad border-t border-[#101827]/10 bg-[#E9E4DA]/55">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <SectionChoreography isKannada={isKannada}>
            <Eyebrow choreo="eyebrow">{d.processEyebrow}</Eyebrow>
            <RevealText as="h2" variant="section" locale={locale} className="kbl-h2 text-[#101827]">
              {d.processTitleStart}{' '}
              <span className="kbl-editorial-accent text-[#795922]">{d.processTitleAccent}</span>
            </RevealText>
          </SectionChoreography>
          <ProcessTimeline stages={content.process.stages} />
        </div>
      </section>

      {/* Division FAQ */}
      <section className="kbl-section-pad bg-[#FAF8F3]">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-4">
            <RevealText
              as="h2"
              variant="section"
              locale={locale}
              className="font-display text-3xl font-bold text-[#101827]"
            >
              {d.faqTitle}
            </RevealText>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={service.faqs[locale]} />
          </div>
        </div>
      </section>

      {/* Related Divisions */}
      <section className="kbl-section-pad border-t border-[#101827]/12 bg-[#E9E4DA]/60">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow>{d.relatedEyebrow}</Eyebrow>
          <RevealText
            as="h2"
            variant="section"
            locale={locale}
            className="font-display text-3xl font-bold text-[#101827]"
          >
            {d.relatedTitle}
          </RevealText>
          <ScrollReveal
            variant="stagger"
            staggerChildren=".related-division-card"
            className="mt-10 grid gap-6 md:grid-cols-3"
          >
            {relatedDivisions.map((rel) => (
              <AnimatedLink
                key={rel.slug}
                href={localePath(locale, `/services/${rel.slug}`)}
                className="related-division-card group border border-[#101827]/12 bg-[#FAF8F3] p-6 transition-all duration-300 hover:border-[#795922] hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#795922]">{rel.index}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#795922] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#101827] group-hover:text-[#B51F32]">
                  {rel.name[locale]}
                </h3>
                <p className="mt-2 text-sm text-[#475569]">{rel.desc[locale]}</p>
              </AnimatedLink>
            ))}
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

export function WhoWeServeView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const w = content.whoWeServe;
  const isKannada = locale === 'kn';

  return (
    <>
      <section className="page-heading kbl-inner-hero kbl-inner-hero-dark bg-[#101827] text-[#FAF8F3]">
        <SectionChoreography
          triggerOnScroll={false}
          isKannada={isKannada}
          className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"
        >
          <Eyebrow light choreo="eyebrow">
            {w.eyebrow}
          </Eyebrow>
          <RevealText
            as="h1"
            variant="hero"
            locale={locale}
            className="kbl-hero-title max-w-4xl text-[#FAF8F3]"
            triggerOnScroll={false}
          >
            {w.pageHeadlineStart}{' '}
            <span className="kbl-editorial-accent block text-[#C5A059]">
              {w.pageHeadlineAccent}
            </span>
          </RevealText>
          <p
            data-choreo="body"
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF8F3]/80"
          >
            {w.pageIntro}
          </p>
        </SectionChoreography>
      </section>

      <section className="kbl-section-pad bg-[#FAF8F3]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <ScrollReveal
            variant="editorial"
            staggerChildren=".serve-item"
            className="grid gap-6 md:grid-cols-2"
          >
            {w.groups.map((group) => (
              <article key={group.title} className="serve-item">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#101827]">{group.title}</h2>
                  <p className="mt-3 text-base leading-relaxed text-[#475569]">
                    {group.description}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#101827]/10 pt-4">
                  {group.relevantDivisions.map((div) => (
                    <span
                      key={div}
                      className="border border-[#795922]/35 bg-[#FAF8F3] px-3 py-1 text-xs font-semibold text-[#795922]"
                    >
                      {div}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </ScrollReveal>

          <ScrollReveal variant="rise" className="mt-12">
            <MotionButton
              href={localePath(locale, '/enquiry')}
              variant="primary"
              className="group inline-flex items-center gap-3 bg-[#B51F32] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3]"
            >
              <span>{content.nav.cta}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MotionButton>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

export function ProcessPageView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const p = content.process;
  const isKannada = locale === 'kn';

  return (
    <>
      <section className="page-heading kbl-inner-hero kbl-inner-hero-dark bg-[#101827] text-[#FAF8F3]">
        <SectionChoreography
          triggerOnScroll={false}
          isKannada={isKannada}
          className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"
        >
          <Eyebrow light choreo="eyebrow">
            {p.eyebrow}
          </Eyebrow>
          <RevealText
            as="h1"
            variant="hero"
            locale={locale}
            className="kbl-hero-title max-w-4xl text-[#FAF8F3]"
            triggerOnScroll={false}
          >
            {p.pageHeadlineStart}{' '}
            <span className="kbl-editorial-accent block text-[#C5A059]">
              {p.pageHeadlineAccent}
            </span>
          </RevealText>
          <p
            data-choreo="body"
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF8F3]/80"
          >
            {p.pageIntro}
          </p>
        </SectionChoreography>
      </section>

      <section className="kbl-section-pad bg-[#FAF8F3]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <ProcessTimeline stages={p.stages} detailed />
          <ScrollReveal variant="rise">
            <p className="note mt-10 max-w-2xl border border-[#C5A059]/60 bg-[#E9E4DA]/60 p-5 text-sm text-[#475569]">
              {p.note}
            </p>
            <div className="mt-10">
              <MotionButton
                href={localePath(locale, '/enquiry')}
                variant="primary"
                className="group inline-flex items-center gap-3 bg-[#B51F32] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3]"
              >
                <span>{content.nav.cta}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MotionButton>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

export function ContactPageView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const c = content.contactSplit;
  const isKannada = locale === 'kn';

  return (
    <section className="kbl-inner-hero bg-[#FAF8F3]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <SectionChoreography triggerOnScroll={false} isKannada={isKannada} className="lg:col-span-6">
            <Eyebrow choreo="eyebrow">{c.eyebrow}</Eyebrow>
            <RevealText
              as="h1"
              variant="hero"
              locale={locale}
              className="kbl-hero-title text-[#101827]"
              triggerOnScroll={false}
            >
              {c.titleStart}{' '}
              <span className="kbl-editorial-accent block text-[#795922]">{c.titleAccent}</span>
            </RevealText>
            <p data-choreo="body" className="mt-6 text-base leading-relaxed text-[#475569]">
              {c.body}
            </p>

            <div data-choreo="item" className="mt-8 border border-[#101827]/15 bg-white p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#795922]">
                {c.directContactLabel}
              </p>
              <div className="mt-4 divide-y divide-[#101827]/10">
                {contactLinks.map(({ href, display, Icon }) => (
                  <a
                    key={display}
                    href={href}
                    className="group flex items-center justify-between py-3.5 text-base font-bold text-[#101827] transition-colors hover:text-[#B51F32]"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Icon className="h-4 w-4 text-[#795922] transition-transform duration-200 group-hover:scale-110" />
                      <span>{display}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#795922] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
              <BusinessAddress locale={locale} />
              <p className="mt-4 text-xs leading-relaxed text-[#475569]">{c.whatsappPending}</p>
            </div>
          </SectionChoreography>

          <ScrollReveal variant="directional-right" delay={0.1} className="lg:col-span-6">
            <EnquiryForm locale={locale} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export function EnquiryPageView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const e = content.enquiryPage;
  const isKannada = locale === 'kn';

  return (
    <section className="kbl-inner-hero bg-[#FAF8F3]">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionChoreography triggerOnScroll={false} isKannada={isKannada}>
          <Eyebrow choreo="eyebrow">{e.eyebrow}</Eyebrow>
          <RevealText
            as="h1"
            variant="hero"
            locale={locale}
            className="kbl-hero-title text-[#101827]"
            triggerOnScroll={false}
          >
            {e.titleStart}{' '}
            <span className="kbl-editorial-accent block text-[#795922]">{e.titleAccent}</span>
          </RevealText>
          <p
            data-choreo="body"
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#475569]"
          >
            {e.subtitle}
          </p>
        </SectionChoreography>
        <ScrollReveal variant="rise" delay={0.08}>
          <EnquiryForm locale={locale} />
        </ScrollReveal>
      </div>
    </section>
  );
}

export function PrivacyPageView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const p = content.privacyPage;
  const isKannada = locale === 'kn';

  return (
    <section className="kbl-inner-hero bg-[#FAF8F3]">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionChoreography triggerOnScroll={false} isKannada={isKannada}>
          <Eyebrow choreo="eyebrow">{p.eyebrow}</Eyebrow>
          <RevealText
            as="h1"
            variant="editorial"
            locale={locale}
            className="kbl-hero-title text-[#101827]"
            triggerOnScroll={false}
          >
            {p.titleStart}{' '}
            <span className="kbl-editorial-accent block text-[#795922]">{p.titleAccent}</span>
          </RevealText>
          <p data-choreo="body" className="mt-6 text-base leading-relaxed text-[#475569]">
            {p.intro}
          </p>
        </SectionChoreography>

        <ScrollReveal
          variant="stagger"
          staggerChildren=".privacy-point"
          className="mt-12 space-y-6"
        >
          {p.points.map((pt) => (
            <article
              key={pt.title}
              className="privacy-point border border-[#101827]/12 bg-white p-6 sm:p-8"
            >
              <h2 className="font-display text-xl font-bold text-[#101827]">{pt.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{pt.body}</p>
            </article>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}

export function NotFoundView({ locale }: { locale: Locale }) {
  const n = SITE_CONTENT[locale].notFound;
  const isKannada = locale === 'kn';

  return (
    <section className="kbl-inner-hero bg-[#FAF8F3] text-center">
      <SectionChoreography
        triggerOnScroll={false}
        isKannada={isKannada}
        className="mx-auto max-w-xl px-5"
      >
        <Eyebrow choreo="eyebrow">{n.eyebrow}</Eyebrow>
        <RevealText
          as="h1"
          variant="editorial"
          locale={locale}
          triggerOnScroll={false}
          className="font-display text-4xl font-bold text-[#101827]"
        >
          {n.title}
        </RevealText>
        <p data-choreo="body" className="mt-4 text-base text-[#475569]">
          {n.body}
        </p>
        <div className="mt-8" data-choreo="cta">
          <MotionButton
            href={localePath(locale, '/')}
            variant="primary"
            className="group inline-flex items-center gap-2 bg-[#B51F32] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3]"
          >
            <span>{n.cta}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MotionButton>
        </div>
      </SectionChoreography>
    </section>
  );
}
