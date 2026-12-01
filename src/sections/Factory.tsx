import { useEffect, useRef } from 'react'
import { asset } from '../site'
import { prefersReduced } from '../motion/env'
import './Factory.css'

export default function Factory({ desktop }: { desktop: boolean }) {
  const section = useRef<HTMLElement>(null)
  const media = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  // parallax do vídeo e da marca apagada (só desktop)
  useEffect(() => {
    const s = section.current, m = media.current
    if (!s || !m) return
    if (!desktop || prefersReduced()) { m.style.removeProperty('--p'); return }
    let top = 0, h = 0, vh = 0, raf = 0
    const measure = () => {
      const r = s.getBoundingClientRect()
      top = r.top + window.scrollY; h = r.height; vh = window.innerHeight
    }
    const frame = () => {
      raf = 0
      const center = top + h / 2 - window.scrollY - vh / 2
      const p = Math.max(-0.5, Math.min(0.5, -center / (h + vh)))
      m.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame) }
    const onResize = () => { measure(); onScroll() }
    measure(); frame()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
    }
  }, [desktop])

  // o vídeo só toca quando está na tela
  useEffect(() => {
    const v = video.current
    if (!v) return
    if (prefersReduced()) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <section className="fab" id="fabrica" ref={section}>
      <div className="wrap fab__inner">
        <div className="fab__text">
          <span className="label label--green reveal">Nossa fábrica</span>
          <h2 className="fab__title reveal" style={{ ['--reveal-delay' as string]: '120ms' }}>
            <span className="shine shine--a">Papel é</span>
            <span className="shine shine--b">trabalho de fábrica.</span>
          </h2>
          <p className="fab__lead reveal" style={{ ['--reveal-delay' as string]: '220ms' }}>
            Da bobina ao palete, o papel passa pela nossa calandra, pela rebobinadeira e pelo corte. Cada pedido sai embalado em kraft e paletizado, pronto para viajar.
          </p>
          <ul className="fab__principles">
            {[
              ['Calandrado aqui', 'A superfície mais fechada nasce na nossa calandra.'],
              ['No seu formato', 'Folha padrão, sob medida ou bobina rebobinada.'],
              ['Pronto para viajar', 'Embalado e paletizado para todo o Brasil.'],
            ].map(([t, d], i) => (
              <li className="reveal" key={t} style={{ ['--reveal-delay' as string]: `${300 + i * 100}ms` }}>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="fab__media" ref={media}>
          <div className="fab__mark" aria-hidden />
          <figure className="fab__video reveal" style={{ ['--reveal-delay' as string]: '200ms' }}>
            <video
              ref={video}
              src={asset('media/calandra.mp4')}
              poster={asset('media/calandra-poster.jpg')}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Calandra da Impermapel em funcionamento"
            />
            <figcaption className="glass"><i />Calandra em funcionamento</figcaption>
          </figure>
        </div>
      </div>

      <div className="wrap fab__photos">
        {[
          ['media/bobina-branca.webp', 'Bobina de papel branco passando pela rebobinadeira', 'Rebobinadeira'],
          ['media/resmas-kraft.webp', 'Resmas embaladas em kraft sobre palete', 'Resmas embaladas'],
          ['media/palete-frente.webp', 'Palete de papel pronto para envio', 'Palete pronto'],
        ].map(([src, alt, cap], i) => (
          <figure className="fab__photo reveal" key={src} style={{ ['--reveal-delay' as string]: `${120 + i * 120}ms` }}>
            <img src={asset(src)} alt={alt} loading="lazy" decoding="async" />
            <figcaption>{cap}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
