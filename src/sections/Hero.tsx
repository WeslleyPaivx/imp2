import { useEffect, useRef } from 'react'
import { ArrowRight, ArrowDown, Package, Ruler, Truck } from '@phosphor-icons/react'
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
      <div className="hero__media" ref={stageRef} aria-hidden>
        <video
          ref={videoRef}
          className="hero__video"
          src={asset('media/gota-cinza.mp4')}
          poster={asset('media/gota-cinza-poster.webp')}
          muted
          playsInline
          preload="auto"
        />
      </div>
      <div className="checks hero__checks" aria-hidden>{Array.from({ length: 16 }).map((_, i) => <i key={i} />)}</div>

      <nav className="nav">
        <a href="#" className="nav__logo" aria-label="Impermapel, início">
          <img src={asset('logo-nav-branco.svg')} alt="Impermapel" width={621} height={282} />
        </a>
        <div className="nav__pill glass-dark">
          <a href="#catalogo">Catálogo</a>
          <a href="#papel-seda">Papel seda</a>
          <a href="#processo">Processo</a>
        </div>
        <a className="btn btn--light nav__cta" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          Fale conosco
          <span className="btn__dot"><ArrowRight size={16} weight="bold" /></span>
        </a>
      </nav>

      <div className="hero__content">
        <img className="hero__logo reveal" style={{ ['--reveal-delay' as string]: '0ms' }} src={asset('logo-branco.svg')} alt="" width={621} height={305} />
        <h1 className="hero__title reveal" style={{ ['--reveal-delay' as string]: '120ms' }}>
          <span className="sr-only">Impermapel: </span>
          O papel ideal para o seu <em>projeto.</em>
        </h1>
        <p className="hero__lead reveal" style={{ ['--reveal-delay' as string]: '220ms' }}>
          Papéis especiais em bobinas e resmas, em qualquer largura e gramatura. Papel seda resistente à água, glassine, manilha, monolúcido e mais, direto da fábrica em Santana de Parnaíba (SP) para todo o Brasil.
        </p>
        <div className="hero__ctas reveal" style={{ ['--reveal-delay' as string]: '320ms' }}>
          <a className="btn btn--light" href="#catalogo">
            Ver catálogo
            <span className="btn__dot"><ArrowRight size={16} weight="bold" /></span>
          </a>
          <a className="btn btn--glass glass-dark" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Falar no WhatsApp</a>
        </div>
      </div>

      <ul className={`hero__facts${ready ? ' is-in' : ''}`}>
        <li><Package size={22} /><span><b>Bobinas e resmas</b>todos os papéis</span></li>
        <li><Ruler size={22} /><span><b>Qualquer largura e gramatura</b>mediante a conjugação</span></li>
        <li><Truck size={22} /><span><b>Todo o Brasil</b>entrega em média 15 dias</span></li>
      </ul>

      <div className="hero__scroll" aria-hidden>
        <span>Role a página</span>
        <i><ArrowDown size={12} /></i>
      </div>
    </section>
  )
}
