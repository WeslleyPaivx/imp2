import { ArrowLeft } from '@phosphor-icons/react'
import Footer from '../sections/Footer'
import { asset } from '../site'
import { LegalDoc } from './content'
import './legal.css'

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <header className="lg__top">
        <div className="wrap lg__bar">
          <a href="/" aria-label="Impermapel, voltar ao início">
            <img src={asset('logo-nav-branco.svg')} alt="Impermapel" width={621} height={282} />
          </a>
          <a className="btn btn--light lg__back" href="/">
            <ArrowLeft size={16} weight="bold" /> Voltar ao site
          </a>
        </div>
        <div className="wrap lg__hero">
          <span className="label">Impermapel · Documentos</span>
          <h1>{doc.title}</h1>
          <p>Última atualização: {doc.updated}</p>
        </div>
      </header>
      <main className="wrap lg__main">
        <article className="lg__doc">{doc.body}</article>
        <nav className="lg__other" aria-label="Outros documentos">
          {doc.slug === 'privacidade' ? <a href="/termos">Ler os termos de uso →</a> : <a href="/privacidade">Ler a política de privacidade →</a>}
        </nav>
      </main>
      <Footer base="/" />
    </>
  )
}
