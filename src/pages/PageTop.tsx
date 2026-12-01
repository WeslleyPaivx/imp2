import { ArrowRight } from '@phosphor-icons/react'
import { asset, WHATSAPP_URL } from '../site'

/** Barra verde do topo nas páginas internas (papéis). */
export default function PageTop() {
  return (
    <header className="ptop">
      <div className="wrap ptop__bar">
        <a href="/" className="ptop__logo" aria-label="Impermapel, início">
          <img src={asset('logo-nav-branco.svg')} alt="Impermapel" width={621} height={282} />
        </a>
        <nav className="ptop__nav glass-dark" aria-label="Menu">
          <a href="/#catalogo">Catálogo</a>
          <a href="/papel-manteiga">Papel manteiga</a>
          <a href="/#processo">Processo</a>
        </nav>
        <a className="btn btn--light ptop__cta" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          Fale conosco
          <span className="btn__dot"><ArrowRight size={16} weight="bold" /></span>
        </a>
      </div>
    </header>
  )
}
