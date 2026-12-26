export const MOTION_DURATION = { textReveal: 0.6, stagger: 0.065 };
export const MOTION_EASE = { entrance: 'power3.out', expressiveTuple: [0.16, 1, 0.3, 1] as const };
export const surfaceSpring = {
  type: 'spring',
  stiffness: 320,
  damping: 33,
  mass: 0.8,
  restDelta: 0.01,
  restSpeed: 0.01,
} as const;
