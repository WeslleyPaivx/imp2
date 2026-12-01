import { asset } from '../site'
import QuoteNavButton from '../quote/QuoteNavButton'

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
          <a href="/papel-glassine">Papel glassine</a>
          <a href="/#processo">Processo</a>
        </nav>
        <QuoteNavButton className="ptop__cta" />
      </div>
    </header>
  )
}
