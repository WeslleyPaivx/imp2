import { WhatsappLogo, EnvelopeSimple, MapPin } from '@phosphor-icons/react'
import { WHATSAPP_URL, WHATSAPP_LABEL, EMAIL_COMERCIAL, EMAIL_CONTATO, ENDERECO, MAPS_URL, CNPJ, asset } from '../site'
import './Footer.css'

const COLS = [
  { t: 'Produtos', links: [['Papel manteiga resistente à água', '/papel-manteiga'], ['Papel seda', '/papel-seda'], ['Papel manilha', '/papel-manilha'], ['Papel monolúcido', '/papel-monolucido'], ['Papel panetone', '/papel-panetone'], ['Papel strong', '/papel-strong'], ['Papel bucha', '/papel-bucha'], ['Catálogo em PDF', '/catalogo-impermapel-2026.pdf']] },
  { t: 'Serviços', links: [['Calandragem', '#processo'], ['Rebobinamento', '#processo'], ['Corte sob medida', '#catalogo'], ['Entrega no Brasil', '#processo']] },
  { t: 'Contato', links: [[`WhatsApp ${WHATSAPP_LABEL}`, WHATSAPP_URL], ['Perguntas frequentes', '#perguntas'], [EMAIL_COMERCIAL, `mailto:${EMAIL_COMERCIAL}`], [EMAIL_CONTATO, `mailto:${EMAIL_CONTATO}`]] },
]

/** base = '' na página inicial; '/' nas páginas de política e termos (links voltam para a home). */
export default function Footer({ base = '' }: { base?: string }) {
  const fix = (h: string) => (h.startsWith('#') ? `${base}${h}` : h)
  return (
    <footer className="foot">
      <div className="foot__word" aria-hidden />
      <div className="wrap">
        <div className="foot__top">
          <div className="foot__brand">
            <img src={asset('logo-branco.svg')} alt="Impermapel Indústria e Comércio de Papéis" width={621} height={305} />
            <p>Papéis especiais em bobinas e resmas, em qualquer largura e gramatura. Papel manteiga resistente à água, calandragem e rebobinamento, para todo o Brasil.</p>
            <div className="foot__social">
              <a className="glass-dark" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsappLogo size={20} /></a>
              <a className="glass-dark" href={`mailto:${EMAIL_COMERCIAL}`} aria-label="E-mail"><EnvelopeSimple size={20} /></a>
              <a className="glass-dark" href={MAPS_URL} target="_blank" rel="noreferrer" aria-label="Como chegar"><MapPin size={20} /></a>
            </div>
          </div>
          <div className="foot__cols">
            {COLS.map((c) => (
              <div key={c.t}>
                <span className="label">{c.t}</span>
                <ul>
                  {c.links.map(([l, h]) => (
                    <li key={l}><a href={fix(h)} {...(h.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <span className="label">Endereço</span>
              <address><a href={MAPS_URL} target="_blank" rel="noreferrer">{ENDERECO.split(' · ').map((l) => <span key={l}>{l}</span>)}</a></address>
            </div>
          </div>
        </div>
        <div className="foot__bottom">
          <span>© {new Date().getFullYear()} Impermapel Indústria e Comércio de Papéis Ltda</span>
          <span>CNPJ {CNPJ}</span>
          <nav className="foot__legal" aria-label="Documentos">
            <a href="/privacidade">Política de privacidade</a>
            <a href="/termos">Termos de uso</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
