import { Client, QuoteItem } from './QuoteContext'
import { WHATSAPP_NUMBER } from '../site'

const fmtQty = (i: QuoteItem) => `${i.qty.toLocaleString('pt-BR')} ${i.unit === 'paletes' && i.qty === 1 ? 'palete' : i.unit === 'pacotes' && i.qty === 1 ? 'pacote' : i.unit}`

/** Texto da ficha de orçamento que vai pronto para o WhatsApp. */
export function buildMessage(items: QuoteItem[], c: Client) {
  const L: string[] = []
  L.push('*Pedido de orçamento · site Impermapel*', '')
  L.push('*Cliente*')
  L.push(`Nome: ${c.nome.trim()}`)
  if (c.empresa.trim()) L.push(`Empresa: ${c.empresa.trim()}`)
  L.push(`Telefone: ${c.telefone.trim()}`)
  if (c.cidade.trim()) L.push(`Cidade/UF: ${c.cidade.trim()}`)
  L.push('', `*Itens (${items.length})*`)
  items.forEach((i, n) => {
    L.push(`${n + 1}. ${i.name}`)
    if (i.gram) L.push(`   • Gramatura: ${i.gram}`)
    if (i.format) L.push(`   • Formato: ${i.format}${i.size ? ` (${i.size})` : ''}`)
    else if (i.size) L.push(`   • Detalhes: ${i.size}`)
    L.push(`   • Quantidade: ${fmtQty(i)}`)
    if (i.note.trim()) L.push(`   • Obs.: ${i.note.trim()}`)
  })
  if (c.obs.trim()) L.push('', `*Observações:* ${c.obs.trim()}`)
  return L.join('\n')
}

export const whatsappLink = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
