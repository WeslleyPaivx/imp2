import { useEffect, useState } from 'react'
import { ClipboardText, Check } from '@phosphor-icons/react'
import { useQuote } from './QuoteContext'

/** Botão fixo do orçamento, com aviso rápido quando um item entra. */
export default function QuoteFab() {
  const { items, openDrawer, lastAdded, drawerOpen, picking } = useQuote()
  const [toast, setToast] = useState('')
  const [bump, setBump] = useState(false)

  useEffect(() => {
    if (!lastAdded) return
    const last = items[items.length - 1]
    setToast(last ? `${last.name} adicionado` : 'Adicionado ao orçamento')
    setBump(true)
    const t1 = window.setTimeout(() => setBump(false), 500)
    const t2 = window.setTimeout(() => setToast(''), 2600)
    return () => { window.clearTimeout(t1); window.clearTimeout(t2) }
  }, [lastAdded]) // eslint-disable-line react-hooks/exhaustive-deps

  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const count = items.length
  const hidden = (count === 0 && !scrolled) || drawerOpen || !!picking
  return (
    <div className={`qfab${hidden ? ' qfab--hidden' : ''}`}>
      <div className={`qfab__toast${toast ? ' on' : ''}`} role="status" aria-live="polite">
        <Check size={14} weight="bold" /> {toast}
      </div>
      <button type="button" className={`qfab__btn${bump ? ' bump' : ''}`} onClick={() => openDrawer(true)} aria-label={`Ver orçamento com ${count} ${count === 1 ? 'item' : 'itens'}`}>
        <ClipboardText size={20} weight="bold" />
        <span>{count ? 'Ver orçamento' : 'Orçamento'}</span>
        <b>{count}</b>
      </button>
    </div>
  )
}
