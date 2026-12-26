/**
 * Regal Flow 5.0 — Centralized Motion Tokens & Hierarchy
 *
 * Four-Level Motion Hierarchy:
 * - Level 1 (Signature): Hero choreography, page transitions, Service Showroom, Dynamic Island
 * - Level 2 (Expressive Editorial): Display headings, varied image reveals, service tiles, scroll storytelling
 * - Level 3 (Fast Microinteractions): Buttons, links, navigation tabs, selectors, form controls
 * - Level 4 (Restrained Supporting): Body paragraphs, lists, footer groups, privacy/legal content
 */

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
  heroSlideCrossfade: 900, // ms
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
  // GSAP eases
  entrance: 'power3.out',
  standard: 'power2.out',
  expressive: 'expo.out',
  curtain: 'power4.inOut',
  // Motion / CSS cubic-bezier tuples
  expressiveTuple: [0.16, 1, 0.3, 1] as const,
  standardTuple: [0.22, 1, 0.36, 1] as const,
  curtainTuple: [0.76, 0, 0.24, 1] as const,
} as const;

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
