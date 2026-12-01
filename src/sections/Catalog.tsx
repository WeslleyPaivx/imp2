import { ArrowsClockwise, Rows, Plus, Package, Ruler, ArrowRight, FilePdf } from '@phosphor-icons/react'
import { PAPERS } from '../catalog'
import { useQuote } from '../quote/QuoteContext'
import { responsive } from '../site'
import './Catalog.css'

const SHEETS = [
  { w: 70, h: 100, label: '70 × 100 cm' },
  { w: 50, h: 70, label: '50 × 70 cm', note: '400 folhas por pacote' },
  { w: 25, h: 35, label: '25 × 35 cm' },
]

export default function Catalog() {
  const { pick } = useQuote()
  return (
    <section className="cat" id="catalogo">
      <div className="wrap">
        <div className="cat__head">
          <div>
            <span className="label label--green reveal">Catálogo de papéis 2026</span>
            <h2 className="title cat__title reveal" style={{ ['--reveal-delay' as string]: '120ms' }}>
              <span className="dim">Papéis especiais.</span>
              Escolha e monte seu orçamento.
            </h2>
          </div>
          <div className="cat__badges reveal" style={{ ['--reveal-delay' as string]: '220ms' }}>
            <a className="cat__pdf" href="/catalogo-impermapel-2026.pdf" download="Catalogo-Impermapel-2026.pdf" target="_blank" rel="noopener">
              <FilePdf size={20} weight="fill" /><span><b>Baixar catálogo em PDF</b><small>11 páginas · 1,7 MB</small></span>
            </a>
            <span><Package size={20} /><span>Todos em <b>bobinas e resmas</b></span></span>
            <span><Ruler size={20} /><span><b>Qualquer largura e gramatura</b>, mediante a conjugação</span></span>
          </div>
        </div>

        <div className="cat__grid">
          {PAPERS.map((p, i) => (
            <article className="pcard reveal" key={p.id} style={{ ['--reveal-delay' as string]: `${80 + (i % 4) * 90}ms` }}>
              <a className="pcard__photo" href={`/${p.slug}`} aria-label={`Ver detalhes do ${p.short}`}>
                <img {...responsive(p.photo!, [240, 360, 720])} sizes="(max-width: 600px) 45vw, (max-width: 1180px) 44vw, 330px" alt={p.name} width={360} height={360} loading="lazy" decoding="async" />
                {p.badge && <span className="pcard__badge">{p.badge}</span>}
              </a>
              <div className="pcard__body">
                <span className="pcard__line">Linha {p.line}</span>
                <h3><a href={`/${p.slug}`}>{p.name}</a></h3>
                <p>{p.desc}</p>
                <a className="pcard__more" href={`/${p.slug}`}>Ver detalhes <ArrowRight size={13} /></a>
                <div className="pcard__grams">
                  {(p.grams.length ? p.grams.map((g) => `${g}/m²`) : ['Gramatura sob consulta']).map((g) => <span key={g}>{g}</span>)}
                </div>
                <button type="button" className="add-btn pcard__add" onClick={() => pick(p.id)}>
                  <Plus size={16} weight="bold" /> <span className="lg">Adicionar ao orçamento</span><span className="sm">Adicionar</span>
                </button>
              </div>
            </article>
          ))}
          <article className="pcard pcard--other reveal" style={{ ['--reveal-delay' as string]: '350ms' }}>
            <div className="checks pcard__checks" aria-hidden>{Array.from({ length: 8 }).map((_, i) => <i key={i} />)}</div>
            <div className="pcard__body">
              <span className="pcard__line">Sob medida</span>
              <h3>Não achou o papel que procura?</h3>
              <p>Conte qual papel, largura e gramatura você precisa. A equipe confirma a aplicação recomendada e as especificações disponíveis.</p>
              <button type="button" className="btn btn--light pcard__add" onClick={() => pick('outro')}>
                Pedir outro papel
                <span className="btn__dot"><ArrowRight size={16} weight="bold" /></span>
              </button>
            </div>
          </article>
        </div>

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
      </div>
    </section>
  )
}
