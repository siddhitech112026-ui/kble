/**
 * Regal Flow 5.1 — Centralized Motion Tokens & Adaptive Profile Scaling
 *
 * Four-Level Motion Hierarchy:
 * - Level 1 (Signature): Hero choreography, page transitions, Service Showroom, Dynamic Island
 * - Level 2 (Expressive Editorial): Display headings, varied image reveals, service tiles, scroll storytelling
 * - Level 3 (Fast Microinteractions): Buttons, links, navigation tabs, selectors, form controls
 * - Level 4 (Restrained Supporting): Body paragraphs, lists, footer groups, privacy/legal content
 */

import type { MotionProfile } from './useReducedMotion';

export const MOTION_DURATION = {
  press: 0.1,
  fast: 0.18,
  hover: 0.26,
  interaction: 0.35,
  expansion: 0.45,
  routeTransition: 0.55,
  sectionReveal: 0.65,
  imageReveal: 0.7,
  textReveal: 0.75,
  heroChoreography: 1.05,
  heroSlideInterval: 5800, // ms
  heroSlideCrossfade: 850, // ms
} as const;

export const MOTION_STAGGER = {
  tight: 0.045,
  normal: 0.065,
  expressive: 0.09,
} as const;

export const MOTION_DISTANCE = {
  micro: 4,
  subtle: 12,
  reveal: 22,
  stage: 32,
} as const;

export const MOTION_EASE = {
  entrance: 'power3.out',
  standard: 'power2.out',
  expressive: 'expo.out',
  curtain: 'power4.inOut',
  expressiveTuple: [0.16, 1, 0.3, 1] as const,
  standardTuple: [0.22, 1, 0.36, 1] as const,
  curtainTuple: [0.76, 0, 0.24, 1] as const,
} as const;

export function getProfileMetrics(profile: MotionProfile) {
  if (profile === 'reduced') {
    return {
      subtle: 0,
      reveal: 0,
      stage: 0,
      staggerTight: 0,
      staggerNormal: 0,
      durationScale: 0,
    };
  }
  if (profile === 'adaptive') {
    return {
      subtle: 8,
      reveal: 14,
      stage: 20,
      staggerTight: 0.035,
      staggerNormal: 0.048,
      durationScale: 0.85,
    };
  }
  return {
    subtle: MOTION_DISTANCE.subtle,
    reveal: MOTION_DISTANCE.reveal,
    stage: MOTION_DISTANCE.stage,
    staggerTight: MOTION_STAGGER.tight,
    staggerNormal: MOTION_STAGGER.normal,
    durationScale: 1,
  };
}

/**
 * Preserved ContactIsland measured shell spring (stiffness 320, damping 33, mass 0.8).
 */
export const surfaceSpring = {
  type: 'spring',
  stiffness: 320,
  damping: 33,
  mass: 0.8,
  restDelta: 0.01,
  restSpeed: 0.01,
} as const;

/**
 * Crisp spring for active navigation pills and showroom tab selectors.
 */
export const indicatorSpring = {
  type: 'spring',
  stiffness: 380,
  damping: 34,
  mass: 0.7,
  restDelta: 0.01,
  restSpeed: 0.01,
} as const;

/**
 * Measured spring for expandable service tiles and larger disclosure cards.
 */
export const tileSpring = {
  type: 'spring',
  stiffness: 300,
  damping: 32,
  mass: 0.85,
  restDelta: 0.01,
  restSpeed: 0.01,
} as const;

/**
 * Immediate spring for small control chevrons, badges, and icon switches.
 */
export const controlSpring = {
  type: 'spring',
  stiffness: 440,
  damping: 32,
  mass: 0.6,
  restDelta: 0.01,
  restSpeed: 0.01,
} as const;
