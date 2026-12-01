export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const isDesktop = () => typeof window !== 'undefined' && window.innerWidth >= 901
export const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
