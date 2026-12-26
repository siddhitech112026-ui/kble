'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowDown, Pause, Play } from 'lucide-react';
import { localePath, type Locale } from '@/config/business';
import { SITE_CONTENT } from '@/content/site-content';
import { SERVICE_DIVISIONS } from '@/content/services';
import { Photo } from '../motion/RevealImage';
import Link from 'next/link';

import { useReducedMotion } from '@/lib/motion/useReducedMotion';

const count = SERVICE_DIVISIONS.length;
const interval = 3000;

export function HeroSection({ locale }: { locale: Locale }) {
  const { hero: t, showroom } = SITE_CONTENT[locale];
  const scene = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLElement>(null);
  const countdown = useRef<Animation | null>(null);
  const reduced = useReducedMotion();
  const [play, setPlay] = useState<boolean>();
  const [visible, setVisible] = useState(false);
  const [previous, setPrevious] = useState<number>();
  const [slide, setSlide] = useState(0);
  const [requested, requestSlide] = useState(0);
  const playing = play ?? !reduced;
  const running = playing && visible;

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

  // The fill itself is the clock, so pausing preserves the remaining time.
  useEffect(() => {
    const animation = fill.current!.animate(
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      { duration: interval, fill: 'forwards' },
    );
    countdown.current = animation;
    animation.onfinish = () => requestSlide((slide + 1) % count);
    return () => {
      animation.onfinish = null;
      animation.cancel();
    };
  }, [slide]);

  useEffect(() => {
    const animation = countdown.current!;
    if (running && requested === slide) animation.play();
    else animation.pause();
  }, [running, requested, slide]);

  useEffect(() => {
    if (requested === slide) return;
    const photo = scene.current!.querySelectorAll('img')[requested];
    let cancelled = false;
    photo.decode().then(
      () => {
        if (!cancelled) {
          setPrevious(slide);
          setSlide(requested);
        }
      },
      () => {
        if (!cancelled) requestSlide(slide);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [requested, slide]);

  const pauseLabel = locale === 'kn' ? 'ಸ್ಲೈಡ್ ಪ್ರದರ್ಶನವನ್ನು ವಿರಾಮಗೊಳಿಸಿ' : 'Pause slideshow';
  const playLabel = locale === 'kn' ? 'ಸ್ಲೈಡ್ ಪ್ರದರ್ಶನವನ್ನು ಪ್ರಾರಂಭಿಸಿ' : 'Play slideshow';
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
        <div className="scene" ref={scene} data-running={running}>
          {SERVICE_DIVISIONS.map((division, index) => (
            <Photo
              key={division.image}
              src={division.image}
              alt={division.imageAlt[locale]}
              aria-hidden={index !== slide}
              data-previous={index === previous}
              loading="eager"
              fetchPriority={index === 0 ? 'high' : 'low'}
            />
          ))}
          <button
            className="slide-toggle"
            aria-label={playing ? pauseLabel : playLabel}
            onClick={() => setPlay(!playing)}
          >
            {playing ? <Pause size={17} /> : <Play size={17} />}
          </button>
          <div className="slide-controls">
            <button
              aria-label={showroom.previousLabel}
              onClick={() => requestSlide((requested + count - 1) % count)}
            >
              <ArrowLeft size={19} />
            </button>
            <span aria-live={running ? 'off' : 'polite'}>{s.index}</span>
            <i aria-hidden="true">
              <b key={slide} ref={fill} />
            </i>
            {String(count).padStart(2, '0')}
            <button
              aria-label={showroom.nextLabel}
              onClick={() => requestSlide((requested + 1) % count)}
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
