'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowDown, Pause, Play } from 'lucide-react';
import Link from 'next/link';
import { localePath, type Locale } from '@/config/business';
import { SITE_CONTENT } from '@/content/site-content';
import { SERVICE_DIVISIONS } from '@/content/services';
import { getProfileMetrics, MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';
import { useMotionProfile } from '@/lib/motion/useReducedMotion';
import { ensureGsapRegistered } from '@/lib/motion/orchestration';
import { Photo } from '../motion/RevealImage';

const count = SERVICE_DIVISIONS.length;
const interval = MOTION_DURATION.heroSlideInterval;

let heroIntroPlayed = false;

export function HeroSection({ locale }: { locale: Locale }) {
  const { hero: t, showroom } = SITE_CONTENT[locale];
  const heroRef = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLElement>(null);
  const countdown = useRef<Animation | null>(null);
  const requestSeq = useRef(0);
  const hasPlayedRef = useRef(false);

  // Multi-touch-safe horizontal swipe tracking
  const activePointers = useRef<Map<number, { x: number; y: number }>>(new Map());
  const swipeSession = useRef<{
    id: number;
    startX: number;
    startY: number;
    locked: 'horizontal' | 'vertical' | null;
  } | null>(null);
  const suppressClick = useRef(false);

  const profile = useMotionProfile();
  const reduced = profile === 'reduced';

  const [explicitPause, setExplicitPause] = useState(false);
  const [pointerPaused, setPointerPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [preloadNext, setPreloadNext] = useState(false);
  const [previous, setPrevious] = useState<number>();
  const [slide, setSlide] = useState(0);
  const [requested, requestSlide] = useState(0);

  const playing = !reduced && !explicitPause;
  const running = playing && visible && !pointerPaused && !focusPaused;

  useEffect(() => {
    const timer = window.setTimeout(() => setPreloadNext(true), 1600);
    return () => window.clearTimeout(timer);
  }, []);

  useGSAP(
    () => {
      const root = heroRef.current;
      if (!root || profile === 'reduced' || hasPlayedRef.current) return;

      ensureGsapRegistered();
      hasPlayedRef.current = true;

      const quickReturn = heroIntroPlayed;
      heroIntroPlayed = true;

      const metrics = getProfileMetrics(profile);
      const isAdaptive = profile === 'adaptive';

      const kicker = root.querySelector('.kicker');
      const lines = root.querySelectorAll('h1 > span');
      const body = root.querySelector('.hero-copy > p');
      const actions = root.querySelector('.hero-actions');
      const discover = root.querySelector('.discover');
      const portal = root.querySelector('.portal');
      const controls = root.querySelector('.slide-controls');

      const tl = gsap.timeline({
        defaults: { ease: MOTION_EASE.entrance },
      });

      if (quickReturn) {
        tl.from(
          [kicker, lines, body, actions, portal],
          {
            y: metrics.subtle,
            duration: MOTION_DURATION.interaction * metrics.durationScale,
            stagger: 0.035,
            clearProps: 'transform',
          },
          0,
        );
        return () => tl.kill();
      }

      const isKannada = locale === 'kn';
      const lineDist = isKannada ? metrics.subtle : metrics.reveal;

      if (kicker) {
        tl.from(
          kicker,
          {
            x: isAdaptive ? 0 : -metrics.subtle,
            y: isAdaptive ? metrics.subtle : 0,
            duration: MOTION_DURATION.interaction * metrics.durationScale,
            clearProps: 'transform',
          },
          0.03,
        );
      }

      if (lines.length) {
        tl.from(
          lines,
          {
            y: lineDist,
            duration:
              (isKannada ? MOTION_DURATION.sectionReveal : MOTION_DURATION.textReveal) *
              metrics.durationScale,
            stagger: isKannada ? metrics.staggerTight : metrics.staggerNormal,
            clearProps: 'transform',
          },
          0.08,
        );
      }

      if (body) {
        tl.from(
          body,
          {
            y: metrics.subtle,
            duration: MOTION_DURATION.sectionReveal * metrics.durationScale,
            clearProps: 'transform',
          },
          0.18,
        );
      }

      if (actions) {
        tl.from(
          actions,
          {
            y: metrics.subtle,
            duration: MOTION_DURATION.interaction * metrics.durationScale,
            clearProps: 'transform',
          },
          0.24,
        );
      }

      if (portal) {
        tl.from(
          portal,
          {
            scale: isAdaptive ? 0.98 : 0.975,
            y: metrics.subtle,
            duration: MOTION_DURATION.imageReveal * metrics.durationScale,
            clearProps: 'transform',
          },
          0.1,
        );
      }

      if (controls || discover) {
        tl.from(
          [controls, discover].filter(Boolean),
          {
            y: 8,
            duration: MOTION_DURATION.interaction * metrics.durationScale,
            stagger: 0.05,
            clearProps: 'transform',
          },
          0.36,
        );
      }

      return () => {
        tl.kill();
      };
    },
    { scope: heroRef, revertOnUpdate: true, dependencies: [locale, profile] },
  );

  useEffect(() => {
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    if (scene.current) observer.observe(scene.current);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    if (!fill.current) return;
    const animation = fill.current.animate(
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      { duration: interval, fill: 'forwards' },
    );
    countdown.current = animation;
    animation.onfinish = () => {
      setSlide((currentSlide) => {
        const nextIdx = (currentSlide + 1) % count;
        requestSeq.current += 1;
        requestSlide(nextIdx);
        return currentSlide;
      });
    };
    return () => {
      animation.onfinish = null;
      animation.cancel();
    };
  }, [slide]);

  useEffect(() => {
    const animation = countdown.current;
    if (!animation) return;
    if (running && requested === slide) animation.play();
    else animation.pause();
  }, [running, requested, slide]);

  // Decode target slide selectively and ignore stale callbacks during rapid clicks/swipes
  useEffect(() => {
    if (requested === slide) return;
    const seq = requestSeq.current;
    const photo = scene.current?.querySelector<HTMLImageElement>(`img[data-slide="${requested}"]`);
    if (!photo) return;
    let cancelled = false;

    const commit = () => {
      if (cancelled || seq !== requestSeq.current) return;
      setPrevious(slide);
      setSlide(requested);
    };

    if (typeof photo.decode === 'function') {
      photo.decode().then(commit, () => {
        if (!cancelled && seq === requestSeq.current) {
          requestSlide(slide);
        }
      });
    } else {
      commit();
    }

    return () => {
      cancelled = true;
    };
  }, [requested, slide]);

  const goToSlide = (target: number) => {
    setPreloadNext(true);
    requestSeq.current += 1;
    requestSlide((target + count) % count);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setPreloadNext(true);
    if ((e.target as HTMLElement).closest('button')) return;
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    // Cancel swipe when multi-touch (e.g. pinch-to-zoom) starts
    if (activePointers.current.size > 1) {
      swipeSession.current = null;
      return;
    }
    // Avoid hijacking browser back/forward edge swipes
    if (e.clientX < 20 || e.clientX > window.innerWidth - 20) {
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

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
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

  const clearPointer = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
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
      goToSlide(dx < 0 ? requested + 1 : requested - 1);
    }
  };

  const pauseLabel = locale === 'kn' ? 'ಸ್ಲೈಡ್ ಪ್ರದರ್ಶನವನ್ನು ವಿರಾಮಗೊಳಿಸಿ' : 'Pause slideshow';
  const playLabel = locale === 'kn' ? 'ಸ್ಲೈಡ್ ಪ್ರದರ್ಶನವನ್ನು ಪ್ರಾರಂಭಿಸಿ' : 'Play slideshow';
  const s = SERVICE_DIVISIONS[slide];
  const nextUp = (slide + 1) % count;

  return (
    <section ref={heroRef} className="hero">
      <div className="hero-copy">
        <div className="kicker">{t.bottomTag}</div>
        <h1>
          <span>{t.line1}</span>
          <span>{t.line2Accent}</span>
          <span>{t.line3}</span>
        </h1>
        <p>{t.subtitle}</p>
        <div className="hero-actions">
          <Link className="primary kbl-btn-primary" href={localePath(locale, '/services')}>
            <span>{t.primaryCta}</span>
            <ArrowUpRight size={19} />
          </Link>
          <Link className="kbl-btn-secondary" href={localePath(locale, '/enquiry')}>
            <span>{t.secondaryCta}</span>
            <ArrowUpRight size={19} />
          </Link>
        </div>
        <a className="discover" href="#kbl-divisions">
          <ArrowDown size={17} />
          {t.scrollHint}
        </a>
      </div>

      <div
        className="portal"
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') setPointerPaused(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') setPointerPaused(false);
        }}
        onFocusCapture={() => setFocusPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocusPaused(false);
          }
        }}
      >
        <div
          className="scene"
          ref={scene}
          data-running={running}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(e) => clearPointer(e, false)}
          onPointerCancel={(e) => clearPointer(e, true)}
          onClickCapture={(e) => {
            if (suppressClick.current) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
        >
          {SERVICE_DIVISIONS.map((division, index) => {
            // Selective network waterfall: render Slide 0 at SSR/LCP; preload Slide 1 only after
            // initial settle window or interaction so off-index images never contend with LCP.
            const shouldMount =
              index === 0 ||
              index === slide ||
              index === previous ||
              index === requested ||
              (preloadNext && index === nextUp);

            if (!shouldMount) return null;

            return (
              <Photo
                key={division.image}
                data-slide={index}
                src={division.image}
                alt={division.imageAlt[locale]}
                sizes="(max-width: 899px) 92vw, (max-width: 1199px) 46vw, 44vw"
                aria-hidden={index !== slide}
                data-previous={index === previous}
                loading="eager"
                decoding={index === 0 ? 'sync' : 'async'}
                fetchPriority={index === 0 ? 'high' : 'low'}
              />
            );
          })}

          <button
            type="button"
            className="slide-toggle"
            aria-label={playing ? pauseLabel : playLabel}
            onClick={() => {
              if (reduced) return;
              setExplicitPause((prev) => !prev);
            }}
          >
            {playing ? <Pause size={17} /> : <Play size={17} />}
          </button>

          <div className="slide-controls">
            <button
              type="button"
              aria-label={showroom.previousLabel}
              onClick={() => goToSlide(requested - 1)}
            >
              <ArrowLeft size={19} />
            </button>
            <span aria-live={running ? 'off' : 'polite'}>{s.index}</span>
            <i aria-hidden="true">
              <b key={slide} ref={fill} />
            </i>
            {String(count).padStart(2, '0')}
            <button
              type="button"
              aria-label={showroom.nextLabel}
              onClick={() => goToSlide(requested + 1)}
            >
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
