import { ReactNode, useEffect, useRef } from 'react'

/** Camada modal: fecha com Esc ou clique fora, trava o scroll da página e devolve o foco ao fechar. */
export default function Overlay({ open, onClose, children, className, label }: { open: boolean; onClose: () => void; children: ReactNode; className: string; label: string }) {
  const panel = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    if (!open) return
    const prev = document.activeElement as HTMLElement | null
    const html = document.documentElement
    const bar = window.innerWidth - html.clientWidth
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis
    lenis?.stop()
    html.classList.add('is-locked')
    if (bar) html.style.paddingRight = `${bar}px`
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>('[data-autofocus], button, input, select, textarea')?.focus(), 60)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current()
      if (e.key === 'Tab' && panel.current) {
        const f = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea')).filter((el) => el.offsetParent !== null)
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      document.removeEventListener('keydown', onKey)
      lenis?.start()
      html.classList.remove('is-locked')
      html.style.paddingRight = ''
      prev?.focus?.()
    }
  }, [open])

  return (
    <div className={`ov ${className}${open ? ' ov--open' : ''}`} aria-hidden={!open} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="ov__panel" ref={panel} role="dialog" aria-modal="true" aria-label={label} data-lenis-prevent>
        {open && children}
      </div>
    </div>
  )
}
