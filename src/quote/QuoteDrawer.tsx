import { FormEvent, useEffect, useRef, useState } from 'react'
import { X, Trash, Plus, Minus, WhatsappLogo, Package, CheckCircle, ArrowRight } from '@phosphor-icons/react'
import { useQuote } from './QuoteContext'
import { buildMessage, whatsappLink } from './message'
import Overlay from './Overlay'
import { track } from '../analytics'

const maskPhone = (v: string) => {
  const d = v.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export default function QuoteDrawer() {
  const { drawerOpen, openDrawer, items, client, setClient, update, remove, clear } = useQuote()
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => { if (!drawerOpen) { setSent(false); setTried(false) } }, [drawerOpen])

  const phoneOk = client.telefone.replace(/\D/g, '').length >= 10
  const nameOk = client.nome.trim().length >= 2
  const valid = items.length > 0 && phoneOk && nameOk

  const send = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (!valid) { if (!nameOk) nameRef.current?.focus(); return }
    const url = whatsappLink(buildMessage(items, client))
    track('generate_lead', { method: 'orcamento_whatsapp', items: items.length, products: items.map((i) => i.productId).join(',') })
    const w = window.open(url, '_blank', 'noopener')
    if (!w) window.location.href = url
    setSent(true)
  }

  const close = () => openDrawer(false)

  return (
    <Overlay open={drawerOpen} onClose={close} className="ov--drawer" label="Seu orçamento">
      <div className="qd">
        <header className="qd__head">
          <div>
            <span className="label label--green">Orçamento</span>
            <h2>{sent ? 'Pedido pronto no WhatsApp' : 'Seu pedido'}</h2>
          </div>
          <button type="button" className="pk__close" onClick={close} aria-label="Fechar"><X size={18} weight="bold" /></button>
        </header>

        {sent ? (
          <div className="qd__sent">
            <CheckCircle size={54} weight="fill" />
            <p>Abrimos o WhatsApp da Impermapel com a sua ficha completa. <b>Toque em enviar lá</b> para o pedido chegar.</p>
            <p className="qd__muted">Se o WhatsApp não abriu, chame no (11) 91572-2244.</p>
            <div className="qd__sentActions">
              <button type="button" className="btn btn--glass glass" onClick={() => setSent(false)}>Voltar ao pedido</button>
              <button type="button" className="qd__link" onClick={() => { clear(); close() }}>Limpar orçamento</button>
            </div>
          </div>
        ) : (
          <form className="qd__form" onSubmit={send} noValidate>
            <div className="qd__scroll">
              {items.length === 0 ? (
                <div className="qd__empty">
                  <Package size={40} />
                  <p>Seu orçamento está vazio.</p>
                  <a href="#produtos" className="qd__link" onClick={close}>Escolher papéis <ArrowRight size={14} /></a>
                </div>
              ) : (
                <ul className="qd__items">
                  {items.map((i) => (
                    <li key={i.key} className="qd__item">
                      <div className="qd__info">
                        <b>{i.name}</b>
                        <span>{[i.gram, i.format, i.size].filter(Boolean).join(' · ')}</span>
                        {i.note && <em>{i.note}</em>}
                      </div>
                      <div className="qd__row">
                        <div className="stepper stepper--sm">
                          <button type="button" aria-label="Diminuir" onClick={() => update(i.key, { qty: Math.max(1, i.qty - (i.unit === 'kg' ? 100 : i.unit === 'paletes' ? 1 : 10)) })}><Minus size={14} weight="bold" /></button>
                          <input type="number" inputMode="numeric" min={1} value={i.qty} aria-label={`Quantidade de ${i.name}`} onChange={(e) => update(i.key, { qty: Math.max(1, Number(e.target.value) || 1) })} />
                          <button type="button" aria-label="Aumentar" onClick={() => update(i.key, { qty: i.qty + (i.unit === 'kg' ? 100 : i.unit === 'paletes' ? 1 : 10) })}><Plus size={14} weight="bold" /></button>
                        </div>
                        <span className="qd__unit">{i.unit}</span>
                        <button type="button" className="qd__remove" onClick={() => remove(i.key)} aria-label={`Remover ${i.name}`}><Trash size={17} /></button>
                      </div>
                    </li>
                  ))}
                  <li><a href="#produtos" className="qd__link qd__more" onClick={close}><Plus size={14} weight="bold" /> Adicionar outro papel</a></li>
                </ul>
              )}

              <fieldset className="qd__client">
                <legend>Seus dados</legend>
                <div className="qd__grid">
                <label className="qd__f">
                  <span>Nome <i>*</i></span>
                  <input ref={nameRef} type="text" autoComplete="name" value={client.nome} onChange={(e) => setClient({ nome: e.target.value })} aria-invalid={tried && !nameOk} />
                  {tried && !nameOk && <small className="qd__err">Informe seu nome.</small>}
                </label>
                <label className="qd__f">
                  <span>Telefone / WhatsApp <i>*</i></span>
                  <input type="tel" inputMode="tel" autoComplete="tel" placeholder="(11) 91234-5678" value={client.telefone} onChange={(e) => setClient({ telefone: maskPhone(e.target.value) })} aria-invalid={tried && !phoneOk} />
                  {tried && !phoneOk && <small className="qd__err">Informe um telefone com DDD.</small>}
                </label>
                <label className="qd__f">
                  <span>Empresa</span>
                  <input type="text" autoComplete="organization" value={client.empresa} onChange={(e) => setClient({ empresa: e.target.value })} />
                </label>
                <label className="qd__f">
                  <span>Cidade / UF</span>
                  <input type="text" autoComplete="address-level2" placeholder="Ex.: Santana de Parnaíba / SP" value={client.cidade} onChange={(e) => setClient({ cidade: e.target.value })} />
                </label>
                <label className="qd__f qd__f--full">
                  <span>Observações</span>
                  <textarea rows={2} placeholder="Prazo, endereço de entrega, dúvidas…" value={client.obs} onChange={(e) => setClient({ obs: e.target.value })} />
                </label>
                </div>
              </fieldset>

              <p className="qd__note">Pedido mínimo: 100 pacotes (1 palete) em resmas ou 1.000 kg em bobinas. Entrega em média 15 dias após a confirmação.</p>
            </div>

            <footer className="qd__foot">
              {tried && items.length === 0 && <small className="qd__err">Adicione pelo menos um papel.</small>}
              <button type="submit" className="btn btn--dark qd__send">
                <WhatsappLogo size={20} weight="fill" />
                Enviar pedido pelo WhatsApp
              </button>
            </footer>
          </form>
        )}
      </div>
    </Overlay>
  )
}
