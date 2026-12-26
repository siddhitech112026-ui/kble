'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, X } from 'lucide-react';
import { localePath, type Locale } from '@/config/business';
import type { ServiceDivision } from '@/content/services';
import { controlSpring, MOTION_EASE, tileSpring } from '@/lib/motion/tokens';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import { AnimatedLink } from '@/components/motion/AnimatedLink';
import { RevealImage } from '@/components/motion/RevealImage';

interface ExpandableServiceTileProps {
  service: ServiceDivision;
  locale: Locale;
  forLabel: string;
  exploreLabel: string;
  previewLabel: string;
  closePreviewLabel: string;
  isExpanded: boolean;
  onToggle: () => void;
}

export function ExpandableServiceTile({
  service,
  locale,
  forLabel,
  exploreLabel,
  previewLabel,
  closePreviewLabel,
  isExpanded,
  onToggle,
}: ExpandableServiceTileProps) {
  const reduced = useReducedMotion();
  const panelId = `service-preview-${service.slug}`;

  return (
    <article className="division group flex h-full flex-col" data-expanded={isExpanded}>
      <div className="division-surface flex h-full flex-1 flex-col">
        <RevealImage
          src={service.image}
          alt={service.imageAlt[locale]}
          variant="card"
          sizes="(max-width: 767px) 92vw, (max-width: 1279px) 46vw, 31vw"
        />

        <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
          <div>
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-[#795922]">
              <span className="division-index transition-colors duration-200">
                {service.index} / {service.short[locale]}
              </span>
              <span
                className="division-diamond h-1.5 w-1.5 rotate-45 bg-[#B51F32] transition-transform duration-300"
                aria-hidden="true"
              />
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#101827] transition-colors duration-200">
              {service.name[locale]}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{service.desc[locale]}</p>

            <ul className="division-offerings mt-4 flex flex-wrap gap-1.5">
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
              <strong className="font-semibold text-[#101827]">{forLabel}:</strong>{' '}
              {service.audienceSummary[locale]}
            </p>
          </div>

          <div className="tile-action-row mt-6 flex flex-col gap-2.5 border-t border-[#101827]/10 pt-4 min-[375px]:flex-row min-[375px]:flex-wrap min-[375px]:items-center min-[375px]:justify-between">
            <AnimatedLink
              href={localePath(locale, `/services/${service.slug}`)}
              className="explore-service"
              aria-label={`${exploreLabel} — ${service.name[locale]}`}
            >
              <span>{exploreLabel}</span>
              <span className="explore-icon" aria-hidden="true">
                <ArrowUpRight size={18} strokeWidth={2.25} />
              </span>
            </AnimatedLink>

            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls={isExpanded ? panelId : undefined}
              onClick={onToggle}
              className={`tile-preview-toggle inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                isExpanded
                  ? 'border-[#B51F32] bg-[#B51F32] text-[#FAF8F3]'
                  : 'border-[#101827]/18 bg-white text-[#101827] hover:border-[#795922] hover:text-[#795922]'
              }`}
            >
              <span>{isExpanded ? closePreviewLabel : previewLabel}</span>
              <motion.span
                aria-hidden="true"
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={reduced ? { duration: 0 } : controlSpring}
                className="inline-flex"
              >
                <ChevronDown size={15} />
              </motion.span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

interface ServiceRowPreviewProps {
  service: ServiceDivision;
  locale: Locale;
  exploreLabel: string;
  enquiryLabel: string;
  closeLabel: string;
  audiencesLabel: string;
  moreOfferingsLabel: string;
  onClose: () => void;
}

export function ServiceRowPreview({
  service,
  locale,
  exploreLabel,
  enquiryLabel,
  closeLabel,
  audiencesLabel,
  moreOfferingsLabel,
  onClose,
}: ServiceRowPreviewProps) {
  const reduced = useReducedMotion();
  const regionRef = useRef<HTMLDivElement>(null);
  const remainingOfferings = service.items[locale].slice(3);

  // Gently scroll into view only if the opened preview extends past the bottom fold
  useEffect(() => {
    const el = regionRef.current;
    if (!el) return;
    const timer = setTimeout(() => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom > window.innerHeight - 24 || rect.top < 88) {
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [service.slug, reduced]);

  return (
    <motion.div
      ref={regionRef}
      id={`service-preview-${service.slug}`}
      role="region"
      aria-label={service.name[locale]}
      initial={reduced ? false : { height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
      transition={reduced ? { duration: 0 } : tileSpring}
      className="col-span-full overflow-hidden"
    >
      <motion.div
        key={service.slug}
        initial={reduced ? false : { opacity: 0.4, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reduced ? { duration: 0 } : { duration: 0.24, ease: MOTION_EASE.expressiveTuple }
        }
        className="rounded-[26px] border border-[#C5A059]/75 bg-[#FAF8F3] p-5 shadow-md sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#101827]/12 pb-5">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#795922]">
              {service.index} / {service.category[locale]}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-[#101827]">
              {service.name[locale]}
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475569]">
              {service.overview[locale]}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-[#101827]/20 bg-white px-4 py-2 text-xs font-semibold text-[#101827] transition-colors hover:border-[#B51F32] hover:text-[#B51F32]"
          >
            <span>{closeLabel}</span>
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#795922]">
              {audiencesLabel}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#475569]">
              {service.audiences[locale].map((aud) => (
                <li key={aud} className="flex items-start gap-2.5 leading-relaxed">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B51F32]"
                    aria-hidden="true"
                  />
                  <span>{aud}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            {remainingOfferings.length > 0 && (
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#795922]">
                  {moreOfferingsLabel}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {remainingOfferings.map((item) => (
                    <li
                      key={item}
                      className="rounded-[14px] border border-[#C5A059]/45 bg-white px-3 py-1.5 text-xs font-medium text-[#101827]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.note && (
              <p className="rounded-[14px] border border-[#C5A059]/45 bg-[#E9E4DA]/55 p-3.5 text-xs leading-relaxed text-[#475569]">
                {service.note[locale]}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <AnimatedLink
                href={localePath(locale, `/services/${service.slug}`)}
                className="explore-service"
              >
                <span>{exploreLabel}</span>
                <span className="explore-icon" aria-hidden="true">
                  <ArrowUpRight size={18} strokeWidth={2.25} />
                </span>
              </AnimatedLink>
              <AnimatedLink
                href={`${localePath(locale, '/enquiry')}?service=${encodeURIComponent(service.slug)}`}
                variant="underline"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#B51F32]"
              >
                <span>{enquiryLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </AnimatedLink>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
