'use client';

import React from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { BUSINESS, localePath, type Locale } from '@/config/business';
import { SERVICE_DIVISIONS } from '@/content/services';
import { SITE_CONTENT } from '@/content/site-content';
import { AnimatedLink } from '@/components/motion/AnimatedLink';
import { RevealImage } from '@/components/motion/RevealImage';
import { RevealText } from '@/components/motion/RevealText';
import { RollingText } from '@/components/motion/RollingText';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { ScrollStatement } from '@/components/motion/ScrollStatement';
import { ScrollStory } from '@/components/motion/ScrollStory';
import { FaqAccordion } from './FaqAccordion';
import { HeroSection } from './HeroSection';
import { ProcessTimeline } from './ProcessTimeline';
import { ServiceShowroom } from './ServiceShowroom';

function SectionEyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <div className="mb-4 inline-flex items-center gap-3">
      <span
        className={`h-[1px] w-7 ${light ? 'bg-[#C5A059]' : 'bg-[#86672E]'}`}
        aria-hidden="true"
      />
      <span
        className={`text-[11px] font-bold uppercase tracking-[0.22em] ${
          light ? 'text-[#C5A059]' : 'text-[#86672E]'
        }`}
      >
        {children}
      </span>
    </div>
  );
}

export function HomeView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];

  return (
    <>
      {/* 2. Cinematic Hero */}
      <HeroSection locale={locale} />

      {/* 3. Service Division Strip */}
      <section
        id="kbl-divisions"
        aria-label={content.stripLabel}
        className="border-b border-[#C5A059]/20 bg-[#141E30] text-[#FAF8F3]"
      >
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 sm:px-8 lg:px-12">
          {SERVICE_DIVISIONS.map((service) => (
            <AnimatedLink
              key={service.slug}
              href={localePath(locale, `/services/${service.slug}`)}
              className="group inline-flex items-center gap-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FAF8F3]/85 transition-colors hover:text-[#C5A059]"
            >
              <span className="font-mono text-[#C5A059]">{service.index}</span>
              <span>{service.short[locale]}</span>
            </AnimatedLink>
          ))}
        </div>
      </section>

      {/* 4. About the Enterprise + Scroll-Driven Brand Statement */}
      <section className="bg-[#FAF8F3] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionEyebrow>{content.aboutIntro.eyebrow}</SectionEyebrow>
              <RevealText as="h2" className="kbl-h2 text-[#101827]">
                {content.aboutIntro.titleStart}{' '}
                <span className="kbl-editorial-accent block text-[#86672E]">
                  {content.aboutIntro.titleAccent}
                </span>
              </RevealText>
            </div>
            <ScrollReveal className="lg:col-span-5" direction="up">
              <p className="text-base leading-relaxed text-[#475569]">{content.aboutIntro.body}</p>
              <div className="mt-6">
                <AnimatedLink
                  href={localePath(locale, '/about')}
                  underline
                  className="group inline-flex items-center gap-3 pb-1 text-xs font-bold uppercase tracking-[0.14em] text-[#101827]"
                >
                  <span>{content.aboutIntro.cta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#86672E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </AnimatedLink>
              </div>
            </ScrollReveal>
          </div>

          <div className="mt-16 border-y border-[#101827]/12 py-10 sm:py-14">
            <ScrollStatement
              text={content.aboutIntro.statement}
              className="font-display text-2xl font-bold leading-snug tracking-tight text-[#101827] sm:text-4xl lg:text-5xl"
            />
          </div>
        </div>
      </section>

      {/* 5. Our Expertise — Asymmetric Editorial Grid */}
      <section className="bg-[#E9E4DA]/65 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow>{content.expertise.eyebrow}</SectionEyebrow>
              <RevealText as="h2" className="kbl-h2 text-[#101827]">
                {content.expertise.titleStart}{' '}
                <span className="kbl-editorial-accent text-[#86672E]">
                  {content.expertise.titleAccent}
                </span>
              </RevealText>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#475569]">
              {content.expertise.subtitle}
            </p>
          </div>

          {/* Asymmetric 12-col Editorial Composition */}
          <div className="mt-14 grid gap-6 md:grid-cols-12">
            {SERVICE_DIVISIONS.map((service, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                    ? 'md:col-span-5'
                    : idx === 2 || idx === 3 || idx === 4
                      ? 'md:col-span-4'
                      : 'md:col-span-12 lg:col-span-12';

              const isWideBanner = idx === 5;

              return (
                <article
                  key={service.slug}
                  className={`group flex flex-col justify-between border border-[#101827]/12 bg-[#FAF8F3] transition-colors duration-300 hover:border-[#86672E] ${spanClass} ${
                    isWideBanner ? 'md:grid md:grid-cols-12' : ''
                  }`}
                >
                  <div className={isWideBanner ? 'md:col-span-5' : ''}>
                    <RevealImage
                      src={service.image}
                      alt={service.imageAlt[locale]}
                      direction={idx % 2 === 0 ? 'horizontal' : 'vertical'}
                      aspectClass={isWideBanner ? 'aspect-[16/10] md:h-full md:aspect-auto' : 'aspect-[16/10]'}
                    />
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                      isWideBanner ? 'md:col-span-7' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-[#86672E]">
                        <span>
                          {service.index} / {service.short[locale]}
                        </span>
                        <span className="h-1.5 w-1.5 rotate-45 bg-[#B51F32]" aria-hidden="true" />
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#101827]">
                        {service.name[locale]}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                        {service.desc[locale]}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {service.items[locale].slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="border border-[#101827]/12 bg-[#E9E4DA]/50 px-2.5 py-1 text-[11px] font-medium text-[#101827]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 text-xs text-[#475569]">
                        <strong className="font-semibold text-[#101827]">
                          {content.expertise.forLabel}:
                        </strong>{' '}
                        {service.audienceSummary[locale]}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#101827]/10 pt-4">
                      <AnimatedLink
                        href={localePath(locale, `/services/${service.slug}`)}
                        underline
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#101827] transition-colors group-hover:text-[#B51F32]"
                      >
                        <span>{content.expertise.exploreLabel}</span>
                        <ArrowUpRight className="h-4 w-4 text-[#86672E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </AnimatedLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Interactive Six-Service Showroom */}
      <ServiceShowroom locale={locale} />

      {/* 7. Visual Customer Journey (Sticky Desktop Narrative) */}
      <section className="bg-[#FAF8F3] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <SectionEyebrow>{content.story.eyebrow}</SectionEyebrow>
            <RevealText as="h2" className="kbl-h2 text-[#101827]">
              {content.story.titleStart}{' '}
              <span className="kbl-editorial-accent text-[#86672E]">
                {content.story.titleAccent}
              </span>
            </RevealText>
          </div>

          <ScrollStory chapters={content.story.chapters} footnote={content.story.footnote} />
        </div>
      </section>

      {/* 8. Who We Serve */}
      <section className="border-t border-[#101827]/10 bg-[#E9E4DA]/55 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow>{content.whoWeServe.eyebrow}</SectionEyebrow>
              <RevealText as="h2" className="kbl-h2 text-[#101827]">
                {content.whoWeServe.titleStart}{' '}
                <span className="kbl-editorial-accent text-[#86672E]">
                  {content.whoWeServe.titleAccent}
                </span>
              </RevealText>
            </div>
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <p className="max-w-md text-sm leading-relaxed text-[#475569] lg:text-right">
                {content.whoWeServe.subtitle}
              </p>
              <AnimatedLink
                href={localePath(locale, '/who-we-serve')}
                underline
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#101827]"
              >
                <span>{content.nav.items[3]?.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#86672E]" />
              </AnimatedLink>
            </div>
          </div>

          <ScrollReveal
            staggerChildren=".audience-card"
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {content.whoWeServe.groups.map((group) => (
              <article
                key={group.title}
                className="audience-card flex flex-col justify-between border border-[#101827]/12 bg-[#FAF8F3] p-6"
              >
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
                      className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#86672E]"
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
      <section className="bg-[#FAF8F3] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <SectionEyebrow>{content.whyKbl.eyebrow}</SectionEyebrow>
            <RevealText as="h2" className="kbl-h2 text-[#101827]">
              {content.whyKbl.titleStart}{' '}
              <span className="kbl-editorial-accent block text-[#86672E]">
                {content.whyKbl.titleAccent}
              </span>
            </RevealText>
          </div>

          <ScrollReveal
            staggerChildren=".why-card"
            className="grid gap-8 sm:grid-cols-2 lg:col-span-7"
          >
            {content.whyKbl.items.map((item) => (
              <div key={item.index} className="why-card border-t border-[#101827]/18 pt-5">
                <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#86672E]">
                  {item.index}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#101827]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.description}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* 10. Our Process */}
      <section className="border-t border-[#101827]/10 bg-[#FAF8F3] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <SectionEyebrow>{content.process.eyebrow}</SectionEyebrow>
              <RevealText as="h2" className="kbl-h2 text-[#101827]">
                {content.process.titleStart}{' '}
                <span className="kbl-editorial-accent text-[#86672E]">
                  {content.process.titleAccent}
                </span>
              </RevealText>
            </div>
            <AnimatedLink
              href={localePath(locale, '/process')}
              underline
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#101827]"
            >
              <span>{content.process.linkLabel}</span>
              <ArrowUpRight className="h-4 w-4 text-[#86672E]" />
            </AnimatedLink>
          </div>

          <ProcessTimeline stages={content.process.stages} />
        </div>
      </section>

      {/* 11. Requirement-Based Quotations Band */}
      <section className="bg-[#101827] py-20 text-[#FAF8F3] sm:py-24">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <SectionEyebrow light>{content.quotation.eyebrow}</SectionEyebrow>
          <RevealText as="h2" className="kbl-h2 text-[#FAF8F3]">
            {content.quotation.titleStart}{' '}
            <span className="kbl-editorial-accent block text-[#C5A059]">
              {content.quotation.titleAccent}
            </span>
          </RevealText>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#FAF8F3]/80">
            {content.quotation.body}
          </p>
          <div className="mt-9 flex justify-center">
            <AnimatedLink
              href={localePath(locale, '/enquiry')}
              className="group inline-flex items-center gap-3 bg-[#B51F32] px-8 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3] transition-colors hover:bg-[#961828]"
            >
              <RollingText text={content.quotation.cta} />
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </AnimatedLink>
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <section className="bg-[#FAF8F3] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-4">
            <SectionEyebrow>{content.faq.eyebrow}</SectionEyebrow>
            <RevealText as="h2" className="kbl-h2 text-[#101827]">
              {content.faq.titleStart}{' '}
              <span className="kbl-editorial-accent block text-[#86672E]">
                {content.faq.titleAccent}
              </span>
            </RevealText>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={content.faq.items} />
          </div>
        </div>
      </section>

      {/* 13. Split Contact Experience */}
      <section className="border-t border-[#101827]/12 bg-[#E9E4DA]/65 py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <SectionEyebrow>{content.contactSplit.eyebrow}</SectionEyebrow>
            <RevealText as="h2" className="kbl-h2 text-[#101827]">
              {content.contactSplit.titleStart}{' '}
              <span className="kbl-editorial-accent text-[#86672E]">
                {content.contactSplit.titleAccent}
              </span>
            </RevealText>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569]">
              {content.contactSplit.body}
            </p>
            <div className="mt-8">
              <AnimatedLink
                href={localePath(locale, '/enquiry')}
                className="group inline-flex items-center gap-3 bg-[#B51F32] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3] transition-colors hover:bg-[#961828]"
              >
                <RollingText text={content.contactSplit.enquiryCta} />
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </AnimatedLink>
            </div>
          </div>

          <div className="border border-[#101827]/15 bg-[#FAF8F3] p-7 sm:p-10 lg:col-span-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#86672E]">
              {content.contactSplit.directCallLabel}
            </p>
            <div className="mt-5 divide-y divide-[#101827]/10">
              {BUSINESS.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.href}
                  className="group flex items-center justify-between py-4 text-lg font-bold text-[#101827] transition-colors hover:text-[#B51F32]"
                >
                  <span className="inline-flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#86672E]" />
                    <span>{phone.display}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#86672E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
            <p className="mt-5 border-t border-[#101827]/10 pt-4 text-xs leading-relaxed text-[#475569]">
              {content.contactSplit.whatsappPending}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
