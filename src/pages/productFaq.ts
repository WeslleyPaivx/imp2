import { CatalogItem } from '../catalog'
import { FAQ } from '../faq'

/** Perguntas da página de cada papel, montadas só com dados confirmados do catálogo. */
export function productFaq(p: CatalogItem) {
  const n = p.short
  const list: { q: string; a: string }[] = []
  if (p.id === 'glassine') list.push(FAQ[0])
  list.push({
    q: `Quais gramaturas do ${n} estão disponíveis?`,
    a: p.grams.length
      ? `O ${n} sai nas gramaturas ${p.grams.join(', ').replace(/ g/g, '')} g/m². Outras gramaturas podem ser feitas, mediante a conjugação.`
      : `A gramatura do ${n} é sob consulta: fazemos qualquer largura e gramatura, mediante a conjugação. Informe a gramatura no orçamento.`,
  })
  list.push({
    q: `O ${n} vem em bobina ou em resma?`,
    a: 'Nos dois formatos. Bobinas em qualquer largura, mediante a conjugação, e resmas nos formatos 50×70 cm (pacote com 400 folhas), 25×35 cm, 70×100 cm ou sob medida.',
  })
  list.push({ q: 'Qual é o pedido mínimo?', a: 'Para resmas, 100 pacotes, o que dá 1 palete. Para bobinas, 1.000 kg.' })
  list.push({ q: 'Qual é o prazo de entrega?', a: 'O prazo é sob consulta, em média 15 dias depois da confirmação do pedido. Atendemos todo o Brasil.' })
  list.push({
    q: `Para que aplicação o ${n} é indicado?`,
    a: `${p.desc} Consulte a equipe para confirmar a aplicação recomendada e as especificações disponíveis.`,
  })
  return list
}
