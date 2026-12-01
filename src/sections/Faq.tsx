import { Plus } from '@phosphor-icons/react'
import { FAQ } from '../faq'
import './Faq.css'

export default function Faq() {
  return (
    <section className="faq" id="perguntas">
      <div className="wrap faq__inner">
        <div className="faq__head">
          <span className="label label--green reveal">Perguntas frequentes</span>
          <h2 className="title faq__title reveal" style={{ ['--reveal-delay' as string]: '120ms' }}>
            <span className="dim">Antes de pedir</span>
            seu orçamento.
          </h2>
        </div>
        <div className="faq__list">
          {FAQ.map((f, i) => (
            <details className="faq__item reveal" key={f.q} style={{ ['--reveal-delay' as string]: `${100 + i * 60}ms` }} open={i === 0}>
              <summary>
                <h3>{f.q}</h3>
                <span className="faq__icon" aria-hidden><Plus size={16} weight="bold" /></span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
