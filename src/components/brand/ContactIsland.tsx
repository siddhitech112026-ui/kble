'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, MessageSquare, Phone, X } from 'lucide-react';
import { BUSINESS, localePath, resolveServiceSlug, type Locale } from '@/config/business';
import { getServiceBySlug } from '@/content/services';
import { SITE_CONTENT } from '@/content/site-content';
import { AnimatedLink } from '@/components/motion/AnimatedLink';
import { MOTION_SPRING } from '@/lib/motion/tokens';

/**
 * Cult UI Dynamic Island inspired floating contact assistant.
 * Powered by Motion shared-layout transitions, decoupled from GSAP page transitions.
 */
export function ContactIsland({ locale }: { locale: Locale }) {
  const pathname = usePathname() || '/';
  const content = SITE_CONTENT[locale];
  const [expanded, setExpanded] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  // Detect active service page for service-specific enquiry preselection
  const segments = pathname.split('/').filter(Boolean);
  const servicesIdx = segments.indexOf('services');
  const rawServiceSlug = servicesIdx >= 0 ? segments[servicesIdx + 1] : undefined;
  const matchedSlug = rawServiceSlug ? resolveServiceSlug(rawServiceSlug) : undefined;
  const activeService = matchedSlug ? getServiceBySlug(matchedSlug) : undefined;

  useEffect(() => {
    setExpanded(false);
  }, [pathname]);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpanded(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  const enquiryHref = activeService
    ? `${localePath(locale, '/enquiry')}?service=${encodeURIComponent(activeService.slug)}`
    : localePath(locale, '/enquiry');

  return (
    <aside
      aria-label={content.island.heading}
      className="fixed bottom-4 right-4 z-50 pb-[env(safe-area-inset-bottom)] pr-[env(safe-area-inset-right)] sm:bottom-6 sm:right-6"
    >
      <motion.div
        layout
        transition={MOTION_SPRING.island}
        style={{ borderRadius: expanded ? 20 : 9999 }}
        className="overflow-hidden border border-[#C5A059]/65 bg-[#0D1524]/98 text-[#FAF8F3] shadow-[0_18px_50px_rgba(6,10,18,0.45)] backdrop-blur-md"
      >
        <AnimatePresence mode="wait" initial={false}>
          {!expanded ? (
            <motion.button
              key="collapsed"
              ref={triggerRef}
              type="button"
              onClick={() => setExpanded(true)}
              aria-expanded={false}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="flex items-center gap-3 px-4 py-2.5 text-left text-xs font-semibold tracking-wide transition-colors hover:bg-[#162135]"
            >
              <img
                src="/brand/kbl-emblem.svg"
                alt=""
                aria-hidden="true"
                className="h-7 w-7 shrink-0"
              />
              <span className="whitespace-nowrap text-[#FAF8F3]">
                {content.island.collapsedLabel}
              </span>
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#C5A059]/15 text-[#C5A059]">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2 }}
              className="w-[min(320px,calc(100vw-2rem))] p-5"
            >
              <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/brand/kbl-emblem.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-8 w-8 shrink-0"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-[#FAF8F3]">
                      {content.island.heading}
                    </p>
                    <p className="text-[11px] text-[#FAF8F3]/70">
                      {content.island.subheading}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setExpanded(false);
                    triggerRef.current?.focus();
                  }}
                  aria-label={content.island.closeLabel}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#FAF8F3]/80 transition-colors hover:border-[#C5A059] hover:text-[#C5A059]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-3.5 space-y-2">
                {BUSINESS.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="flex items-center justify-between rounded-lg border border-white/10 bg-[#142033]/80 px-3 py-2 text-xs font-medium text-[#FAF8F3] transition-colors hover:border-[#C5A059]/60"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 text-[#C5A059]" />
                      <span>
                        {content.island.callPrefix} {phone.display}
                      </span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C5A059]" />
                  </a>
                ))}
              </div>

              <div className="mt-3 border-t border-white/10 pt-3">
                <AnimatedLink
                  href={enquiryHref}
                  onClick={() => setExpanded(false)}
                  className="flex w-full items-center justify-between rounded-lg bg-[#B51F32] px-3.5 py-2.5 text-xs font-bold text-[#FAF8F3] transition-colors hover:bg-[#961828]"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span className="truncate">
                      {activeService
                        ? `${content.island.serviceEnquiryPrefix} ${activeService.short[locale]}`
                        : content.island.enquiryAction}
                    </span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </AnimatedLink>
                <p className="mt-2.5 text-[10px] leading-snug text-[#FAF8F3]/55">
                  {content.island.whatsappNote}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </aside>
  );
}
