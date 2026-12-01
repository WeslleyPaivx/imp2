import { useEffect } from 'react'
import Lenis from 'lenis'
import { finePointer, prefersReduced } from './env'

export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled || !finePointer() || prefersReduced()) return
    const lenis = new Lenis({ autoRaf: true, smoothWheel: true, syncTouch: false, anchors: true })
    return () => lenis.destroy()
  }, [enabled])
}
