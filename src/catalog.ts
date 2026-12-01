/** Catálogo de papéis Impermapel 2026: usado na seção Catálogo e no orçamento. Só dados confirmados. */
export type CatalogItem = {
  id: string
  /** endereço da página do papel (ex.: papel-manteiga) */
  slug?: string
  kind: 'papel' | 'servico'
  line?: string
  name: string
  short: string
  /** caminho base da foto, sem tamanho: existem -360.webp e -720.webp */
  photo?: string
  desc: string
  /** gramaturas confirmadas; vazio = sob consulta */
  grams: string[]
  badge?: string
}

export const FORMATS = [
  { id: '50x70', label: 'Resma 50 × 70 cm', note: '400 folhas por pacote' },
  { id: '25x35', label: 'Resma 25 × 35 cm' },
  { id: '70x100', label: 'Resma 70 × 100 cm' },
  { id: 'medida', label: 'Resma sob medida' },
  { id: 'bobina', label: 'Bobina' },
] as const
export type FormatId = (typeof FORMATS)[number]['id']

export const PAPERS: CatalogItem[] = [
  { id: 'manteiga', slug: 'papel-manteiga', kind: 'papel', line: '01', name: 'Papel Manteiga Resistente à Água', short: 'Papel manteiga resistente à água (glassine)', photo: 'media/produtos/glassine', desc: 'Papel glassine de acabamento liso e aparência translúcida. Calandrado: resistente à água, demora muito mais para molhar. Não é à prova d’água.', grams: ['35 g', '40 g', '60 g'], badge: 'Calandrado' },
  { id: 'seda', slug: 'papel-seda', kind: 'papel', line: '04', name: 'Papel Seda', short: 'Papel seda', photo: 'media/produtos/seda', desc: 'Papel leve utilizado em diferentes aplicações de proteção, acondicionamento e apresentação de produtos.', grams: ['18 g', '20 g', '25 g'] },
  { id: 'panetone', slug: 'papel-panetone', kind: 'papel', line: '02', name: 'Papel Panetone', short: 'Papel panetone', photo: 'media/produtos/panetone', desc: 'Para embalagem de panetones e produtos de confeitaria, conforme a necessidade de apresentação e acondicionamento.', grams: [] },
  { id: 'monolucido', slug: 'papel-monolucido', kind: 'papel', line: '03', name: 'Papel Monolúcido', short: 'Papel monolúcido', photo: 'media/produtos/monolucido', desc: 'Acabamento liso característico em uma das faces. Para diferentes projetos de conversão e embalagem.', grams: [] },
  { id: 'strong', slug: 'papel-strong', kind: 'papel', line: '05', name: 'Papel Strong', short: 'Papel strong', photo: 'media/produtos/strong', desc: 'Papel da linha Impermapel para necessidades específicas de embalagem e conversão, conforme a aplicação do cliente.', grams: [] },
  { id: 'bucha', slug: 'papel-bucha', kind: 'papel', line: '06', name: 'Papel Bucha', short: 'Papel bucha', photo: 'media/produtos/bucha', desc: 'Para aplicações específicas, de acordo com o uso pretendido e as necessidades do processo do cliente.', grams: [] },
  { id: 'manilha', slug: 'papel-manilha', kind: 'papel', line: '07', name: 'Papel Manilha', short: 'Papel manilha', photo: 'media/produtos/manilha', desc: 'Para soluções de embalagem e acondicionamento, conforme o projeto e a aplicação desejada.', grams: ['35 g', '40 g', '60 g'] },
]

export const OTHER: CatalogItem = { id: 'outro', kind: 'papel', name: 'Outro papel ou medida especial', short: 'Outro papel (especificar)', desc: 'Descreva o papel, a largura e a gramatura que você precisa.', grams: [] }

export const SERVICES: CatalogItem[] = [
  { id: 'calandragem', kind: 'servico', name: 'Calandragem de papel', short: 'Serviço de calandragem', desc: 'Passamos o papel pelos cilindros da calandra para deixar a folha mais lisa e fechada.', grams: [] },
  { id: 'rebobinamento', kind: 'servico', name: 'Rebobinamento', short: 'Serviço de rebobinamento', desc: 'Bobinas rebobinadas na largura e no peso que a sua produção usa. Mínimo de 1.000 kg.', grams: [] },
]

export const ALL = [...PAPERS, OTHER, ...SERVICES]
export const byId = (id: string) => ALL.find((p) => p.id === id)
export const bySlug = (slug: string) => PAPERS.find((p) => p.slug === slug)
export const productTitle = (p: CatalogItem) => `${p.name} em Bobinas e Resmas | Impermapel`
export const productDescription = (p: CatalogItem) =>
  `${p.name} da Impermapel: ${p.desc.replace(/\.$/, '')}. ${p.grams.length ? `Gramaturas ${p.grams.join(', ').replace(/ g/g, '')} g/m². ` : ''}Em bobinas e resmas, para todo o Brasil.`
