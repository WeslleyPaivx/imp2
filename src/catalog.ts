/** Catálogo da Impermapel: usado nos cards de produto e no orçamento. Só dados confirmados. */
export type Tone = 'seda' | 'manteiga' | 'kraft' | 'panetone'

export type CatalogItem = {
  id: string
  kind: 'papel' | 'servico'
  name: string
  short: string
  tone?: Tone
  desc: string
  /** gramaturas fixas; vazio = sob consulta (campo livre) */
  grams: string[]
}

export const FORMATS = [
  { id: '50x70', label: '50 × 70 cm', note: '400 folhas por pacote' },
  { id: '25x35', label: '25 × 35 cm' },
  { id: '70x100', label: '70 × 100 cm' },
  { id: 'medida', label: 'Sob medida' },
  { id: 'bobina', label: 'Bobina' },
] as const
export type FormatId = (typeof FORMATS)[number]['id']

export const PAPERS: CatalogItem[] = [
  { id: 'seda', kind: 'papel', tone: 'seda', name: 'Papel seda resistente à água', short: 'Papel seda resistente à água', desc: 'Calandrado na nossa fábrica. A água demora muito mais para entrar.', grams: ['18 g', '20 g', '25 g'] },
  { id: 'manteiga', kind: 'papel', tone: 'manteiga', name: 'Manteiga · Manilha · Glass · Manteca', short: 'Papel manteiga / manilha / glass / manteca', desc: 'A linha completa de papéis finos, em três gramaturas.', grams: ['35 g', '40 g', '60 g'] },
  { id: 'kraft', kind: 'papel', tone: 'kraft', name: 'Papel kraft', short: 'Papel kraft', desc: 'Gramatura e formato sob consulta.', grams: [] },
  { id: 'panetone', kind: 'papel', tone: 'panetone', name: 'Papel para panetone', short: 'Papel para panetone', desc: 'Gramatura e formato sob consulta.', grams: [] },
]

export const SERVICES: CatalogItem[] = [
  { id: 'calandragem', kind: 'servico', name: 'Calandragem de papel', short: 'Serviço de calandragem', desc: 'Passamos o papel pelos cilindros da calandra para deixar a folha mais lisa e fechada.', grams: [] },
  { id: 'rebobinamento', kind: 'servico', name: 'Rebobinamento', short: 'Serviço de rebobinamento', desc: 'Bobinas rebobinadas na largura e no peso que a sua produção usa. Mínimo de 1.000 kg.', grams: [] },
]

export const ALL = [...PAPERS, ...SERVICES]
export const byId = (id: string) => ALL.find((p) => p.id === id)
