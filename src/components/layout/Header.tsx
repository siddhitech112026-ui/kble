'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { BUSINESS, localePath, switchLocalePath, type Locale } from '@/config/business';
import { SITE_CONTENT } from '@/content/site-content';
import { SERVICE_DIVISIONS } from '@/content/services';
import {
  indicatorSpring,
  MOTION_EASE,
  surfaceSpring,
  tileSpring,
} from '@/lib/motion/tokens';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import { Photo } from '../motion/RevealImage';
import { Language } from './Language';

const FALLBACK_ORIGIN_CLIP = 'inset(14px 18px calc(100% - 62px) calc(100% - 62px) round 28px)';

export function Header({ locale }: { locale: Locale }) {
  const path = switchLocalePath(usePathname(), 'en');
  const t = SITE_CONTENT[locale].nav;
  const href = (p: string) => localePath(locale, p);

  const [small, compact] = useState(false);
  const [mega, show] = useState(false);
  const [mobile, expand] = useState(false);
  const [directory, list] = useState(false);
  const [preview, select] = useState(0);
  const [closing, close] = useState(false);
  const [megaOpened, setMegaOpened] = useState(false);
  const [navOverflow, setNavOverflow] = useState(false);
  const [sheetOriginClip, setSheetOriginClip] = useState(FALLBACK_ORIGIN_CLIP);

  const islandsRef = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  const services = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const lastMeasuredWidth = useRef(0);
  const reduce = useReducedMotion();

  const spring = reduce ? { duration: 0 } : surfaceSpring;
  const pillSpring = reduce ? { duration: 0 } : indicatorSpring;

  useEffect(() => {
    show(false);
    expand(false);
    list(false);
    close(false);
  }, [path]);

  useEffect(() => {
    if (mega) setMegaOpened(true);
  }, [mega]);

  // Measure symmetric 3-island Split Island fit at 1024px+ in both EN & KN;
  // fall back cleanly to extended tablet compact navigation whenever symmetric grid cannot fit.
  const triedExpandKeyRef = useRef('');

  useEffect(() => {
    let active = true;
    document.fonts?.ready
      .then(() => {
        if (!active) return;
        triedExpandKeyRef.current = '';
        if (window.innerWidth >= 1024) {
          setNavOverflow((prev) => (prev ? false : prev));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [locale]);

  useLayoutEffect(() => {
    function measureFit() {
      const w = window.innerWidth;
      lastMeasuredWidth.current = w;
      if (w < 1024) {
        setNavOverflow(true);
        return;
      }
      const key = `${locale}:${w}`;
      const el = islandsRef.current;
      const central = nav.current;
      const brand = el?.querySelector<HTMLElement>('.brand');
      const actions = el?.querySelector<HTMLElement>('.actions');
      if (!el || !central || !brand || !actions) return;

      if (navOverflow) {
        if (triedExpandKeyRef.current !== key) {
          triedExpandKeyRef.current = key;
          setNavOverflow(false);
        }
        return;
      }

      triedExpandKeyRef.current = key;
      const outerMax = Math.max(brand.offsetWidth, actions.offsetWidth);
      const gridTotal = outerMax * 2 + central.offsetWidth + 32;
      if (gridTotal > w || el.scrollWidth > w - 8) {
        setNavOverflow(true);
      }
    }

    measureFit();

    function handleResize() {
      const w = window.innerWidth;
      if (w !== lastMeasuredWidth.current) {
        measureFit();
      }
    }

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [locale, navOverflow]);

  useEffect(() => {
    let current = small;
    function scroll() {
      const next = current ? scrollY > 28 : scrollY > 72;
      if (next !== current && !mega && !mobile) {
        current = next;
        compact(next);
      }
    }
    function resize() {
      if (opener.current?.offsetWidth) show(false);
      else expand(false);
    }
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    return () => {
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', resize);
    };
  }, [mega, mobile, small]);

  useEffect(() => {
    if (!mega) return;
    function dismiss(e: Event) {
      if (!nav.current?.contains(e.target as Node)) show(false);
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [mega]);

  useEffect(() => {
    if (!mobile) return;
    const el = dialog.current;
    if (!el) return;
    if (!el.open) el.showModal();
    return () => {
      if (el.open) el.close();
    };
  }, [mobile]);

  const active = (p: string) => path === p || (p === '/services' && path.startsWith('/services/'));
  const service = SERVICE_DIVISIONS[preview];

  const action = (
    <Link className="primary kbl-btn-primary" href={href('/enquiry')} onClick={() => expand(false)}>
      {t.cta}
      <ArrowUpRight size={18} />
    </Link>
  );

  const rows = SERVICE_DIVISIONS.map((s, i) => (
    <Link
      key={s.slug}
      href={href('/services/' + s.slug)}
      onClick={() => {
        show(false);
        expand(false);
      }}
      onFocus={() => select(i)}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') select(i);
      }}
      data-selected={preview === i}
    >
      <small>{s.index}</small>
      {s.name[locale]}
    </Link>
  ));

  const all = (
    <Link
      href={href('/services')}
      onClick={() => {
        show(false);
        expand(false);
      }}
    >
      {t.megaMenuViewAll}
      <ArrowUpRight size={17} />
    </Link>
  );

  const openMobileMenu = () => {
    const btn = opener.current;
    if (btn) {
      const r = btn.getBoundingClientRect();
      const top = Math.max(0, Math.round(r.top));
      const right = Math.max(0, Math.round(window.innerWidth - r.right));
      const bottom = Math.max(0, Math.round(window.innerHeight - r.bottom));
      const left = Math.max(0, Math.round(r.left));
      setSheetOriginClip(`inset(${top}px ${right}px ${bottom}px ${left}px round 24px)`);
    } else {
      setSheetOriginClip(FALLBACK_ORIGIN_CLIP);
    }
    list(false);
    close(false);
    expand(true);
  };

  const dismiss = () => {
    if (reduce) expand(false);
    else close(true);
  };

  return (
    <motion.header
      layoutRoot
      className="mast"
      data-small={small}
      data-compact-nav={navOverflow}
    >
      <motion.div
        ref={islandsRef}
        initial={false}
        animate={{ y: small ? -8 : 0 }}
        transition={spring}
        className="islands"
      >
        <motion.div
          layout={reduce ? false : 'position'}
          initial={reduce ? false : { opacity: 0.4, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring}
          className="brand capsule"
        >
          <Link href={href('/')} aria-label={BUSINESS.legalName[locale]}>
            <img src="/brand/kbl-logo-dark.svg" alt="" />
            <span>
              <img src="/brand/kbl-emblem.svg" alt="" />
              KBL
            </span>
          </Link>
        </motion.div>

        <nav
          ref={nav}
          className="central"
          aria-label={locale === 'en' ? 'Primary' : 'ಮುಖ್ಯ ಸಂಚರಣೆ'}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && mega) {
              show(false);
              services.current?.focus();
            }
          }}
        >
          <motion.div
            className="capsule nav-surface"
            initial={reduce ? false : { opacity: 0.4, y: -8 }}
            animate={{ opacity: 1, y: 0, borderRadius: mega ? 28 : 34, padding: small ? 4 : 8 }}
            transition={spring}
          >
            <div className="nav-row">
              {t.items.map((item) => {
                const lit = active(item.href);
                const label = (
                  <>
                    {lit && <motion.i aria-hidden layoutId="active" transition={pillSpring} />}
                    {item.label}
                  </>
                );
                return item.hasMegaMenu ? (
                  <button
                    type="button"
                    key={item.href}
                    ref={services}
                    aria-current={lit ? 'page' : undefined}
                    aria-controls="directory"
                    aria-expanded={mega}
                    onClick={() => show(!mega)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown' || (mega && e.key === 'Tab' && !e.shiftKey)) {
                        e.preventDefault();
                        show(true);
                        requestAnimationFrame(() =>
                          nav.current?.querySelector<HTMLAnchorElement>('#directory a')?.focus(),
                        );
                      }
                    }}
                  >
                    {label}
                    <ChevronDown size={15} />
                  </button>
                ) : (
                  <Link
                    key={item.href}
                    href={href(item.href)}
                    aria-current={lit ? 'page' : undefined}
                    onClick={() => show(false)}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>

            <motion.div
              id="directory"
              onKeyDown={(e) => {
                if (
                  e.key === 'Tab' &&
                  e.shiftKey &&
                  e.target === e.currentTarget.querySelector('a')
                ) {
                  e.preventDefault();
                  services.current?.focus();
                }
              }}
              inert={!mega}
              initial={false}
              animate={{ height: mega ? 'auto' : 0 }}
              transition={spring}
            >
              <motion.div
                className="mega"
                initial={false}
                animate={{ opacity: mega ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : mega ? 0.2 : 0.12 }}
              >
                <div className="directory">
                  {rows}
                  {all}
                </div>
                <div className="preview">
                  <motion.div
                    key={service.slug}
                    initial={reduce ? false : { opacity: 0.25, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { duration: 0.2, ease: MOTION_EASE.expressiveTuple }
                    }
                  >
                    {megaOpened && (
                      <Photo sizes="300px" src={service.image} alt={service.imageAlt[locale]} />
                    )}
                    <h2>{service.name[locale]}</h2>
                    <p>{service.desc[locale]}</p>
                    <Link href={href('/services/' + service.slug)} onClick={() => show(false)}>
                      {SITE_CONTENT[locale].expertise.exploreLabel}
                      <ArrowUpRight size={17} />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </nav>

        <motion.div
          className="capsule actions"
          layout={reduce ? false : 'position'}
          initial={reduce ? false : { opacity: 0.4, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring}
        >
          <Language locale={locale} />
          {action}
          <button
            type="button"
            className="menu-trigger"
            ref={opener}
            aria-expanded={mobile}
            aria-controls="mobile"
            aria-label={t.menuOpenLabel}
            onClick={openMobileMenu}
          >
            <Menu />
          </button>
        </motion.div>
      </motion.div>

      <dialog
        id="mobile"
        ref={dialog}
        aria-label={t.menuOpenLabel}
        onCancel={(e) => {
          e.preventDefault();
          dismiss();
        }}
      >
        {mobile && (
          <motion.div
            className="mobile-sheet"
            initial={reduce ? false : { clipPath: sheetOriginClip }}
            animate={{
              clipPath: closing ? sheetOriginClip : 'inset(0px 0px 0px 0px round 0px)',
            }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    duration: closing ? 0.24 : 0.38,
                    ease: MOTION_EASE.expressiveTuple,
                  }
            }
            onAnimationComplete={() => {
              if (closing) expand(false);
            }}
          >
            <div className="mobile-head">
              <img width="44" src="/brand/kbl-emblem.svg" alt="" />
              <Language locale={locale} />
              <button type="button" autoFocus aria-label={t.menuCloseLabel} onClick={dismiss}>
                <X />
              </button>
            </div>

            <nav>
              {t.items.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: closing ? 0 : 1, y: 0 }}
                  transition={{
                    duration: reduce ? 0 : 0.18,
                    delay: reduce || closing ? 0 : 0.04 + i * 0.035,
                  }}
                >
                  {item.hasMegaMenu ? (
                    <>
                      <button
                        type="button"
                        aria-current={active(item.href) ? 'page' : undefined}
                        aria-expanded={directory}
                        aria-controls="mobile-services"
                        onClick={() => list(!directory)}
                      >
                        <small>03</small>
                        {item.label}
                        <ChevronDown />
                      </button>
                      <motion.div
                        id="mobile-services"
                        className="directory"
                        inert={!directory}
                        initial={false}
                        animate={{
                          height: directory ? 'auto' : 0,
                          opacity: directory ? 1 : 0,
                        }}
                        transition={reduce ? { duration: 0 } : tileSpring}
                        style={{ overflow: 'hidden' }}
                      >
                        {rows}
                        {all}
                      </motion.div>
                    </>
                  ) : (
                    <Link
                      href={href(item.href)}
                      aria-current={active(item.href) ? 'page' : undefined}
                      onClick={() => expand(false)}
                    >
                      <small>0{i + 1}</small>
                      {item.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>

            {action}
            <p>{BUSINESS.tagline[locale]}</p>
            {BUSINESS.phones.map((p) => (
              <a className="mobile-phone" key={p.href} href={p.href}>
                {p.display}
              </a>
            ))}
          </motion.div>
        )}
      </dialog>
    </motion.header>
  );
}
