'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

/**
 * Lightweight, non-interactive gold page scroll progress bar.
 * Uses transform: scaleX() via rAF-coalesced listeners including visualViewport
 * so mobile address-bar resizing and orientation changes remain accurate.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = barRef.current;
    if (!el || reduced) return;

    let frame = 0;

    function update() {
      frame = 0;
      if (!el) return;
      const doc = document.documentElement;
      const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
      const scrollable = doc.scrollHeight - viewportHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      el.style.transform = `scaleX(${progress})`;
    }

    function queue() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(queue);
    observer.observe(document.body);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue, { passive: true });
    window.visualViewport?.addEventListener('resize', queue);
    update();

    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      window.visualViewport?.removeEventListener('resize', queue);
    };
  }, [pathname, reduced]);

  if (reduced) return null;

  return (
    <div className="kbl-scroll-progress-track" aria-hidden="true">
      <div ref={barRef} className="kbl-scroll-progress-fill" />
    </div>
  );
}
