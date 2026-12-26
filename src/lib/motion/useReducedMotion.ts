'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

export type MotionProfile = 'full' | 'adaptive' | 'reduced';
export type ViewportTier =
  | 'small-mobile'
  | 'mobile'
  | 'portrait-tablet'
  | 'landscape-tablet'
  | 'laptop'
  | 'desktop';

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';
const COMPACT_QUERY = '(max-width: 899px)';

function subscribeMedia(query: string, update: () => void) {
  const media = matchMedia(query);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    (cb) => subscribeMedia(REDUCED_QUERY, cb),
    () => matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

export function useHasFinePointer(): boolean {
  return useSyncExternalStore(
    (cb) => subscribeMedia(FINE_POINTER_QUERY, cb),
    () => matchMedia(FINE_POINTER_QUERY).matches,
    () => true,
  );
}

export function useIsCompactViewport(): boolean {
  return useSyncExternalStore(
    (cb) => subscribeMedia(COMPACT_QUERY, cb),
    () => matchMedia(COMPACT_QUERY).matches,
    () => false,
  );
}

function subscribeResize(update: () => void) {
  window.addEventListener('resize', update, { passive: true });
  return () => window.removeEventListener('resize', update);
}

function readViewportTier(): ViewportTier {
  const w = window.innerWidth;
  if (w < 375) return 'small-mobile';
  if (w < 600) return 'mobile';
  if (w < 900) return 'portrait-tablet';
  if (w < 1200) return 'landscape-tablet';
  if (w < 1440) return 'laptop';
  return 'desktop';
}

export function useViewportTier(): ViewportTier {
  return useSyncExternalStore(subscribeResize, readViewportTier, () => 'desktop');
}

export function useClientHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

/**
 * Capability-aware motion profile separating accessibility preference from viewport/pointer adaptation:
 * - 'reduced': prefers-reduced-motion: reduce (minimal functional feedback only)
 * - 'adaptive': mobile/tablet or coarse-pointer touch screens (full motion identity with tighter distances)
 * - 'full': desktop with fine pointer and normal motion preference
 */
export function useMotionProfile(): MotionProfile {
  const reduced = useReducedMotion();
  const finePointer = useHasFinePointer();
  const tier = useViewportTier();

  if (reduced) return 'reduced';
  if (!finePointer || tier === 'small-mobile' || tier === 'mobile' || tier === 'portrait-tablet' || tier === 'landscape-tablet') {
    return 'adaptive';
  }
  return 'full';
}

export interface VisualViewportState {
  width: number;
  height: number;
  offsetLeft: number;
  offsetTop: number;
  scale: number;
  keyboardOpen: boolean;
  isPinchZoomed: boolean;
}

const DEFAULT_VIEWPORT: VisualViewportState = {
  width: 1440,
  height: 900,
  offsetLeft: 0,
  offsetTop: 0,
  scale: 1,
  keyboardOpen: false,
  isPinchZoomed: false,
};

/**
 * Tracks VisualViewport dimensions, offsets, scale, and on-screen keyboard presence
 * while distinguishing keyboard shrink from browser address-bar movement, orientation changes, and pinch-zoom.
 */
export function useVisualViewport(): VisualViewportState {
  const [state, setState] = useState<VisualViewportState>(DEFAULT_VIEWPORT);

  useEffect(() => {
    const vv = window.visualViewport;
    let raf = 0;
    let baselineHeight = window.innerHeight;
    let lastOrientation = window.innerWidth >= window.innerHeight;

    const measure = () => {
      raf = 0;
      const isLandscape = window.innerWidth >= window.innerHeight;
      if (isLandscape !== lastOrientation) {
        lastOrientation = isLandscape;
        baselineHeight = window.innerHeight;
      } else if (!vv || vv.scale <= 1.05) {
        // Track natural max viewport height when address bar expands/collapses without keyboard
        if (window.innerHeight > baselineHeight) {
          baselineHeight = window.innerHeight;
        }
      }

      const width = Math.round(vv?.width ?? window.innerWidth);
      const height = Math.round(vv?.height ?? window.innerHeight);
      const offsetLeft = Math.round(vv?.offsetLeft ?? 0);
      const offsetTop = Math.round(vv?.offsetTop ?? 0);
      const scale = Number((vv?.scale ?? 1).toFixed(2));
      const isPinchZoomed = scale > 1.05;

      const activeTag = document.activeElement?.tagName;
      const editableFocused =
        activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';
      const heightDelta = baselineHeight - height;
      // Require substantial vertical shrink (>135px) not explained by pinch zoom
      const keyboardOpen = !isPinchZoomed && (heightDelta > 135 || (editableFocused && heightDelta > 95));

      setState((prev) => {
        if (
          prev.width === width &&
          prev.height === height &&
          prev.offsetLeft === offsetLeft &&
          prev.offsetTop === offsetTop &&
          prev.scale === scale &&
          prev.keyboardOpen === keyboardOpen &&
          prev.isPinchZoomed === isPinchZoomed
        ) {
          return prev;
        }
        return { width, height, offsetLeft, offsetTop, scale, keyboardOpen, isPinchZoomed };
      });
    };

    const queue = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('resize', queue, { passive: true });
    window.addEventListener('focusin', queue);
    window.addEventListener('focusout', queue);
    vv?.addEventListener('resize', queue);
    vv?.addEventListener('scroll', queue);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', queue);
      window.removeEventListener('focusin', queue);
      window.removeEventListener('focusout', queue);
      vv?.removeEventListener('resize', queue);
      vv?.removeEventListener('scroll', queue);
    };
  }, []);

  return state;
}

export function detectIsKannada(explicitLocale?: 'en' | 'kn'): boolean {
  if (explicitLocale) return explicitLocale === 'kn';
  if (typeof document !== 'undefined') {
    return document.documentElement.lang === 'kn';
  }
  return false;
}
