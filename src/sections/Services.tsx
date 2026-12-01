import { ArrowsClockwise, Rows, Plus } from '@phosphor-icons/react'
import { useQuote } from '../quote/QuoteContext'
import './Services.css'

const SHEETS = [
  { w: 70, h: 100, label: '70 × 100 cm' },
  { w: 50, h: 70, label: '50 × 70 cm', note: '400 folhas por pacote' },
  { w: 25, h: 35, label: '25 × 35 cm' },
]

/** Formatos padrão + serviços (calandragem, rebobinamento): bloco dentro da seção "Como fazemos". */
export default function ServicesBlock() {
  const { pick } = useQuote()
  return (
        <div className="prod__bottom">
          <div className="formats reveal">
            <div className="formats__head">
              <span className="label">Formatos padrão</span>
              <span className="formats__hint">em escala</span>
            </div>
            <div className="formats__row">
              {SHEETS.map((f) => (
                <figure key={f.label} className="fmt">
                  <div className="fmt__sheet" style={{ width: `calc(${f.w} * var(--cm))`, height: `calc(${f.h} * var(--cm))` }} />
                  <figcaption><b>{f.label}</b>{f.note && <span>{f.note}</span>}</figcaption>
                </figure>
              ))}
              <figure className="fmt fmt--custom">
                <div className="fmt__sheet" style={{ width: 'calc(42 * var(--cm))', height: 'calc(58 * var(--cm))' }}>?</div>
                <figcaption><b>Sob medida</b><span>sob consulta</span></figcaption>
              </figure>
            </div>
          </div>

          <div className="services reveal" style={{ ['--reveal-delay' as string]: '260ms' }}>
            <span className="label">Também fazemos</span>
            <div className="service">
              <span className="service__icon glass"><Rows size={20} /></span>
              <div>
                <h3>Calandragem de papel</h3>
                <p>Passamos o papel pelos cilindros da calandra para deixar a folha mais lisa e fechada.</p>
                <button type="button" className="qd__link service__add" onClick={() => pick('calandragem')}><Plus size={14} weight="bold" /> Incluir no orçamento</button>
              </div>
            </div>
            <div className="service">
              <span className="service__icon glass"><ArrowsClockwise size={20} /></span>
              <div>
                <h3>Rebobinamento</h3>
                <p>Bobinas rebobinadas na largura e no peso que a sua produção usa. Mínimo de 1.000 kg.</p>
                <button type="button" className="qd__link service__add" onClick={() => pick('rebobinamento')}><Plus size={14} weight="bold" /> Incluir no orçamento</button>
              </div>
            </div>
          </div>
        </div>
  )
}
