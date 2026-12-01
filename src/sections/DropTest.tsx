import { useEffect, useRef, useState } from 'react'
import { ArrowCounterClockwise, Drop, Stack, Scissors, Plus } from '@phosphor-icons/react'
import { useQuote } from '../quote/QuoteContext'
import { useInView } from '../motion/useInView'
import { useTypewriter } from '../motion/useTypewriter'
import { prefersReduced } from '../motion/env'
import { asset } from '../site'
import './DropTest.css'

const SPECS: [string, string][] = [
  ['Gramaturas', '35 · 40 · 60 g/m²'],
  ['Acabamento', 'Calandrado'],
  ['Formatos', '50×70 · 25×35 · 70×100 cm'],
  ['Pacote 50×70', '400 folhas'],
  ['Sob medida', 'Sob consulta'],
]
const DESC = 'Papel manteiga resistente à água (glassine), calandrado: liso e translúcido, com a superfície mais fechada. A água fica por cima e demora muito mais para entrar na fibra.'

export default function DropTest({ ready, desktop }: { ready: boolean; desktop: boolean }) {
  const stage = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const inView = useInView(stage, ready)
  const [run, setRun] = useState(0) // muda a cada repetição do teste
  const { pick } = useQuote()

  const typeRoot = useRef<HTMLParagraphElement>(null)
  const typed = useRef<HTMLSpanElement>(null)
  const rest = useRef<HTMLSpanElement>(null)
  useTypewriter(typeRoot, typed, rest, DESC, inView, 900, 24)

  useEffect(() => { if (inView) setRun(1) }, [inView])

  // inclina com o mouse e a luz segue o cursor (só desktop)
  useEffect(() => {
    const el = card.current
    const st = stage.current
    if (!el || !st || !desktop || prefersReduced()) return
    let raf = 0
    let rect = st.getBoundingClientRect()
    const onEnter = () => { rect = st.getBoundingClientRect() }
    const onMove = (e: PointerEvent) => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const px = (e.clientX - rect.left) / rect.width
        const py = (e.clientY - rect.top) / rect.height
        el.style.setProperty('--rx', `${(px - 0.5) * 10}deg`)
        el.style.setProperty('--ry', `${(0.5 - py) * 10}deg`)
        el.style.setProperty('--mx', `${px * 100}%`)
        el.style.setProperty('--my', `${py * 100}%`)
      })
    }
    const onLeave = () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg') }
    st.addEventListener('pointerenter', onEnter)
    st.addEventListener('pointermove', onMove)
    st.addEventListener('pointerleave', onLeave)
    return () => {
      st.removeEventListener('pointerenter', onEnter)
      st.removeEventListener('pointermove', onMove)
      st.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [desktop])

  return (
    <section className="seda" id="papel-manteiga">
      <div className="seda__inner">
        <div className="seda__text">
          <span className="label label--green reveal">Papel manteiga resistente à água</span>
          <h2 className="title seda__title reveal" style={{ ['--reveal-delay' as string]: '120ms' }}>
            <span className="dim">Papel manteiga que</span>
            segura a água.
          </h2>
          <p className="reveal" style={{ ['--reveal-delay' as string]: '220ms' }}>
            Nosso papel manteiga passa pela <b>calandra</b>: uma sequência de cilindros que prensa e alisa a folha. A superfície fica mais fechada e a água demora muito mais para entrar.
          </p>
          <p className="seda__more reveal" style={{ ['--reveal-delay' as string]: '300ms' }}>
            Vem nas gramaturas 35, 40 e 60 g, em bobinas ou resmas no formato padrão ou cortadas sob medida.
          </p>
          <p className="seda__more reveal" style={{ ['--reveal-delay' as string]: '380ms' }}>
            Faça o teste ao lado: a mesma gota, dois papéis.
          </p>
          <button type="button" className="add-btn seda__add reveal" style={{ ['--reveal-delay' as string]: '440ms' }} onClick={() => pick('manteiga')}>
            <Plus size={16} weight="bold" /> Adicionar papel manteiga ao orçamento
          </button>
        </div>

        <div className={`dt-stage${inView ? ' on' : ''}`} ref={stage}>
          <div className="dt-card" ref={card}>
            <div className="dt-light" aria-hidden />
            <header className="dt-bar">
              <img src={asset('simbolo.svg')} alt="" className="dt-bar__mark" />
              <span className="dt-bar__title">Teste da gota</span>
              <span className="dt-bar__live"><i />ao vivo</span>
              <button className="dt-bar__replay" onClick={() => setRun((r) => r + 1)} aria-label="Repetir o teste">
                <ArrowCounterClockwise size={15} weight="bold" />
                <span>Repetir</span>
              </button>
            </header>

            <div className="dt-swatches" key={run} data-run={run > 0 ? 'y' : 'n'}>
              <figure className="dt-sw dt-sw--comum">
                <div className="dt-paper">
                  <span className="dt-stain" />
                  <span className="dt-drop" />
                </div>
                <figcaption>
                  <span className="dt-name">Papel manteiga comum</span>
                  <span className="dt-status dt-status--bad">Absorveu na hora</span>
                </figcaption>
              </figure>
              <figure className="dt-sw dt-sw--imp">
                <div className="dt-paper">
                  <span className="dt-ring" />
                  <span className="dt-drop" />
                </div>
                <figcaption>
                  <span className="dt-name">Manteiga resistente à água Impermapel</span>
                  <span className="dt-status dt-status--good">A gota continua em cima</span>
                </figcaption>
              </figure>
            </div>

            <div className="dt-sheet">
              <p className="dt-desc" ref={typeRoot}>
                <span ref={typed} />
                <span className="dt-caret" aria-hidden />
                <span ref={rest} className="dt-rest">{DESC}</span>
              </p>
              <dl className="dt-specs">
                {SPECS.map(([k, v], i) => (
                  <div key={k} style={{ ['--i' as string]: i }}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="seda__features">
        {[
          { icon: <Stack size={22} />, t: 'Calandrado na fábrica', d: 'Os cilindros da calandra deixam a folha mais lisa, fechada e uniforme.' },
          { icon: <Drop size={22} />, t: 'Resistente à água', d: 'A gota fica na superfície e demora muito mais para atravessar o papel.' },
          { icon: <Scissors size={22} />, t: 'Corte sob medida', d: 'Formatos 50×70, 25×35 e 70×100 cm, ou o tamanho que você precisar.' },
        ].map((f, i) => (
          <div className="seda__feature reveal" key={f.t} style={{ ['--reveal-delay' as string]: `${120 + i * 120}ms` }}>
            <span className="seda__icon glass">{f.icon}</span>
            <h3>{f.t}</h3>
            <p>{f.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
