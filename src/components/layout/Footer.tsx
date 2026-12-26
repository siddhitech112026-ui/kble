'use client';

import { BusinessAddress } from '@/components/brand/BusinessAddress';
import React from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { BUSINESS, localePath, type Locale } from '@/config/business';
import { SERVICE_DIVISIONS } from '@/content/services';
import { SITE_CONTENT } from '@/content/site-content';
import { AnimatedLink } from '@/components/motion/AnimatedLink';
import { MotionButton } from '@/components/motion/MotionButton';
import { SectionChoreography } from '@/components/motion/SectionChoreography';
import { Language } from './Language';

export function Footer({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const isKannada = locale === 'kn';

  return (
    <footer className="border-t border-[#C5A059]/25 bg-[#090F1A] text-[#FAF8F3]">
      <SectionChoreography
        isKannada={isKannada}
        className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pt-20"
      >
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-3" data-choreo="item">
            <AnimatedLink href={localePath(locale, '/')} className="inline-block">
              <img
                src="/brand/kbl-logo-dark.svg"
                alt={BUSINESS.legalName[locale]}
                className="w-[230px] max-w-full"
              />
            </AnimatedLink>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FAF8F3]/75">
              {BUSINESS.tagline[locale]}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Language locale={locale} />
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-3" data-choreo="item">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C5A059]">
              {content.footer.exploreHeading}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {content.nav.items.map((item) => (
                <li key={item.href}>
                  <AnimatedLink
                    href={localePath(locale, item.href)}
                    underline
                    className="text-[#FAF8F3]/75 transition-colors hover:text-[#FAF8F3]"
                  >
                    {item.label}
                  </AnimatedLink>
                </li>
              ))}
              <li>
                <AnimatedLink
                  href={localePath(locale, '/privacy')}
                  underline
                  className="text-[#FAF8F3]/75 transition-colors hover:text-[#FAF8F3]"
                >
                  {content.footer.privacyLabel}
                </AnimatedLink>
              </li>
            </ul>
          </div>

          {/* Six Divisions */}
          <div className="lg:col-span-3" data-choreo="item">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C5A059]">
              {content.footer.servicesHeading}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICE_DIVISIONS.map((service) => (
                <li key={service.slug}>
                  <AnimatedLink
                    href={localePath(locale, `/services/${service.slug}`)}
                    underline
                    className="text-[#FAF8F3]/75 transition-colors hover:text-[#FAF8F3]"
                  >
                    {service.name[locale]}
                  </AnimatedLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Numbers */}
          <div className="lg:col-span-3" data-choreo="item">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C5A059]">
              {content.footer.contactHeading}
            </h3>
            <ul className="mt-5 space-y-3">
              {BUSINESS.phones.map((phone) => (
                <li key={phone.display}>
                  <a
                    href={phone.href}
                    className="group inline-flex items-center gap-2.5 text-sm font-medium text-[#FAF8F3]/85 transition-colors hover:text-[#C5A059]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C5A059] transition-transform duration-200 group-hover:scale-110" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
            </ul>
            <BusinessAddress locale={locale} />
            <div className="mt-6">
              <MotionButton
                href={localePath(locale, '/enquiry')}
                variant="outline"
                className="group inline-flex items-center gap-2 border border-[#C5A059]/60 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF8F3]"
              >
                <span>{content.footer.prepareEnquiry}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MotionButton>
            </div>
          </div>
        </div>

        <div
          data-choreo="body"
          className="flex flex-col justify-between gap-4 pb-16 pt-7 text-xs text-[#FAF8F3]/60 md:flex-row md:items-center lg:pb-4"
        >
          <p>
            © {new Date().getFullYear()} {content.footer.copyrightSuffix}
          </p>
          <p className="max-w-xl leading-relaxed">{content.footer.confirmationNote}</p>
        </div>
      </SectionChoreography>
    </footer>
  );
}
