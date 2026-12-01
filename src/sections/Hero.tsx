import { useEffect, useRef } from 'react'
import { ArrowRight, ArrowDown } from '@phosphor-icons/react'
import { WHATSAPP_URL, asset } from '../site'
import { prefersReduced } from '../motion/env'
import './Hero.css'

type Props = { onReady: () => void; ready: boolean }

/** Pausa no último quadro (a coroa d'água) antes de recomeçar o vídeo. */
const HOLD_MS = 1400

export default function Hero({ onReady, ready }: Props) {
  const stageRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const readyFired = useRef(false)

  // a tela de carregamento sai quando o vídeo tem o primeiro quadro
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const fire = () => { if (!readyFired.current) { readyFired.current = true; onReady() } }
    if (v.readyState >= 2) fire()
    v.addEventListener('loadeddata', fire)
    v.addEventListener('error', fire)
    return () => { v.removeEventListener('loadeddata', fire); v.removeEventListener('error', fire) }
  }, [onReady])

  // a gota só cai depois que a tela de carregamento sai; depois repete com um fade
  useEffect(() => {
    const v = videoRef.current
    if (!v || !ready || prefersReduced()) return
    let t1 = 0, t2 = 0
    const start = () => { v.play().catch(() => {}) }
    const onEnded = () => {
      t1 = window.setTimeout(() => {
        v.classList.add('is-fading')
        t2 = window.setTimeout(() => {
          v.currentTime = 0
          v.classList.remove('is-fading')
          start()
        }, 600)
      }, HOLD_MS)
    }
    v.addEventListener('ended', onEnded)
    const t0 = window.setTimeout(start, 350)
    // pausa quando o hero sai da tela
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause()
      else if (!v.ended && v.currentTime > 0) start()
    })
    io.observe(v)
    return () => {
      v.removeEventListener('ended', onEnded)
      window.clearTimeout(t0); window.clearTimeout(t1); window.clearTimeout(t2)
      io.disconnect()
    }
  }, [ready])

  // parallax leve do vídeo enquanto o hero sai (só desktop)
  useEffect(() => {
    const el = stageRef.current
    if (!el || prefersReduced()) return
    let raf = 0
    const frame = () => {
      raf = 0
      const p = window.innerWidth >= 901 ? Math.min(1, Math.max(0, window.scrollY / window.innerHeight)) : 0
      el.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame) }
    frame()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section className="hero" aria-label="Impermapel">
      <div className="hero__glow" aria-hidden />

      <nav className="nav">
        <a href="#" className="nav__logo" aria-label="Impermapel, início">
          <img src={asset('logo-nav.svg')} alt="Impermapel" width={621} height={288} />
        </a>
        <div className="nav__pill glass">
          <a href="#papel-seda">Papel seda</a>
          <a href="#produtos">Produtos</a>
          <a href="#processo">Processo</a>
        </div>
        <a className="btn btn--dark nav__cta" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          Fale conosco
          <span className="btn__dot"><ArrowRight size={16} weight="bold" /></span>
        </a>
      </nav>

      <div className="hero__content">
        <h1 className="hero__eyebrow reveal" style={{ ['--reveal-delay' as string]: '0ms' }}>
          Fábrica de papel seda resistente à água<span className="hero__loc"><span className="hero__dot"> · </span>Santana de Parnaíba, SP</span>
        </h1>
        <p className="hero__title title reveal" style={{ ['--reveal-delay' as string]: '0ms' }}>
          <span className="dim">A água bate.</span>
          O papel <span className="serif">segura.</span>
        </p>
        <div className="hero__ctas reveal" style={{ ['--reveal-delay' as string]: '150ms' }}>
          <a className="btn btn--dark" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            Pedir orçamento
            <span className="btn__dot"><ArrowRight size={16} weight="bold" /></span>
          </a>
          <a className="btn btn--glass glass" href="#produtos">Ver produtos</a>
        </div>
      </div>

      <div className="hero__stage" ref={stageRef} aria-hidden>
        <video
          ref={videoRef}
          className="hero__video"
          src={asset('media/gota-hero.mp4')}
          poster={asset('media/gota-hero-poster.jpg')}
          muted
          playsInline
          preload="auto"
        />
      </div>

      <div className="hero__scroll" aria-hidden>
        <span>Role a página</span>
        <i><ArrowDown size={12} /></i>
      </div>

      <p className="hero__corner reveal" style={{ ['--reveal-delay' as string]: '300ms' }}>
        Nosso papel seda passa pela <u>calandra</u> e fica mais liso e fechado: a água <b>demora muito mais</b> para entrar.
      </p>
    </section>
  )
}
