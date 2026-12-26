'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { BUSINESS, localePath, switchLocalePath, type Locale } from '@/config/business';
import { SERVICE_DIVISIONS } from '@/content/services';
import { SITE_CONTENT } from '@/content/site-content';
import { AnimatedLink } from '@/components/motion/AnimatedLink';
import { RollingText } from '@/components/motion/RollingText';
import { MOTION_EASE, MOTION_SPRING } from '@/lib/motion/tokens';

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname() || '/';
  const content = SITE_CONTENT[locale];
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openMega = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = window.setTimeout(() => setMegaOpen(false), 160);
  };

  const langHref = switchLocalePath(pathname, content.nav.languageTarget);

  const isNavActive = (href: string) => {
    if (href === '/' || href === '/kn') {
      return pathname === href;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-[height,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        scrolled
          ? 'h-[72px] border-[#C5A059]/25 bg-[#090F1A]/95 shadow-[0_12px_36px_rgba(4,8,16,0.35)] backdrop-blur-md'
          : 'h-[88px] border-white/10 bg-[#101827]/98'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-7 xl:px-12">
        {/* Brand Logo (Exact SVG assets, responsive placement) */}
        <AnimatedLink
          href={localePath(locale, '/')}
          className="flex shrink-0 items-center gap-3 rounded-sm"
          aria-label={BUSINESS.legalName[locale]}
        >
          <img
            src="/brand/kbl-logo-dark.svg"
            alt={BUSINESS.legalName[locale]}
            className={`hidden h-auto transition-[width] duration-300 sm:block ${
              scrolled ? 'w-[170px] xl:w-[210px]' : 'w-[180px] xl:w-[235px]'
            }`}
          />
          <span className="flex items-center gap-2.5 sm:hidden">
            <img
              src="/brand/kbl-emblem.svg"
              alt={BUSINESS.shortName[locale]}
              className="h-10 w-10 shrink-0"
            />
            <span className="font-display text-sm font-bold tracking-tight text-[#FAF8F3]">
              {BUSINESS.shortName[locale]}
            </span>
          </span>
        </AnimatedLink>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex xl:gap-7">
          {content.nav.items.map((item) => {
            const active = isNavActive(item.href);
            if (item.hasMegaMenu) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleCloseMega}
                >
                  <div className="flex items-center gap-1">
                    <AnimatedLink
                      href={item.href}
                      underline
                      rolling
                      label={item.label}
                      data-active={active}
                      className={`whitespace-nowrap py-2 text-[12px] font-medium tracking-[0.02em] transition-colors xl:text-[13px] ${
                        active ? 'text-[#FAF8F3]' : 'text-[#FAF8F3]/80 hover:text-[#FAF8F3]'
                      }`}
                    >
                      {item.label}
                    </AnimatedLink>
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-label={content.nav.megaMenuTitle}
                      onClick={() => setMegaOpen((v) => !v)}
                      className="inline-flex h-6 w-6 items-center justify-center rounded text-[#C5A059] transition-transform duration-200 hover:text-[#FAF8F3]"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          megaOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <AnimatedLink
                key={item.href}
                href={item.href}
                underline
                rolling
                label={item.label}
                data-active={active}
                className={`py-2 text-[13px] font-medium tracking-[0.02em] transition-colors ${
                  active ? 'text-[#FAF8F3]' : 'text-[#FAF8F3]/80 hover:text-[#FAF8F3]'
                }`}
              >
                {item.label}
              </AnimatedLink>
            );
          })}
        </nav>

        {/* Desktop Actions: Language + Primary Crimson CTA */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex xl:gap-4">
          <AnimatedLink
            href={langHref}
            className="border border-white/15 px-2.5 py-1.5 text-xs font-semibold tracking-wider text-[#FAF8F3]/85 transition-colors hover:border-[#C5A059] hover:text-[#C5A059] xl:px-3"
            aria-label={
              locale === 'en' ? 'Switch language to Kannada' : 'Switch language to English'
            }
          >
            {content.nav.languageLabel}
          </AnimatedLink>

          <AnimatedLink
            href={localePath(locale, '/enquiry')}
            className="group inline-flex items-center gap-2 whitespace-nowrap bg-[#B51F32] px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#FAF8F3] transition-colors duration-200 hover:bg-[#961828] xl:gap-2.5 xl:px-5 xl:text-xs"
          >
            <RollingText text={content.nav.cta} />
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </AnimatedLink>
        </div>

        {/* Mobile Actions: Language + Drawer Toggle */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <AnimatedLink
            href={langHref}
            className="border border-white/20 px-2.5 py-1.5 text-xs font-semibold text-[#FAF8F3]"
          >
            {content.nav.languageLabel}
          </AnimatedLink>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="kbl-mobile-drawer"
            aria-label={mobileOpen ? content.nav.menuCloseLabel : content.nav.menuOpenLabel}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#FAF8F3] transition-colors hover:border-[#C5A059]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Services Mega-Menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: MOTION_EASE.expressiveTuple }}
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
            className="absolute inset-x-0 top-full hidden border-b border-[#C5A059]/30 bg-[#0B1220]/98 shadow-2xl backdrop-blur-md lg:block"
          >
            <div className="mx-auto max-w-[1440px] px-12 py-8">
              <div className="mb-6 flex items-end justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C5A059]">
                    {content.nav.megaMenuTitle}
                  </p>
                  <p className="mt-1 text-sm text-[#FAF8F3]/75">{content.nav.megaMenuSubtitle}</p>
                </div>
                <AnimatedLink
                  href={localePath(locale, '/services')}
                  underline
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C5A059]"
                >
                  {content.nav.megaMenuViewAll}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </AnimatedLink>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {SERVICE_DIVISIONS.map((service, idx) => (
                  <motion.div
                    key={service.slug}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: idx * 0.04,
                      ease: MOTION_EASE.expressiveTuple,
                    }}
                  >
                    <AnimatedLink
                      href={localePath(locale, `/services/${service.slug}`)}
                      className="group flex items-start gap-4 border border-white/8 bg-[#101827]/70 p-4 transition-colors duration-200 hover:border-[#C5A059]/50 hover:bg-[#162135]"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[#C5A059]">
                        {service.index}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#FAF8F3] transition-colors group-hover:text-[#C5A059]">
                            {service.name[locale]}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#C5A059]/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#FAF8F3]/65">
                          {service.desc[locale]}
                        </p>
                      </div>
                    </AnimatedLink>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="kbl-mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ opacity: { duration: 0.14 }, height: MOTION_SPRING.drawer }}
            className="overflow-hidden border-b border-[#C5A059]/30 bg-[#090F1A] shadow-2xl lg:hidden"
          >
            <nav
              aria-label="Mobile"
              className="mx-auto max-h-[calc(100dvh-72px)] space-y-1 overflow-y-auto px-5 py-6"
            >
              {content.nav.items.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.035 }}
                >
                  <AnimatedLink
                    href={item.href}
                    className={`flex items-center justify-between border-b border-white/10 py-3.5 text-base font-semibold ${
                      isNavActive(item.href) ? 'text-[#C5A059]' : 'text-[#FAF8F3]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C5A059]" />
                  </AnimatedLink>
                </motion.div>
              ))}

              <div className="pt-4">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#C5A059]">
                  {content.nav.megaMenuTitle}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {SERVICE_DIVISIONS.map((service) => (
                    <AnimatedLink
                      key={service.slug}
                      href={localePath(locale, `/services/${service.slug}`)}
                      className="border border-white/10 bg-[#101827] px-3 py-2.5 text-xs font-medium text-[#FAF8F3]/85 hover:border-[#C5A059]/50"
                    >
                      <span className="mr-1.5 text-[#C5A059]">{service.index}</span>
                      {service.short[locale]}
                    </AnimatedLink>
                  ))}
                </div>
              </div>

              <div className="pt-5">
                <AnimatedLink
                  href={localePath(locale, '/enquiry')}
                  className="flex w-full items-center justify-between bg-[#B51F32] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF8F3]"
                >
                  <span>{content.nav.cta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </AnimatedLink>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
