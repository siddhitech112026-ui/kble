'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { localePath, type Locale } from '@/config/business';
import type { ServiceDivision } from '@/content/services';
import { controlSpring, tileSpring } from '@/lib/motion/tokens';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import { AnimatedLink } from '@/components/motion/AnimatedLink';
import { RevealImage } from '@/components/motion/RevealImage';

interface ExpandableServiceTileProps {
  service: ServiceDivision;
  locale: Locale;
  forLabel: string;
  exploreLabel: string;
  enquiryLabel: string;
  previewLabel: string;
  closePreviewLabel: string;
  audiencesLabel: string;
  moreOfferingsLabel: string;
  isExpanded: boolean;
  onToggle: () => void;
}

export function ExpandableServiceTile({
  service,
  locale,
  forLabel,
  exploreLabel,
  enquiryLabel,
  previewLabel,
  closePreviewLabel,
  audiencesLabel,
  moreOfferingsLabel,
  isExpanded,
  onToggle,
}: ExpandableServiceTileProps) {
  const reduced = useReducedMotion();
  const panelId = `service-preview-${service.slug}`;
  const remainingOfferings = service.items[locale].slice(3);

  return (
    <article
      className="division group flex flex-col"
      data-expanded={isExpanded}
    >
      {/* Keep outer .division box steady for pointer stability; inner surface carries hover lift */}
      <div className="division-surface flex flex-col">
        <RevealImage src={service.image} alt={service.imageAlt[locale]} variant="card" />

        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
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

          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                id={panelId}
                key="preview-body"
                initial={reduced ? false : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={reduced ? { duration: 0 } : tileSpring}
                className="overflow-hidden"
              >
                <div className="mt-4 space-y-3 border-t border-[#C5A059]/45 pt-4 text-xs text-[#475569]">
                  {remainingOfferings.length > 0 && (
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#795922]">
                        {moreOfferingsLabel}
                      </p>
                      <ul className="division-offerings mt-2 flex flex-wrap gap-1.5">
                        {remainingOfferings.map((item) => (
                          <li
                            key={item}
                            className="border border-[#C5A059]/40 bg-white px-2.5 py-1 text-[11px] font-medium text-[#101827]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#795922]">
                      {audiencesLabel}
                    </p>
                    <ul className="mt-1.5 space-y-1">
                      {service.audiences[locale].slice(0, 2).map((aud) => (
                        <li key={aud} className="flex items-start gap-2 leading-relaxed">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B51F32]"
                            aria-hidden="true"
                          />
                          <span>{aud}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {service.note && (
                    <p className="rounded-[14px] border border-[#C5A059]/45 bg-[#E9E4DA]/45 p-3 leading-relaxed text-[#475569]">
                      {service.note[locale]}
                    </p>
                  )}

                  <div className="pt-1">
                    <AnimatedLink
                      href={`${localePath(locale, '/enquiry')}?service=${encodeURIComponent(service.slug)}`}
                      variant="underline"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B51F32]"
                    >
                      <span>{enquiryLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </AnimatedLink>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#101827]/10 pt-4">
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
              aria-controls={panelId}
              onClick={onToggle}
              className="tile-preview-toggle inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#101827]/18 bg-white px-3.5 py-2 text-xs font-semibold text-[#101827] transition-colors hover:border-[#795922] hover:text-[#795922]"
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
