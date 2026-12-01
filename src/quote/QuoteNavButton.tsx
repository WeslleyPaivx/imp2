import { ClipboardText } from '@phosphor-icons/react'
import { useQuote } from './QuoteContext'

/** Botão "Orçamento" do menu, com a quantidade de itens; abre a gaveta do orçamento. */
export default function QuoteNavButton({ className = '' }: { className?: string }) {
  const { items, openDrawer } = useQuote()
  return (
    <button type="button" className={`btn btn--light qnav ${className}`} onClick={() => openDrawer(true)} aria-label={`Orçamento, ${items.length} ${items.length === 1 ? 'item' : 'itens'}`}>
      <ClipboardText size={18} weight="bold" />
      Orçamento
      <b className="qnav__count">{items.length}</b>
    </button>
  )
}
