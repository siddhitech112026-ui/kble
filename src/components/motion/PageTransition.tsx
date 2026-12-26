'use client';

import React, { useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useMotionContext } from './MotionProvider';
import { MOTION_EASE } from '@/lib/motion/tokens';

/**
 * Coordinates the incoming page entrance after route transitions.
 * Outgoing curtain wipe is managed by MotionProvider; this wraps page content
 * cleanly and falls back immediately when prefers-reduced-motion is enabled.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { reducedMotion } = useMotionContext();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        containerRef.current,
        { opacity: 0.92, y: 12 },
        { opacity: 1, y: 0, duration: 0.52, ease: MOTION_EASE.entrance, clearProps: 'transform,opacity' }
      );
    },
    { scope: containerRef, dependencies: [pathname, reducedMotion] }
  );

  return (
    <div ref={containerRef} key={pathname} className="kbl-page-shell">
      {children}
    </div>
  );
}
