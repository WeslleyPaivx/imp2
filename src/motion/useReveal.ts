import { useEffect } from 'react'
import { prefersReduced } from './env'

/** Um único IntersectionObserver para todos os .reveal da página. */
export function useReveal(enabled: boolean, key: unknown = 0) {
  useEffect(() => {
    if (!enabled) return
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.in)'))
    if (prefersReduced()) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [enabled, key])
}
