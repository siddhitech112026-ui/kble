'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { switchLocalePath } from '@/config/business';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

export type RouteTransitionVariant =
  | 'initial'
  | 'corporate-curved'
  | 'overview-detail'
  | 'service-to-service';

function classifyTransition(prevPath: string, nextPath: string): RouteTransitionVariant {
  if (!prevPath || prevPath === nextPath) return 'initial';

  const isPrevOverview = prevPath === '/services';
  const isNextOverview = nextPath === '/services';
  const isPrevDetail = prevPath.startsWith('/services/');
  const isNextDetail = nextPath.startsWith('/services/');

  if ((isPrevOverview && isNextDetail) || (isPrevDetail && isNextOverview)) {
    return 'overview-detail';
  }
  if (isPrevDetail && isNextDetail) {
    return 'service-to-service';
  }
  return 'corporate-curved';
}

/**
 * Context-aware, non-blocking page transition wrapper for same-document navigation.
 * - Normalizes path via switchLocalePath(..., 'en') so query-only (?service=) or hash changes
 *   never trigger a route transition.
 * - Skips route-level animation on initial load so HeroSection / inner page entrance owns mount.
 * - Never renders a blocking full-screen curtain; Header and ContactIsland remain persistent.
 */
export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const canonicalPath = switchLocalePath(pathname || '/', 'en');
  const reduced = useReducedMotion();

  const prevPathRef = useRef<string>(canonicalPath);
  const [variant, setVariant] = useState<RouteTransitionVariant>('initial');

  useEffect(() => {
    const prev = prevPathRef.current;
    if (prev !== canonicalPath) {
      setVariant(classifyTransition(prev, canonicalPath));
      prevPathRef.current = canonicalPath;
    }
  }, [canonicalPath]);

  const initialProps =
    reduced || variant === 'initial'
      ? false
      : variant === 'service-to-service'
        ? { opacity: 0.92, x: 18 }
        : variant === 'overview-detail'
          ? { opacity: 0.92, scale: 0.99, y: 10 }
          : { opacity: 0.92, y: 14 };

  return (
    <motion.div
      key={canonicalPath}
      data-route-transition={variant}
      initial={initialProps}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      transition={
        reduced || variant === 'initial'
          ? { duration: 0 }
          : {
              duration:
                variant === 'service-to-service' ? 0.38 : MOTION_DURATION.routeTransition,
              ease: MOTION_EASE.expressiveTuple,
            }
      }
      className="kbl-route-stage"
    >
      {!reduced && variant === 'corporate-curved' && (
        <motion.div
          key={`ribbon-${canonicalPath}`}
          aria-hidden="true"
          className="kbl-route-ribbon"
          initial={{ scaleX: 0.15, opacity: 0.95 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ duration: 0.55, ease: MOTION_EASE.curtainTuple }}
        />
      )}
      {children}
    </motion.div>
  );
}
