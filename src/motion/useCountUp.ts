import { RefObject, useEffect } from 'react'
import { prefersReduced } from './env'

const fmt = (n: number, decimals: number) =>
  n.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/** Conta de 0 até `end` escrevendo direto no texto do elemento (sem estado do React). */
export function useCountUp(ref: RefObject<HTMLElement>, end: number, active: boolean, decimals = 0, duration = 1200) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!active) { el.textContent = fmt(0, decimals); return }
    if (prefersReduced()) { el.textContent = fmt(end, decimals); return }
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      el.textContent = fmt(end * eased, decimals)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [ref, end, active, decimals, duration])
}
