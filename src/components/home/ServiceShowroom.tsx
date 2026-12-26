'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { localePath, type Locale } from '@/config/business';
import { SITE_CONTENT } from '@/content/site-content';
import { SERVICE_DIVISIONS as divisions } from '@/content/services';
import { indicatorSpring, MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';
import { useMotionProfile } from '@/lib/motion/useReducedMotion';
import { Photo } from '../motion/RevealImage';

export function ServiceShowroom({ locale }: { locale: Locale }) {
  const t = SITE_CONTENT[locale].showroom;
  const [index, set] = useState(0);
  const [wide, vertical] = useState(false);
  const tabs = useRef<HTMLDivElement>(null);

  const profile = useMotionProfile();
  const reduce = profile === 'reduced';

  // Multi-touch-safe horizontal swipe on showroom media/panel
  const activePointers = useRef<Map<number, { x: number; y: number }>>(new Map());
  const swipeSession = useRef<{
    id: number;
    startX: number;
    startY: number;
    locked: 'horizontal' | 'vertical' | null;
  } | null>(null);
  const suppressClick = useRef(false);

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
      const targetLeft = Math.max(
        0,
        tab.offsetLeft - (tabs.current.clientWidth - tab.offsetWidth) / 2,
      );
      tabs.current.scrollTo({
        left: targetLeft,
        behavior: reduce ? 'auto' : 'smooth',
      });
    }
  }

  const handlePanelPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.current.size > 1 || e.clientX < 20 || e.clientX > window.innerWidth - 20) {
      swipeSession.current = null;
      return;
    }
    swipeSession.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      locked: null,
    };
  };

  const handlePanelPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const session = swipeSession.current;
    if (!session || session.id !== e.pointerId || activePointers.current.size > 1) return;
    const dx = e.clientX - session.startX;
    const dy = e.clientY - session.startY;
    if (!session.locked) {
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
        session.locked = 'vertical';
        swipeSession.current = null;
      } else if (Math.abs(dx) > 18 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        session.locked = 'horizontal';
      }
    }
  };

  const clearPanelPointer = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    activePointers.current.delete(e.pointerId);
    const session = swipeSession.current;
    if (!session || session.id !== e.pointerId) return;
    swipeSession.current = null;
    if (cancelled || activePointers.current.size > 0) return;

    const dx = e.clientX - session.startX;
    const dy = e.clientY - session.startY;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      suppressClick.current = true;
      setTimeout(() => {
        suppressClick.current = false;
      }, 280);
      activate(dx < 0 ? index + 1 : index - 1);
    }
  };

  return (
    <section className="showroom">
      <div className="wrap">
        <div className="kicker">{t.eyebrow}</div>
        <h2 className="kbl-h2">
          {t.titleStart} <span>{t.titleAccent}</span>
        </h2>
        <p>{t.subtitle}</p>
        <div className="show-grid">
          <div className="show-nav">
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

          <div
            className="panels"
            onPointerDown={handlePanelPointerDown}
            onPointerMove={handlePanelPointerMove}
            onPointerUp={(e) => clearPanelPointer(e, false)}
            onPointerCancel={(e) => clearPanelPointer(e, true)}
            onClickCapture={(e) => {
              if (suppressClick.current) {
                e.preventDefault();
                e.stopPropagation();
              }
            }}
          >
            {divisions.map((s, i) => {
              const isActive = index === i;
              return (
                <article
                  role="tabpanel"
                  tabIndex={isActive ? 0 : -1}
                  id={'panel' + i}
                  aria-labelledby={'tab' + i}
                  aria-hidden={!isActive}
                  data-active={isActive}
                  key={s.slug}
                  inert={!isActive}
                >
                  <motion.div
                    className="showroom-media-frame"
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : reduce ? 1 : 1.025,
                    }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : {
                            duration: isActive ? MOTION_DURATION.interaction : 0.14,
                            ease: MOTION_EASE.expressiveTuple,
                          }
                    }
                  >
                    <Photo
                      src={s.image}
                      alt={s.imageAlt[locale]}
                      sizes="(max-width: 899px) 92vw, 60vw"
                    />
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
                            duration: isActive ? 0.26 : 0.1,
                            delay: isActive ? 0.04 : 0,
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
