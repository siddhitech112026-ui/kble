'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { MotionConfig } from 'motion/react';
import type { Locale } from '@/config/business';
import { MOTION_EASE } from '@/lib/motion/tokens';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface MotionContextValue {
  reducedMotion: boolean;
  locale: Locale;
  isTransitioning: boolean;
  navigate: (href: string) => void;
}

const MotionContext = createContext<MotionContextValue>({
  reducedMotion: false,
  locale: 'en',
  isTransitioning: false,
  navigate: () => {},
});

export function useMotionContext() {
  return useContext(MotionContext);
}

interface MotionProviderProps {
  children: React.ReactNode;
  locale: Locale;
}

export function MotionProvider({ children, locale }: MotionProviderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const safetyTimerRef = useRef<number | null>(null);
  const pendingHrefRef = useRef<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const clearSafetyTimer = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  const openCurtain = useCallback(() => {
    clearSafetyTimer();
    const curtain = curtainRef.current;
    if (!curtain) {
      setIsTransitioning(false);
      return;
    }
    gsap.killTweensOf(curtain);
    gsap.to(curtain, {
      scaleY: 0,
      transformOrigin: 'top center',
      duration: 0.42,
      ease: MOTION_EASE.curtain,
      onComplete: () => {
        gsap.set(curtain, { visibility: 'hidden', scaleY: 0 });
        setIsTransitioning(false);
        ScrollTrigger.refresh();
      },
    });
  }, [clearSafetyTimer]);

  // Whenever the route finishes changing, reveal the new page and refresh ScrollTrigger
  useEffect(() => {
    pendingHrefRef.current = null;
    if (isTransitioning) {
      openCurtain();
    } else {
      const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
      return () => window.clearTimeout(id);
    }
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  // Re-measure ScrollTrigger when fonts finish loading
  useEffect(() => {
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
    }
  }, []);

  const navigate = useCallback(
    (href: string) => {
      if (!href) return;
      const targetPath = href.split('#')[0].split('?')[0] || '/';
      const currentClean = pathname || '/';

      if (reducedMotion || targetPath === currentClean) {
        router.push(href);
        return;
      }

      const curtain = curtainRef.current;
      if (!curtain) {
        router.push(href);
        return;
      }

      pendingHrefRef.current = href;
      setIsTransitioning(true);
      clearSafetyTimer();
      gsap.killTweensOf(curtain);

      gsap.set(curtain, {
        visibility: 'visible',
        transformOrigin: 'bottom center',
        scaleY: 0,
      });

      gsap.to(curtain, {
        scaleY: 1,
        duration: 0.34,
        ease: MOTION_EASE.curtain,
        onComplete: () => {
          const nextTarget = pendingHrefRef.current || href;
          router.push(nextTarget);
          // Safety guard: never allow overlay to remain stuck if navigation aborts or resolves identically
          safetyTimerRef.current = window.setTimeout(() => {
            openCurtain();
          }, 950);
        },
      });
    },
    [clearSafetyTimer, openCurtain, pathname, reducedMotion, router]
  );

  useEffect(() => {
    return () => {
      clearSafetyTimer();
      if (curtainRef.current) gsap.killTweensOf(curtainRef.current);
    };
  }, [clearSafetyTimer]);

  return (
    <MotionConfig reducedMotion="user">
      <MotionContext.Provider value={{ reducedMotion, locale, isTransitioning, navigate }}>
        {children}
        <div
          ref={curtainRef}
          aria-hidden="true"
          className="kbl-page-curtain"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 90,
            background: 'linear-gradient(180deg, #0b1220 0%, #101827 100%)',
            borderTop: '2px solid #C5A059',
            transform: 'scaleY(0)',
            visibility: 'hidden',
            pointerEvents: isTransitioning ? 'auto' : 'none',
          }}
        />
      </MotionContext.Provider>
    </MotionConfig>
  );
}
