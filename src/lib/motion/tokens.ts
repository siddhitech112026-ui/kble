export const MOTION_DURATION = {
  micro: 0.22,
  interactive: 0.35,
  textReveal: 0.72,
  imageReveal: 0.9,
  pageTransition: 0.7,
  stagger: 0.08,
  introTotal: 1.35,
} as const;

export const MOTION_EASE = {
  entrance: 'power3.out',
  curtain: 'power4.inOut',
  subtle: 'power2.out',
  expressiveCss: 'cubic-bezier(0.16, 1, 0.3, 1)',
  expressiveTuple: [0.16, 1, 0.3, 1] as const,
  standardTuple: [0.4, 0, 0.2, 1] as const,
} as const;

export const MOTION_SPRING = {
  island: {
    type: 'spring' as const,
    stiffness: 340,
    damping: 30,
    mass: 0.85,
  },
  tabIndicator: {
    type: 'spring' as const,
    stiffness: 420,
    damping: 34,
  },
  drawer: {
    type: 'spring' as const,
    stiffness: 320,
    damping: 32,
  },
} as const;
