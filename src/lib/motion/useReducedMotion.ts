'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';
const COMPACT_QUERY = '(max-width: 899px)';

function subscribeReduced(update: () => void) {
  const media = matchMedia(REDUCED_QUERY);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReduced,
    () => matchMedia(REDUCED_QUERY).matches,
    () => true,
  );
}

export function useIsCompactViewport(): boolean {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const media = matchMedia(COMPACT_QUERY);
    const sync = () => setCompact(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  return compact;
}

export function detectIsKannada(explicitLocale?: 'en' | 'kn'): boolean {
  if (explicitLocale) return explicitLocale === 'kn';
  if (typeof document !== 'undefined') {
    return document.documentElement.lang === 'kn';
  }
  return false;
}
