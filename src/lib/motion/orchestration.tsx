'use client';

import React, { createContext, useContext } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';

let registered = false;

export function ensureGsapRegistered() {
  if (registered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
  registered = true;
}

/**
 * Explicit parent-child animation ownership context.
 * When true, child motion primitives (RevealText, RevealImage, ScrollReveal)
 * skip creating independent ScrollTriggers so the parent timeline owns their
 * entrance properties cleanly without conflicts.
 */
const OrchestrationContext = createContext(false);

export function OrchestrationProvider({
  active,
  children,
}: {
  active: boolean;
  children: React.ReactNode;
}) {
  return <OrchestrationContext.Provider value={active}>{children}</OrchestrationContext.Provider>;
}

export function useIsParentOrchestrated(explicit?: boolean): boolean {
  const contextOwned = useContext(OrchestrationContext);
  return explicit ?? contextOwned;
}
