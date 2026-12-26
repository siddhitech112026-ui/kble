'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Phone } from 'lucide-react';
import { BUSINESS, localePath, switchLocalePath, type Locale } from '@/config/business';
import { SERVICE_DIVISIONS } from '@/content/services';
import { SITE_CONTENT } from '@/content/site-content';
import { AnimatedLink } from '@/components/motion/AnimatedLink';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

export function Footer({ locale }: { locale: Locale }) {
  const pathname = usePathname() || '/';
  const content = SITE_CONTENT[locale];
  const langHref = switchLocalePath(pathname, content.nav.languageTarget);

  return (
    <footer className="border-t border-[#C5A059]/25 bg-[#090F1A] text-[#FAF8F3]">
      <ScrollReveal className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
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
              <AnimatedLink
                href={langHref}
                className="border border-white/20 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#FAF8F3] transition-colors hover:border-[#C5A059] hover:text-[#C5A059]"
              >
                {locale === 'en' ? 'ಕನ್ನಡದಲ್ಲಿ ನೋಡಿ (KN)' : 'View in English (EN)'}
              </AnimatedLink>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C5A059]">
              {content.footer.exploreHeading}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {content.nav.items.map((item) => (
                <li key={item.href}>
                  <AnimatedLink
                    href={item.href}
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
          <div className="lg:col-span-3">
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
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C5A059]">
              {content.footer.contactHeading}
            </h3>
            <ul className="mt-5 space-y-3">
              {BUSINESS.phones.map((phone) => (
                <li key={phone.display}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2.5 text-sm font-medium text-[#FAF8F3]/85 transition-colors hover:text-[#C5A059]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C5A059]" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <AnimatedLink
                href={localePath(locale, '/enquiry')}
                className="group inline-flex items-center gap-2 border border-[#C5A059]/60 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF8F3] transition-colors hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#090F1A]"
              >
                <span>{content.footer.prepareEnquiry}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </AnimatedLink>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pb-16 pt-7 text-xs text-[#FAF8F3]/60 md:flex-row md:items-center lg:pb-4 lg:pr-60">
          <p>
            © {new Date().getFullYear()} {content.footer.copyrightSuffix}
          </p>
          <p className="max-w-xl leading-relaxed">{content.footer.confirmationNote}</p>
        </div>
      </ScrollReveal>
    </footer>
  );
}
