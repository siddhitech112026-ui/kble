'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMotionContext } from './MotionProvider';
import { BUSINESS } from '@/config/business';
import { MOTION_EASE } from '@/lib/motion/tokens';

const INTRO_STORAGE_KEY = 'kbl_brand_intro_played_v1';

export function BrandIntro({ isHome }: { isHome: boolean }) {
  const { reducedMotion, locale } = useMotionContext();
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }
    if (!isHome) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      if (window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1') return;
      setVisible(true);
    } catch {
      // Ignore storage errors and render homepage immediately
    }
  }, [isHome, reducedMotion]);

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {}
    setVisible(false);
  };

  useGSAP(
    () => {
      if (!visible || !rootRef.current) return;

      const safety = window.setTimeout(dismiss, 2400);

      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(safety);
          dismiss();
        },
      });

      const outerShield = rootRef.current.querySelector('.intro-shield-outer') as SVGPathElement | null;
      const innerShield = rootRef.current.querySelector('.intro-shield-inner') as SVGPathElement | null;

      if (outerShield) {
        const len = outerShield.getTotalLength();
        gsap.set(outerShield, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(outerShield, { strokeDashoffset: 0, duration: 0.45, ease: MOTION_EASE.entrance }, 0.05);
      }

      if (innerShield) {
        const len = innerShield.getTotalLength();
        gsap.set(innerShield, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(innerShield, { strokeDashoffset: 0, duration: 0.35, ease: MOTION_EASE.entrance }, 0.16);
      }

      tl.fromTo(
        '.intro-crest-details',
        { opacity: 0, scale: 0.92, transformOrigin: 'center center' },
        { opacity: 1, scale: 1, duration: 0.32, ease: MOTION_EASE.entrance },
        0.28
      )
        .fromTo(
          '.intro-monogram',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.32, ease: MOTION_EASE.entrance },
          0.38
        )
        .fromTo(
          '.intro-wordmark',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.38, ease: MOTION_EASE.entrance },
          0.52
        )
        .to(
          rootRef.current,
          {
            yPercent: -100,
            duration: 0.48,
            ease: MOTION_EASE.curtain,
          },
          0.95
        );

      return () => {
        window.clearTimeout(safety);
        tl.kill();
      };
    },
    { scope: rootRef, dependencies: [visible] }
  );

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="presentation"
      className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[#0b1220] px-6 text-center text-[#FAF8F3]"
      style={{ borderBottom: '1px solid rgba(197, 160, 89, 0.35)' }}
    >
      <div className="flex flex-col items-center gap-5">
        {/* Exact KBL shield paths from public/brand/kbl-emblem.svg */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 200 200"
          className="h-24 w-24 sm:h-28 sm:w-28"
          aria-hidden="true"
        >
          <path
            className="intro-shield-outer"
            d="M100 9 Q137 22 179 28 L175 109 Q170 158 100 191 Q30 158 25 109 L21 28 Q63 22 100 9Z"
            fill="#101827"
            stroke="#C5A059"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            className="intro-shield-inner"
            d="M100 20 Q135 32 168 37 L164 109 Q159 150 100 179 Q41 150 36 109 L32 37 Q65 32 100 20Z"
            fill="none"
            stroke="#C5A059"
            strokeWidth="1.2"
            opacity=".75"
          />
          <g className="intro-crest-details">
            <path
              d="M100 40 V68 M87 45 V50 Q87 60 100 61 Q113 60 113 50 V45 M100 36 L96.5 43 H103.5Z"
              fill="none"
              stroke="#C5A059"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M58 132 H142" stroke="#C5A059" strokeWidth="1.4" />
            <path
              d="M100 141 L108 149 L100 157 L92 149Z"
              fill="#B51F32"
              stroke="#C5A059"
              strokeWidth="1"
            />
          </g>
          <g className="intro-monogram" fill="#C5A059">
            <path
              d="M96 0V121H287V1372H96V1493H864V1372H672V827L1305 1372H1145V1493H1702V1372H1503L967 911L1696 121H1843V0H1337L672 725V121H864V0Z"
              transform="translate(44.589 115.000) scale(0.0229492 -0.0229492)"
            />
            <path
              d="M96 0V121H287V1372H96V1493H981Q1254 1493 1391.0 1401.0Q1528 1309 1528 1124Q1528 991 1433.5 913.0Q1339 835 1153 815Q1378 794 1498.0 695.0Q1618 596 1618 432Q1618 210 1450.5 105.0Q1283 0 926 0ZM672 870H803Q975 870 1058.0 932.5Q1141 995 1141 1124Q1141 1254 1060.5 1313.0Q980 1372 803 1372H672ZM672 121H815Q1006 121 1098.0 197.0Q1190 273 1190 432Q1190 592 1097.0 671.0Q1004 750 815 750H672Z"
              transform="translate(84.039 115.000) scale(0.0229492 -0.0229492)"
            />
            <path
              d="M96 0V121H287V1372H96V1493H864V1372H672V137H1260V373H1395V0Z"
              transform="translate(122.364 115.000) scale(0.0229492 -0.0229492)"
            />
          </g>
        </svg>

        <div className="intro-wordmark space-y-1">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A059]">
            {BUSINESS.shortName[locale]}
          </p>
          <p className="font-display text-lg font-semibold tracking-tight text-[#FAF8F3] sm:text-xl">
            {BUSINESS.legalName[locale]}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={dismiss}
        className="mt-10 border border-[#C5A059]/35 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF8F3]/75 transition hover:border-[#C5A059] hover:text-[#FAF8F3]"
      >
        {locale === 'kn' ? 'ಮುಂದುವರಿಯಿರಿ' : 'Skip'}
      </button>
    </div>
  );
}
