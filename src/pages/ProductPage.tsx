import { useEffect, useState } from 'react'
import { ArrowRight, Plus, WhatsappLogo, Package, Ruler, Truck, CaretRight, Info } from '@phosphor-icons/react'
import { CatalogItem, PAPERS } from '../catalog'
import { asset, responsive, WHATSAPP_NUMBER } from '../site'
import { QuoteProvider, useQuote } from '../quote/QuoteContext'
import Picker from '../quote/Picker'
import QuoteDrawer from '../quote/QuoteDrawer'
import QuoteFab from '../quote/QuoteFab'
import DropTest from '../sections/DropTest'
import Cta from '../sections/Cta'
import Footer from '../sections/Footer'
import PageTop from './PageTop'
import { productFaq } from './productFaq'
import { useReveal } from '../motion/useReveal'
import { useSmoothScroll } from '../motion/useSmoothScroll'
import { isDesktop } from '../motion/env'
import { trackWhatsappClicks } from '../analytics'
import '../quote/quote.css'
import '../sections/Faq.css'
import '../sections/Catalog.css'
import './product.css'

const waLink = (p: CatalogItem) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Olá! Vim pelo site da Impermapel e quero saber sobre o ${p.short}.`)}`

function Detail({ p }: { p: CatalogItem }) {
  const { pick } = useQuote()
  const specs: [string, string][] = [
    ['Fornecimento', 'Bobinas e resmas'],
    ['Gramaturas', p.grams.length ? `${p.grams.map((g) => g.replace(' g', '')).join(' · ')} g/m² ou outra, mediante a conjugação` : 'Sob consulta: qualquer gramatura, mediante a conjugação'],
    ['Resmas', '50×70 cm (400 folhas por pacote) · 25×35 cm · 70×100 cm · sob medida'],
    ['Bobinas', 'Qualquer largura, mediante a conjugação'],
    ['Pedido mínimo', '100 pacotes (1 palete) em resmas · 1.000 kg em bobinas'],
    ['Entrega', 'Todo o Brasil · em média 15 dias após a confirmação'],
  ]
  return (
    <section className="pd">
      <div className="wrap">
        <nav className="pd__crumbs" aria-label="Você está em">
          <a href="/">Início</a><CaretRight size={12} />
          <a href="/#catalogo">Catálogo</a><CaretRight size={12} />
          <span aria-current="page">{p.name}</span>
        </nav>
        <div className="pd__grid">
          <figure className="pd__photo reveal">
            <img {...responsive(p.photo!, [360, 720])} sizes="(max-width: 900px) 92vw, 600px" alt={p.name} width={720} height={720} fetchPriority="high" />
            {p.badge && <span className="pcard__badge">{p.badge}</span>}
          </figure>
          <div className="pd__info">
            <span className="pd__line reveal">Linha de papéis {p.line}</span>
            <h1 className="pd__title reveal" style={{ ['--reveal-delay' as string]: '100ms' }}>{p.name}</h1>
            <p className="pd__desc reveal" style={{ ['--reveal-delay' as string]: '180ms' }}>{p.desc}</p>
            <ul className="pd__chips reveal" style={{ ['--reveal-delay' as string]: '240ms' }}>
              <li><Package size={18} /> Bobinas e resmas</li>
              <li><Ruler size={18} /> Qualquer largura e gramatura</li>
              <li><Truck size={18} /> Todo o Brasil</li>
            </ul>
            <div className="pd__ctas reveal" style={{ ['--reveal-delay' as string]: '300ms' }}>
              <button type="button" className="btn btn--dark" onClick={() => pick(p.id)}>
                Adicionar ao orçamento
                <span className="btn__dot"><Plus size={16} weight="bold" /></span>
              </button>
              <a className="btn btn--glass glass" href={waLink(p)} target="_blank" rel="noreferrer"><WhatsappLogo size={18} /> Tirar dúvida</a>
            </div>
            <dl className="pd__specs reveal" style={{ ['--reveal-delay' as string]: '360ms' }}>
              {specs.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <p className="pd__note reveal"><Info size={16} /> Consulte a equipe para confirmar a aplicação recomendada e as especificações disponíveis.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductFaq({ p }: { p: CatalogItem }) {
  const faq = productFaq(p)
  return (
    <section className="faq pd__faq">
      <div className="wrap faq__inner">
        <div className="faq__head">
          <span className="label label--green reveal">Perguntas frequentes</span>
          <h2 className="title faq__title reveal">
            <span className="dim">Sobre o</span>
            {p.short}.
          </h2>
        </div>
        <div className="faq__list">
          {faq.map((f, i) => (
            <details className="faq__item reveal" key={f.q} open={i === 0}>
              <summary><h3>{f.q}</h3><span className="faq__icon" aria-hidden><Plus size={16} weight="bold" /></span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Others({ p }: { p: CatalogItem }) {
  const others = PAPERS.filter((x) => x.id !== p.id)
  return (
    <section className="pd__others">
      <div className="wrap">
        <div className="pd__othersHead">
          <h2 className="title reveal"><span className="dim">Conheça também</span>os outros papéis.</h2>
          <a className="qd__link reveal" href="/#catalogo">Ver o catálogo completo <ArrowRight size={14} /></a>
        </div>
        <div className="pd__othersGrid">
          {others.map((o, i) => (
            <a key={o.id} href={`/${o.slug}`} className="pd__mini reveal" style={{ ['--reveal-delay' as string]: `${60 + i * 60}ms` }}>
              <img {...responsive(o.photo!, [240, 360])} sizes="(max-width: 600px) 45vw, 200px" alt={o.name} width={240} height={240} loading="lazy" decoding="async" />
              <span className="pd__miniLine">Linha {o.line}</span>
              <b>{o.name}</b>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ProductPage({ p }: { p: CatalogItem }) {
  const [ready, setReady] = useState(false)
  const [desktop, setDesktop] = useState(false)
  useEffect(() => {
    setDesktop(isDesktop())
    const r = requestAnimationFrame(() => setReady(true))
    const onResize = () => setDesktop(isDesktop())
    window.addEventListener('resize', onResize, { passive: true })
    return () => { cancelAnimationFrame(r); window.removeEventListener('resize', onResize) }
  }, [])
  useEffect(() => trackWhatsappClicks(), [])
  useReveal(ready, desktop)
  useSmoothScroll(ready)

  return (
    <QuoteProvider>
      <div className="grain" aria-hidden />
      <PageTop />
      <main>
        <Detail p={p} />
        {p.id === 'seda' && <DropTest ready={ready} desktop={desktop} />}
        <ProductFaq p={p} />
        <Others p={p} />
        <Cta />
      </main>
      <Footer base="/" />
      <QuoteFab />
      <Picker />
      <QuoteDrawer />
    </QuoteProvider>
  )
}

export const productPhoto = (p: CatalogItem) => asset(`${p.photo}-720.webp`)
