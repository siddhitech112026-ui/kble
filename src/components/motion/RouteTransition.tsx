'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { switchLocalePath } from '@/config/business';
import { getProfileMetrics, MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';
import { useMotionProfile } from '@/lib/motion/useReducedMotion';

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
 * React-safe synchronous previous-route / current-route transition classifier.
 * Uses React's state-from-previous-render pattern (zero render-time ref mutations)
 * so the very first committed frame of every navigation carries the right variant.
 */
export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const canonicalPath = switchLocalePath(pathname || '/', 'en');
  const profile = useMotionProfile();

  const [routeState, setRouteState] = useState<{
    current: string;
    variant: RouteTransitionVariant;
  }>({
    current: canonicalPath,
    variant: 'initial',
  });

  if (routeState.current !== canonicalPath) {
    setRouteState({
      current: canonicalPath,
      variant: classifyTransition(routeState.current, canonicalPath),
    });
  }

  const { variant } = routeState;
  const reduced = profile === 'reduced';
  const metrics = getProfileMetrics(profile);
  const shift = profile === 'adaptive' ? 12 : 18;
  const rise = profile === 'adaptive' ? 10 : 14;

  const initialProps =
    reduced || variant === 'initial'
      ? false
      : variant === 'service-to-service'
        ? { opacity: 0.92, x: shift }
        : variant === 'overview-detail'
          ? { opacity: 0.92, scale: 0.992, y: rise }
          : { opacity: 0.92, y: rise };

  const dur =
    variant === 'service-to-service'
      ? 0.36 * metrics.durationScale
      : MOTION_DURATION.routeTransition * metrics.durationScale;

  return (
    <motion.div
      key={canonicalPath}
      data-route-transition={variant}
      initial={initialProps}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      transition={
        reduced || variant === 'initial'
          ? { duration: 0 }
          : { duration: dur, ease: MOTION_EASE.expressiveTuple }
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
          transition={{ duration: 0.52 * metrics.durationScale, ease: MOTION_EASE.curtainTuple }}
        />
      )}
      {children}
    </motion.div>
  );
}
