'use client';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowDown } from 'lucide-react';
import { localePath, type Locale } from '@/config/business';
import { SITE_CONTENT } from '@/content/site-content';
import { SERVICE_DIVISIONS } from '@/content/services';
import { Photo } from '../motion/RevealImage';
import Link from 'next/link';

export function HeroSection({ locale }: { locale: Locale }) {
  const { hero: t, showroom } = SITE_CONTENT[locale];
  const [slide, set] = useState(0);
  const s = SERVICE_DIVISIONS[slide];
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="kicker">{t.bottomTag}</div>
        <h1>
          <span>{t.line1}</span>
          <span>{t.line2Accent}</span>
          <span>{t.line3}</span>
        </h1>
        <p>{t.subtitle}</p>
        <div className="hero-actions">
          <Link className="primary" href={localePath(locale, '/services')}>
            <span>{t.primaryCta}</span>
            <ArrowUpRight size={19} />
          </Link>
          <Link href={localePath(locale, '/enquiry')}>
            <span>{t.secondaryCta}</span>
            <ArrowUpRight size={19} />
          </Link>
        </div>
        <a className="discover" href="#kbl-divisions">
          <ArrowDown size={17} />
          {t.scrollHint}
        </a>
      </div>
      <div className="portal">
        <div className="scene">
          <Photo
            key={slide}
            src={s.image}
            alt={s.imageAlt[locale]}
            loading="eager"
            fetchPriority="high"
          />
          <div className="slide-controls">
            <button aria-label={showroom.previousLabel} onClick={() => set((slide + 5) % 6)}>
              <ArrowLeft size={19} />
            </button>
            <span aria-live="polite">{s.index}</span>
            <i style={{ '--progress': ((slide + 1) / 6) * 100 + '%' } as React.CSSProperties} />
            06
            <button aria-label={showroom.nextLabel} onClick={() => set((slide + 1) % 6)}>
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
      <svg className="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 8 Q720 128 1440 8 V81 H0Z" />
      </svg>
    </section>
  );
}
