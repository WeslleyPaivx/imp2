import { useEffect } from 'react'
import Lenis from 'lenis'
import { finePointer, prefersReduced } from './env'

export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled || !finePointer() || prefersReduced()) return
    const lenis = new Lenis({ autoRaf: true, smoothWheel: true, syncTouch: false, anchors: true })
    ;(window as unknown as { __lenis?: Lenis }).__lenis = lenis
    return () => { lenis.destroy(); delete (window as unknown as { __lenis?: Lenis }).__lenis }
  }, [enabled])
}
