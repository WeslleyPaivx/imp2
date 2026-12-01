import { useEffect, useRef, useState } from 'react'
import { ArrowCounterClockwise, Plus } from '@phosphor-icons/react'
import { useQuote } from '../quote/QuoteContext'
import { useInView } from '../motion/useInView'
import { asset } from '../site'
import './DropTest.css'

const SPECS: [string, string][] = [
  ['Gramaturas', '35 · 40 · 60 g/m²'],
  ['Acabamento', 'Calandrado'],
  ['Formatos', '50×70 · 25×35 · 70×100 cm'],
  ['Pacote 50×70', '400 folhas'],
  ['Sob medida', 'Sob consulta'],
]
const DESC = 'Papel glassine resistente à água, calandrado: liso e translúcido, com a superfície mais fechada. A água fica por cima e demora muito mais para entrar na fibra.'

export default function DropTest({ ready }: { ready: boolean }) {
  const stage = useRef<HTMLDivElement>(null)
  const inView = useInView(stage, ready)
  const [run, setRun] = useState(0) // muda a cada repetição do teste
  const { pick } = useQuote()


  useEffect(() => { if (inView) setRun(1) }, [inView])

  return (
    <section className="seda" id="papel-glassine">
      <div className="seda__inner">
        <div className="seda__text">
          <span className="label label--green reveal">Papel glassine resistente à água</span>
          <h2 className="title seda__title reveal" style={{ ['--reveal-delay' as string]: '120ms' }}>
            <span className="dim">Papel glassine que</span>
            segura a água.
          </h2>
          <p className="reveal" style={{ ['--reveal-delay' as string]: '220ms' }}>
            Nosso papel glassine passa pela <b>calandra</b>: uma sequência de cilindros que prensa e alisa a folha. A superfície fica mais fechada e a água demora muito mais para entrar.
          </p>
          <p className="seda__more reveal" style={{ ['--reveal-delay' as string]: '300ms' }}>
            Vem nas gramaturas 35, 40 e 60 g, em bobinas ou resmas no formato padrão ou cortadas sob medida.
          </p>
          <p className="seda__more reveal" style={{ ['--reveal-delay' as string]: '380ms' }}>
            Faça o teste ao lado: a mesma gota, dois papéis.
          </p>
          <button type="button" className="add-btn seda__add reveal" style={{ ['--reveal-delay' as string]: '440ms' }} onClick={() => pick('glassine')}>
            <Plus size={16} weight="bold" /> Adicionar papel glassine ao orçamento
          </button>
        </div>

        <div className={`dt-stage${inView ? ' on' : ''}`} ref={stage}>
          <div className="dt-card">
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
                  <span className="dt-name">Papel glassine comum</span>
                  <span className="dt-status dt-status--bad">Absorveu na hora</span>
                </figcaption>
              </figure>
              <figure className="dt-sw dt-sw--imp">
                <div className="dt-paper">
                  <span className="dt-ring" />
                  <span className="dt-drop" />
                </div>
                <figcaption>
                  <span className="dt-name">Glassine resistente à água Impermapel</span>
                  <span className="dt-status dt-status--good">A gota continua em cima</span>
                </figcaption>
              </figure>
            </div>

            <div className="dt-sheet">
              <p className="dt-desc">{DESC}</p>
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

    </section>
  )
}
