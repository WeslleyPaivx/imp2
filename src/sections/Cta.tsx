import { ArrowRight, EnvelopeSimple } from '@phosphor-icons/react'
import { WHATSAPP_URL, EMAIL_URL, asset } from '../site'
import './Cta.css'

export default function Cta() {
  return (
    <section className="cta" id="contato">
      <div className="wrap">
        <div className="cta__card">
          <div className="cta__fibers" aria-hidden />
          <img className="cta__logo reveal" src={asset('logo-nav-claro.svg')} alt="Impermapel" width={621} height={288} style={{ ['--reveal-delay' as string]: '0ms' }} />
          <h2 className="cta__title reveal" style={{ ['--reveal-delay' as string]: '100ms' }}>Peça seu orçamento.</h2>
          <p className="cta__text reveal" style={{ ['--reveal-delay' as string]: '200ms' }}>
            Diga o papel, a gramatura, o formato e a quantidade. A gente responde pelo WhatsApp.
          </p>
          <div className="cta__buttons reveal" style={{ ['--reveal-delay' as string]: '300ms' }}>
            <a className="btn btn--light" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              Chamar no WhatsApp
              <span className="btn__dot"><ArrowRight size={16} weight="bold" /></span>
            </a>
            <a className="btn btn--glass glass-dark" href={EMAIL_URL}>
              <EnvelopeSimple size={18} /> Enviar e-mail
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
