'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowDown, Pause, Play } from 'lucide-react';
import Link from 'next/link';
import { localePath, type Locale } from '@/config/business';
import { SITE_CONTENT } from '@/content/site-content';
import { SERVICE_DIVISIONS } from '@/content/services';
import { MOTION_DISTANCE, MOTION_DURATION, MOTION_EASE, MOTION_STAGGER } from '@/lib/motion/tokens';
import { useIsCompactViewport, useReducedMotion } from '@/lib/motion/useReducedMotion';
import { ensureGsapRegistered } from '@/lib/motion/orchestration';
import { Photo } from '../motion/RevealImage';

const count = SERVICE_DIVISIONS.length;
const interval = MOTION_DURATION.heroSlideInterval;

// Track initial hero choreography once per document session so returning to '/'
// from an inner route feels crisp instead of replaying a full opening sequence.
let heroIntroPlayed = false;

export function HeroSection({ locale }: { locale: Locale }) {
  const { hero: t, showroom } = SITE_CONTENT[locale];
  const heroRef = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLElement>(null);
  const countdown = useRef<Animation | null>(null);
  const requestSeq = useRef(0);

  const reduced = useReducedMotion();
  const compact = useIsCompactViewport();

  const [explicitPause, setExplicitPause] = useState(false);
  const [interactionPause, setInteractionPause] = useState(false);
  const [visible, setVisible] = useState(false);
  const [previous, setPrevious] = useState<number>();
  const [slide, setSlide] = useState(0);
  const [requested, requestSlide] = useState(0);

  // Never allow autoplay while reduced motion is enabled.
  const userPaused = explicitPause;
  const playing = !reduced && !userPaused;
  const running = playing && visible && !interactionPause;

  useGSAP(
    () => {
      const root = heroRef.current;
      if (!root || reduced) return;

      ensureGsapRegistered();

      const quickReturn = heroIntroPlayed;
      heroIntroPlayed = true;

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
            y: 10,
            duration: MOTION_DURATION.interaction,
            stagger: 0.04,
            clearProps: 'transform',
          },
          0,
        );
        return () => tl.kill();
      }

      const isKannada = locale === 'kn';
      const lineDist = isKannada ? MOTION_DISTANCE.subtle : compact ? 14 : 24;

      if (kicker) {
        tl.from(
          kicker,
          {
            x: compact ? 0 : -14,
            y: compact ? 8 : 0,
            duration: MOTION_DURATION.interaction,
            clearProps: 'transform',
          },
          0.04,
        );
      }

      if (lines.length) {
        tl.from(
          lines,
          {
            y: lineDist,
            duration: isKannada ? MOTION_DURATION.sectionReveal : MOTION_DURATION.textReveal,
            stagger: isKannada ? MOTION_STAGGER.tight : MOTION_STAGGER.normal,
            clearProps: 'transform',
          },
          0.1,
        );
      }

      if (body) {
        tl.from(
          body,
          {
            y: MOTION_DISTANCE.subtle,
            duration: MOTION_DURATION.sectionReveal,
            clearProps: 'transform',
          },
          0.22,
        );
      }

      if (actions) {
        tl.from(
          actions,
          {
            y: 10,
            duration: MOTION_DURATION.interaction,
            clearProps: 'transform',
          },
          0.28,
        );
      }

      if (portal) {
        // Keep the primary LCP portal image opaque while settling scale subtly.
        tl.from(
          portal,
          {
            scale: 0.975,
            y: compact ? 12 : 16,
            duration: MOTION_DURATION.imageReveal,
            clearProps: 'transform',
          },
          0.12,
        );
      }

      if (controls || discover) {
        tl.from(
          [controls, discover].filter(Boolean),
          {
            y: 8,
            duration: MOTION_DURATION.interaction,
            stagger: 0.06,
            clearProps: 'transform',
          },
          0.42,
        );
      }

      return () => {
        tl.kill();
      };
    },
    { scope: heroRef, revertOnUpdate: true, dependencies: [locale, reduced, compact] },
  );

  useEffect(() => {
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(scene.current!);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  // The progress fill acts as the slideshow clock; pausing preserves remaining dwell time.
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
    if (running && requested === slide) {
      animation.play();
    } else {
      animation.pause();
    }
  }, [running, requested, slide]);

  // Decode target slide selectively and discard stale decode callbacks if user clicks rapidly.
  useEffect(() => {
    if (requested === slide) return;
    const seq = requestSeq.current;
    const photo = scene.current?.querySelectorAll('img')[requested];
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
    requestSeq.current += 1;
    requestSlide((target + count) % count);
  };

  const pauseLabel = locale === 'kn' ? 'ಸ್ಲೈಡ್ ಪ್ರದರ್ಶನವನ್ನು ವಿರಾಮಗೊಳಿಸಿ' : 'Pause slideshow';
  const playLabel = locale === 'kn' ? 'ಸ್ಲೈಡ್ ಪ್ರದರ್ಶನವನ್ನು ಪ್ರಾರಂಭಿಸಿ' : 'Play slideshow';
  const s = SERVICE_DIVISIONS[slide];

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
          if (e.pointerType === 'mouse') setInteractionPause(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') setInteractionPause(false);
        }}
        onFocusCapture={() => setInteractionPause(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setInteractionPause(false);
          }
        }}
      >
        <div className="scene" ref={scene} data-running={running}>
          {SERVICE_DIVISIONS.map((division, index) => {
            // Prioritize slide 0 for LCP; prepare active, requested, and next slide selectively.
            const shouldPrepare =
              index === 0 ||
              index === slide ||
              index === requested ||
              index === (slide + 1) % count;
            return (
              <Photo
                key={division.image}
                src={division.image}
                alt={division.imageAlt[locale]}
                aria-hidden={index !== slide}
                data-previous={index === previous}
                loading={shouldPrepare ? 'eager' : 'lazy'}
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
