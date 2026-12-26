'use client';

import React from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { BUSINESS, localePath, type Locale, type ServiceSlug } from '@/config/business';
import { getServiceBySlug, SERVICE_DIVISIONS } from '@/content/services';
import { SITE_CONTENT } from '@/content/site-content';
import { AnimatedLink } from '@/components/motion/AnimatedLink';
import { RevealImage } from '@/components/motion/RevealImage';
import { RevealText } from '@/components/motion/RevealText';
import { RollingText } from '@/components/motion/RollingText';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { FaqAccordion } from '@/components/home/FaqAccordion';
import { ProcessTimeline } from '@/components/home/ProcessTimeline';
import { EnquiryForm } from '@/components/forms/EnquiryForm';

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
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

export function AboutPageView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const p = content.aboutPage;

  return (
    <>
      <section className="bg-[#101827] py-20 text-[#FAF8F3] sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow light>{p.eyebrow}</Eyebrow>
          <RevealText as="h1" className="kbl-hero-title max-w-4xl text-[#FAF8F3]" triggerOnScroll={false}>
            {p.titleStart}{' '}
            <span className="kbl-editorial-accent block text-[#C5A059]">{p.titleAccent}</span>
          </RevealText>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#FAF8F3]/80 sm:text-lg">
            {p.lead}
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <RevealImage
              src="/images/finance.jpg"
              alt={SERVICE_DIVISIONS[3].imageAlt[locale]}
              direction="vertical"
              aspectClass="aspect-[16/11]"
            />
          </div>

          <ScrollReveal className="space-y-5 lg:col-span-6">
            {p.paragraphs.map((para) => (
              <p key={para} className="text-base leading-relaxed text-[#475569]">
                {para}
              </p>
            ))}

            <div className="border-l-2 border-[#C5A059] bg-[#E9E4DA]/60 p-6">
              <h2 className="font-display text-lg font-bold text-[#101827]">{p.approachTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{p.approachBody}</p>
            </div>

            <p className="text-xs leading-relaxed text-[#475569]/90">{p.notice}</p>

            <div className="pt-2">
              <AnimatedLink
                href={localePath(locale, '/services')}
                className="group inline-flex items-center gap-3 bg-[#B51F32] px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3] hover:bg-[#961828]"
              >
                <RollingText text={p.cta} />
                <ArrowUpRight className="h-4 w-4" />
              </AnimatedLink>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

export function ServicesOverviewView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const p = content.servicesPage;

  return (
    <>
      <section className="bg-[#101827] py-20 text-[#FAF8F3] sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow light>{p.eyebrow}</Eyebrow>
          <RevealText as="h1" className="kbl-hero-title max-w-4xl text-[#FAF8F3]" triggerOnScroll={false}>
            {p.titleStart}{' '}
            <span className="kbl-editorial-accent block text-[#C5A059]">{p.titleAccent}</span>
          </RevealText>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF8F3]/80">{p.subtitle}</p>
        </div>
      </section>

      <section className="bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] space-y-16 px-5 sm:px-8 lg:px-12">
          {SERVICE_DIVISIONS.map((service, idx) => (
            <article
              key={service.slug}
              className="grid items-center gap-10 border-t border-[#101827]/15 pt-12 lg:grid-cols-12"
            >
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <RevealImage
                  src={service.image}
                  alt={service.imageAlt[locale]}
                  direction={idx % 2 === 0 ? 'horizontal' : 'vertical'}
                  aspectClass="aspect-[16/10]"
                />
              </div>
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#86672E]">
                  {service.index} / {service.category[locale]}
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold text-[#101827]">
                  {service.name[locale]}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#475569]">
                  {service.desc[locale]}
                </p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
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
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <AnimatedLink
                    href={localePath(locale, `/services/${service.slug}`)}
                    className="group inline-flex items-center gap-2.5 bg-[#101827] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF8F3] hover:bg-[#B51F32]"
                  >
                    <span>{p.exploreCta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </AnimatedLink>
                  <AnimatedLink
                    href={`${localePath(locale, '/enquiry')}?service=${encodeURIComponent(service.slug)}`}
                    underline
                    className="text-xs font-bold uppercase tracking-[0.14em] text-[#86672E]"
                  >
                    {content.nav.cta}
                  </AnimatedLink>
                </div>
              </div>
            </article>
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
  const revealDir = Number(service.index) % 2 === 0 ? 'vertical' : 'horizontal';

  return (
    <>
      {/* Editorial Division Hero */}
      <section className="bg-[#090F1A] py-16 text-[#FAF8F3] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#FAF8F3]/65">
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

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow light>
                {service.index} · {service.category[locale]}
              </Eyebrow>
              <RevealText
                as="h1"
                mode="words"
                triggerOnScroll={false}
                className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#FAF8F3] sm:text-5xl lg:text-6xl"
              >
                {service.headline[locale]}{' '}
                <span className="kbl-editorial-accent block text-[#C5A059]">
                  {service.headlineAccent[locale]}
                </span>
              </RevealText>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FAF8F3]/80">
                {service.desc[locale]}
              </p>
              <div className="mt-8">
                <AnimatedLink
                  href={`${localePath(locale, '/enquiry')}?service=${encodeURIComponent(service.slug)}`}
                  className="group inline-flex items-center gap-3 bg-[#B51F32] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3] hover:bg-[#961828]"
                >
                  <RollingText text={d.ctaButton} />
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </AnimatedLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <RevealImage
                src={service.image}
                alt={service.imageAlt[locale]}
                direction={revealDir}
                priority
                aspectClass="aspect-[16/10]"
                className="border border-[#C5A059]/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Explanation + Advertised Subservices */}
      <section className="bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <Eyebrow>{d.howWeHelpEyebrow}</Eyebrow>
            <RevealText as="h2" className="kbl-h2 text-[#101827]">
              {d.howWeHelpTitleStart}{' '}
              <span className="kbl-editorial-accent block text-[#86672E]">
                {d.howWeHelpTitleAccent}
              </span>
            </RevealText>
            <p className="mt-5 text-base leading-relaxed text-[#475569]">
              {service.overview[locale]}
            </p>
            {service.note && (
              <p className="mt-5 border-l-2 border-[#C5A059] bg-[#E9E4DA]/65 p-4 text-xs leading-relaxed text-[#475569]">
                {service.note[locale]}
              </p>
            )}

            <div className="mt-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#86672E]">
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
          </div>

          <ScrollReveal staggerChildren=".subservice-row" className="lg:col-span-6">
            <h3 className="font-display text-2xl font-bold text-[#101827]">{d.offeringsTitle}</h3>
            <div className="mt-6 divide-y divide-[#101827]/15 border-y border-[#101827]/15">
              {service.items[locale].map((item, idx) => (
                <div
                  key={item}
                  className="subservice-row flex items-center justify-between gap-4 py-4"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs font-bold text-[#86672E]">
                      0{idx + 1}
                    </span>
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
      <section className="border-t border-[#101827]/10 bg-[#E9E4DA]/55 py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow>{d.processEyebrow}</Eyebrow>
          <h2 className="kbl-h2 text-[#101827]">
            {d.processTitleStart}{' '}
            <span className="kbl-editorial-accent text-[#86672E]">{d.processTitleAccent}</span>
          </h2>
          <ProcessTimeline stages={content.process.stages} />
        </div>
      </section>

      {/* Division FAQ */}
      <section className="bg-[#FAF8F3] py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-bold text-[#101827]">{d.faqTitle}</h2>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={service.faqs[locale]} />
          </div>
        </div>
      </section>

      {/* Related Divisions */}
      <section className="border-t border-[#101827]/12 bg-[#E9E4DA]/60 py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow>{d.relatedEyebrow}</Eyebrow>
          <h2 className="font-display text-3xl font-bold text-[#101827]">{d.relatedTitle}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {relatedDivisions.map((rel) => (
              <AnimatedLink
                key={rel.slug}
                href={localePath(locale, `/services/${rel.slug}`)}
                className="group border border-[#101827]/12 bg-[#FAF8F3] p-6 transition-colors hover:border-[#86672E]"
              >
                <span className="font-mono text-xs font-bold text-[#86672E]">{rel.index}</span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#101827] group-hover:text-[#B51F32]">
                  {rel.name[locale]}
                </h3>
                <p className="mt-2 text-sm text-[#475569]">{rel.desc[locale]}</p>
              </AnimatedLink>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function WhoWeServeView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const w = content.whoWeServe;

  return (
    <>
      <section className="bg-[#101827] py-20 text-[#FAF8F3] sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow light>{w.eyebrow}</Eyebrow>
          <RevealText as="h1" className="kbl-hero-title max-w-4xl text-[#FAF8F3]" triggerOnScroll={false}>
            {w.pageHeadlineStart}{' '}
            <span className="kbl-editorial-accent block text-[#C5A059]">
              {w.pageHeadlineAccent}
            </span>
          </RevealText>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF8F3]/80">
            {w.pageIntro}
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <ScrollReveal staggerChildren=".serve-item" className="grid gap-6 md:grid-cols-2">
            {w.groups.map((group) => (
              <article
                key={group.title}
                className="serve-item flex flex-col justify-between border border-[#101827]/12 bg-white p-8"
              >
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
                      className="border border-[#86672E]/35 bg-[#FAF8F3] px-3 py-1 text-xs font-semibold text-[#86672E]"
                    >
                      {div}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </ScrollReveal>

          <div className="mt-12">
            <AnimatedLink
              href={localePath(locale, '/enquiry')}
              className="inline-flex items-center gap-3 bg-[#B51F32] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3] hover:bg-[#961828]"
            >
              <span>{content.nav.cta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </AnimatedLink>
          </div>
        </div>
      </section>
    </>
  );
}

export function ProcessPageView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const p = content.process;

  return (
    <>
      <section className="bg-[#101827] py-20 text-[#FAF8F3] sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Eyebrow light>{p.eyebrow}</Eyebrow>
          <RevealText as="h1" className="kbl-hero-title max-w-4xl text-[#FAF8F3]" triggerOnScroll={false}>
            {p.pageHeadlineStart}{' '}
            <span className="kbl-editorial-accent block text-[#C5A059]">
              {p.pageHeadlineAccent}
            </span>
          </RevealText>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF8F3]/80">
            {p.pageIntro}
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F3] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <ProcessTimeline stages={p.stages} detailed />
          <p className="mt-10 max-w-2xl border-l-2 border-[#C5A059] bg-[#E9E4DA]/60 p-5 text-sm text-[#475569]">
            {p.note}
          </p>
          <div className="mt-10">
            <AnimatedLink
              href={localePath(locale, '/enquiry')}
              className="inline-flex items-center gap-3 bg-[#B51F32] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3] hover:bg-[#961828]"
            >
              <span>{content.nav.cta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </AnimatedLink>
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactPageView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const c = content.contactSplit;

  return (
    <section className="bg-[#FAF8F3] py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <RevealText as="h1" className="kbl-hero-title text-[#101827]" triggerOnScroll={false}>
              {c.titleStart}{' '}
              <span className="kbl-editorial-accent block text-[#86672E]">{c.titleAccent}</span>
            </RevealText>
            <p className="mt-6 text-base leading-relaxed text-[#475569]">{c.body}</p>

            <div className="mt-8 border border-[#101827]/15 bg-white p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#86672E]">
                {c.directCallLabel}
              </p>
              <div className="mt-4 divide-y divide-[#101827]/10">
                {BUSINESS.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="flex items-center justify-between py-3.5 text-base font-bold text-[#101827] hover:text-[#B51F32]"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Phone className="h-4 w-4 text-[#86672E]" />
                      <span>{phone.display}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#86672E]" />
                  </a>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#475569]">{c.whatsappPending}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function EnquiryPageView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const e = content.enquiryPage;

  return (
    <section className="bg-[#FAF8F3] py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Eyebrow>{e.eyebrow}</Eyebrow>
        <RevealText as="h1" className="kbl-hero-title text-[#101827]" triggerOnScroll={false}>
          {e.titleStart}{' '}
          <span className="kbl-editorial-accent block text-[#86672E]">{e.titleAccent}</span>
        </RevealText>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#475569]">{e.subtitle}</p>
        <EnquiryForm locale={locale} />
      </div>
    </section>
  );
}

export function PrivacyPageView({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const p = content.privacyPage;

  return (
    <section className="bg-[#FAF8F3] py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Eyebrow>{p.eyebrow}</Eyebrow>
        <RevealText as="h1" className="kbl-hero-title text-[#101827]" triggerOnScroll={false}>
          {p.titleStart}{' '}
          <span className="kbl-editorial-accent block text-[#86672E]">{p.titleAccent}</span>
        </RevealText>
        <p className="mt-6 text-base leading-relaxed text-[#475569]">{p.intro}</p>

        <div className="mt-12 space-y-6">
          {p.points.map((pt) => (
            <article key={pt.title} className="border border-[#101827]/12 bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#101827]">{pt.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{pt.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NotFoundView({ locale }: { locale: Locale }) {
  const n = SITE_CONTENT[locale].notFound;
  return (
    <section className="bg-[#FAF8F3] py-28 text-center">
      <div className="mx-auto max-w-xl px-5">
        <Eyebrow>{n.eyebrow}</Eyebrow>
        <h1 className="font-display text-4xl font-bold text-[#101827]">{n.title}</h1>
        <p className="mt-4 text-base text-[#475569]">{n.body}</p>
        <div className="mt-8">
          <AnimatedLink
            href={localePath(locale, '/')}
            className="inline-flex items-center gap-2 bg-[#B51F32] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3]"
          >
            <span>{n.cta}</span>
            <ArrowUpRight className="h-4 w-4" />
          </AnimatedLink>
        </div>
      </div>
    </section>
  );
}
