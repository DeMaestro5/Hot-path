// Same values as tokens.css, for JS animation (GSAP, Motion). Keep both in sync.
export const ease = { out: [0.22, 1, 0.36, 1] as const }
export const duration = { quick: 0.15, medium: 0.4, slow: 0.9 } as const

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
