'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { localePath, type Locale } from '@/config/business';
import { SITE_CONTENT } from '@/content/site-content';
import { SERVICE_DIVISIONS as divisions } from '@/content/services';
import { indicatorSpring, MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import { Photo } from '../motion/RevealImage';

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
    const tab = tabs.current?.children[next] as HTMLElement | undefined;
    if (focus && tab) tab.focus({ preventScroll: true });
    if (!wide && tabs.current && tab) {
      tabs.current.scrollLeft = tab.offsetLeft - 12;
    }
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
                  type="button"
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
                      transition={reduce ? { duration: 0 } : indicatorSpring}
                    />
                  )}
                  <small>{s.index}</small>
                  {s.short[locale]}
                </button>
              ))}
            </div>
            <div className="arrows">
              <button
                type="button"
                aria-label={t.previousLabel}
                onClick={() => activate(index - 1)}
              >
                <ArrowLeft />
              </button>
              <button type="button" aria-label={t.nextLabel} onClick={() => activate(index + 1)}>
                <ArrowRight />
              </button>
            </div>
          </div>

          <div className="panels">
            {divisions.map((s, i) => {
              const isActive = index === i;
              return (
                <article
                  role="tabpanel"
                  tabIndex={isActive ? 0 : -1}
                  id={'panel' + i}
                  aria-labelledby={'tab' + i}
                  aria-hidden={!isActive}
                  key={s.slug}
                  inert={!isActive}
                >
                  <motion.div
                    className="showroom-media-frame"
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : reduce ? 1 : 1.03,
                    }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : {
                            duration: isActive ? MOTION_DURATION.interaction : 0.16,
                            ease: MOTION_EASE.expressiveTuple,
                          }
                    }
                  >
                    <Photo src={s.image} alt={s.imageAlt[locale]} />
                  </motion.div>

                  <motion.div
                    className="showroom-copy-layer"
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      y: isActive ? 0 : reduce ? 0 : 8,
                    }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : {
                            duration: isActive ? 0.28 : 0.12,
                            delay: isActive ? 0.05 : 0,
                            ease: MOTION_EASE.expressiveTuple,
                          }
                    }
                  >
                    <h3>{s.name[locale]}</h3>
                    <p>{s.desc[locale]}</p>
                    <ul aria-label={t.highlightsLabel}>
                      {s.items[locale].slice(0, 3).map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <Link
                      className="primary kbl-btn-primary"
                      href={localePath(locale, '/services/' + s.slug)}
                    >
                      {t.explorePrefix} {s.short[locale]}
                      <ArrowUpRight size={18} />
                    </Link>
                  </motion.div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
