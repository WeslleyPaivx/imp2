import { ArrowRight, WhatsappLogo, FilePdf } from '@phosphor-icons/react'
import { WHATSAPP_URL, asset } from '../site'
import { useQuote } from '../quote/QuoteContext'
import './Cta.css'

export default function Cta() {
  const { openDrawer, items } = useQuote()
  return (
    <section className="cta" id="contato">
      <div className="wrap">
        <div className="cta__card">
          <div className="cta__fibers" aria-hidden />
          <div className="checks cta__checks" aria-hidden>{Array.from({ length: 20 }).map((_, i) => <i key={i} />)}</div>
          <img className="cta__logo reveal" src={asset('logo-nav-branco.svg')} alt="Impermapel" width={621} height={288} style={{ ['--reveal-delay' as string]: '0ms' }} />
          <h2 className="cta__title reveal" style={{ ['--reveal-delay' as string]: '100ms' }}>Vamos encontrar o papel ideal para o seu <em>projeto?</em></h2>
          <p className="cta__text reveal" style={{ ['--reveal-delay' as string]: '200ms' }}>
            Fale com a equipe comercial da Impermapel para consultar especificações, larguras, gramaturas e formatos. Monte o orçamento no catálogo e a ficha vai pronta para o nosso WhatsApp.
          </p>
          <div className="cta__buttons reveal" style={{ ['--reveal-delay' as string]: '300ms' }}>
            {items.length > 0 ? (
              <button type="button" className="btn btn--light" onClick={() => openDrawer(true)}>
                Ver meu orçamento ({items.length})
                <span className="btn__dot"><ArrowRight size={16} weight="bold" /></span>
              </button>
            ) : (
              <a className="btn btn--light" href="/#catalogo">
                Montar orçamento
                <span className="btn__dot"><ArrowRight size={16} weight="bold" /></span>
              </a>
            )}
            <a className="btn btn--glass glass-dark" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <WhatsappLogo size={18} /> Falar no WhatsApp
            </a>
            <a className="btn btn--glass glass-dark" href="/catalogo-impermapel-2026.pdf" download="Catalogo-Impermapel-2026.pdf" target="_blank" rel="noopener">
              <FilePdf size={18} /> Baixar catálogo
            </a>
          </div>
          <hr className="reveal" style={{ ['--reveal-delay' as string]: '380ms' }} />
          <p className="cta__fine reveal" style={{ ['--reveal-delay' as string]: '440ms' }}>
            Pedido mínimo: 100 pacotes (1 palete) em resmas ou 1.000 kg em bobinas · Entrega em média 15 dias após a confirmação.
          </p>
        </div>
      </div>
    </section>
  )
}
