import { ArrowsClockwise, Rows, Plus } from '@phosphor-icons/react'
import { PAPERS } from '../catalog'
import { useQuote } from '../quote/QuoteContext'
import './Products.css'

const FORMATS = [
  { w: 70, h: 100, label: '70 × 100 cm' },
  { w: 50, h: 70, label: '50 × 70 cm', note: '400 folhas por pacote' },
  { w: 25, h: 35, label: '25 × 35 cm' },
]

export default function Products() {
  const { pick } = useQuote()
  return (
    <section className="prod" id="produtos">
      <div className="wrap">
        <div className="prod__head">
          <span className="label label--green reveal">Produtos</span>
          <h2 className="title prod__title reveal" style={{ ['--reveal-delay' as string]: '120ms' }}>
            <span className="dim">Nossos papéis,</span>
            em folha ou bobina.
          </h2>
          <p className="prod__sub reveal" style={{ ['--reveal-delay' as string]: '200ms' }}>
            Papel seda, papel manteiga, papel kraft e papel para panetone no atacado, direto da fábrica em Santana de Parnaíba (SP) para todo o Brasil.
          </p>
        </div>

        <div className="prod__grid">
          {PAPERS.map((p, i) => (
            <article className={`pc tone-${p.tone} reveal`} key={p.id} style={{ ['--reveal-delay' as string]: `${120 + i * 110}ms` }}>
              <div className="pc__stack" aria-hidden><i /><i /><i /><i /></div>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div className="pc__grams">{(p.grams.length ? p.grams : ['sob consulta']).map((g) => <span key={g}>{g}</span>)}</div>
              <button type="button" className="add-btn pc__add" onClick={() => pick(p.id)}>
                <Plus size={16} weight="bold" /> Adicionar ao orçamento
              </button>
            </article>
          ))}
        </div>

        <div className="prod__bottom">
          <div className="formats reveal">
            <div className="formats__head">
              <span className="label">Formatos padrão</span>
              <span className="formats__hint">em escala</span>
            </div>
            <div className="formats__row">
              {FORMATS.map((f) => (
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
      </div>
    </section>
  )
}
