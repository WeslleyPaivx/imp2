import { ReactNode, useEffect, useRef } from 'react'
import { asset } from '../site'
import './Marquee.css'

type Card =
  | { kind: 'photo'; src: string; alt: string; caption: string }
  | { kind: 'spec'; label: string; value: ReactNode; lines: string[] }
  | { kind: 'swatch'; tone: 'seda' | 'manteiga' | 'kraft' | 'panetone'; name: string; grams: string }

const TOP: Card[] = [
  { kind: 'photo', src: 'media/palete-frente.webp', alt: 'Palete de resmas de papel embaladas em kraft', caption: 'Resmas paletizadas' },
  { kind: 'spec', label: 'Papel seda', value: <>18 · 20 · 25<small> g/m²</small></>, lines: ['calandrado', 'resistente à água'] },
  { kind: 'swatch', tone: 'manteiga', name: 'Manteiga · Manilha · Glass · Manteca', grams: '35 · 40 · 60 g' },
  { kind: 'photo', src: 'media/bobina-branca.webp', alt: 'Bobina de papel branco na rebobinadeira', caption: 'Rebobinamento' },
  { kind: 'spec', label: 'Formato padrão', value: <>50 × 70<small> cm</small></>, lines: ['400 folhas por pacote', '25 × 35 · 70 × 100 cm'] },
  { kind: 'swatch', tone: 'kraft', name: 'Papel kraft', grams: 'sob consulta' },
]
const BOTTOM: Card[] = [
  { kind: 'photo', src: 'media/resmas-kraft.webp', alt: 'Pacotes de papel embalados em kraft sobre palete', caption: 'Embalado em kraft' },
  { kind: 'spec', label: 'Pedido mínimo · resmas', value: <>100<small> pacotes</small></>, lines: ['= 1 palete'] },
  { kind: 'swatch', tone: 'seda', name: 'Papel seda resistente à água', grams: '18 · 20 · 25 g' },
  { kind: 'photo', src: 'media/palete-lateral.webp', alt: 'Palete de papel visto de lado no galpão', caption: 'Pronto para envio' },
  { kind: 'spec', label: 'Pedido mínimo · bobinas', value: <>1.000<small> kg</small></>, lines: ['rebobinamento sob medida'] },
  { kind: 'swatch', tone: 'panetone', name: 'Papel para panetone', grams: 'sob consulta' },
]

function CardView({ c }: { c: Card }) {
  if (c.kind === 'photo')
    return (
      <article className="mq-card mq-card--photo">
        <img src={asset(c.src)} alt={c.alt} loading="lazy" decoding="async" />
        <span className="mq-chip glass">{c.caption}</span>
      </article>
    )
  if (c.kind === 'spec')
    return (
      <article className="mq-card mq-card--spec">
        <span className="label">{c.label}</span>
        <strong className="mq-value">{c.value}</strong>
        <div className="mq-lines">{c.lines.map((l) => <span key={l}>{l}</span>)}</div>
      </article>
    )
  return (
    <article className={`mq-card mq-card--swatch tone-${c.tone}`}>
      <div className="mq-swatch" aria-hidden><i /><i /><i /></div>
      <div className="mq-swatch__meta">
        <span className="mq-swatch__name">{c.name}</span>
        <span className="mq-swatch__grams">{c.grams}</span>
      </div>
    </article>
  )
}

function Lane({ cards, dir, laneRef }: { cards: Card[]; dir: 1 | -1; laneRef: (el: HTMLDivElement | null) => void }) {
  return (
    <div className="mq-lane" data-dir={dir}>
      <div className="mq-track" ref={laneRef}>
        {[0, 1, 2].map((k) => (
          <div className="mq-set" key={k} aria-hidden={k > 0}>
            {cards.map((c, i) => <CardView c={c} key={i} />)}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  const section = useRef<HTMLElement>(null)
  const tracks = useRef<(HTMLDivElement | null)[]>([])
  const m = useRef({ top: 0, setW: [0, 0], vh: 0 })

  useEffect(() => {
    const measure = () => {
      const s = section.current
      if (!s) return
      m.current.top = s.getBoundingClientRect().top + window.scrollY
      m.current.vh = window.innerHeight
      m.current.setW = tracks.current.map((t) => (t?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0)
    }
    let raf = 0
    const frame = () => {
      raf = 0
      const { top, setW, vh } = m.current
      const off = Math.max(0, (window.scrollY - top + vh) * 0.3)
      tracks.current.forEach((t, i) => {
        if (!t || !setW[i]) return
        const x = off % setW[i]
        // faixa de cima anda para a direita, a de baixo para a esquerda
        t.style.transform = i === 0 ? `translate3d(${x - setW[i]}px,0,0)` : `translate3d(${-x}px,0,0)`
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame) }
    const onResize = () => { measure(); onScroll() }
    measure()
    frame()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    const t = window.setTimeout(onResize, 600) // depois das fontes e imagens
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.clearTimeout(t)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="marquee" ref={section} aria-label="Papéis e formatos">
      <Lane cards={TOP} dir={1} laneRef={(el) => { tracks.current[0] = el }} />
      <Lane cards={BOTTOM} dir={-1} laneRef={(el) => { tracks.current[1] = el }} />
    </section>
  )
}
