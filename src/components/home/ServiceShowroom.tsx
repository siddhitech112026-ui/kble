'use client';
import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { localePath, type Locale } from '@/config/business';
import { SITE_CONTENT } from '@/content/site-content';
import { SERVICE_DIVISIONS as divisions } from '@/content/services';
import { Photo } from '../motion/RevealImage';
import Link from 'next/link';

export function ServiceShowroom({ locale }: { locale: Locale }) {
  const t = SITE_CONTENT[locale].showroom;
  const [index, set] = useState(0);
  const [wide, vertical] = useState(false);
  const tabs = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const query = matchMedia('(min-width:900px)');
    const sync = () => vertical(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  function activate(i: number, focus = false) {
    const next = (i + 6) % 6;
    set(next);
    const tab = tabs.current!.children[next] as HTMLElement;
    if (focus) tab.focus({ preventScroll: true });
    if (!wide) tabs.current!.scrollLeft = tab.offsetLeft - 12;
  }
  return (
    <section className="showroom">
      <div className="wrap">
        <div className="kicker">{t.eyebrow}</div>
        <h2 className="kbl-h2">
          {t.titleStart} <span>{t.titleAccent}</span>
        </h2>
        <p>{t.subtitle}</p>
        <div className="show-grid">
          <div>
            <div
              ref={tabs}
              role="tablist"
              aria-label={t.eyebrow}
              aria-orientation={wide ? 'vertical' : 'horizontal'}
            >
              {divisions.map((s, i) => (
                <button
                  id={'tab' + i}
                  role="tab"
                  aria-selected={index === i}
                  aria-controls={'panel' + i}
                  tabIndex={i === index ? 0 : -1}
                  key={s.slug}
                  onClick={() => activate(i)}
                  onKeyDown={(e) => {
                    const dest: Record<string, number> = {
                      ArrowLeft: i - 1,
                      ArrowRight: i + 1,
                      Home: 0,
                      End: 5,
                      ...(wide ? { ArrowUp: i - 1, ArrowDown: i + 1 } : {}),
                    };
                    if (Object.hasOwn(dest, e.key)) {
                      e.preventDefault();
                      activate(dest[e.key], true);
                    }
                  }}
                >
                  {index === i && (
                    <motion.i
                      layoutId="show-line"
                      transition={reduce ? { duration: 0 } : { duration: 0.26 }}
                    />
                  )}
                  <small>{s.index}</small>
                  {s.short[locale]}
                </button>
              ))}
            </div>
            <div className="arrows">
              <button aria-label={t.previousLabel} onClick={() => activate(index - 1)}>
                <ArrowLeft />
              </button>
              <button aria-label={t.nextLabel} onClick={() => activate(index + 1)}>
                <ArrowRight />
              </button>
            </div>
          </div>
          <div className="panels">
            {divisions.map((s, i) => (
              <article
                role="tabpanel"
                tabIndex={0}
                id={'panel' + i}
                aria-labelledby={'tab' + i}
                key={s.slug}
                inert={index !== i}
              >
                <Photo src={s.image} alt={s.imageAlt[locale]} />
                <h3>{s.name[locale]}</h3>
                <p>{s.desc[locale]}</p>
                <ul aria-label={t.highlightsLabel}>
                  {s.items[locale].slice(0, 3).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <Link className="primary" href={localePath(locale, '/services/' + s.slug)}>
                  {t.explorePrefix} {s.short[locale]}
                  <ArrowUpRight size={18} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
