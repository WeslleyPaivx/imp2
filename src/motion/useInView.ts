import { RefObject, useEffect, useState } from 'react'

/** Fica true uma vez quando o elemento entra na tela (e não volta). */
export function useInView(ref: RefObject<Element>, enabled = true, rootMargin = '0px 0px -20% 0px') {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled || inView) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0, rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, enabled, rootMargin, inView])
  return inView
}
