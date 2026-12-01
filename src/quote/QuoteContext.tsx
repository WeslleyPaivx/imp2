import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react'

export type QuoteItem = {
  key: string
  productId: string
  name: string
  gram: string
  format: string
  size: string
  qty: number
  unit: 'pacotes' | 'paletes' | 'kg'
  note: string
}
export type Client = { nome: string; empresa: string; telefone: string; cidade: string; obs: string }

type Ctx = {
  items: QuoteItem[]
  client: Client
  add: (i: Omit<QuoteItem, 'key'>) => void
  update: (key: string, patch: Partial<QuoteItem>) => void
  remove: (key: string) => void
  clear: () => void
  setClient: (c: Partial<Client>) => void
  /** produto aberto na janela de escolha (null = fechada) */
  picking: string | null
  pick: (productId: string | null) => void
  drawerOpen: boolean
  openDrawer: (v: boolean) => void
  lastAdded: number
}

const KEY = 'impermapel-orcamento-v1'
const emptyClient: Client = { nome: '', empresa: '', telefone: '', cidade: '', obs: '' }
const QuoteCtx = createContext<Ctx | null>(null)

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([])
  const [client, setClientState] = useState<Client>(emptyClient)
  const [picking, pick] = useState<string | null>(null)
  const [drawerOpen, openDrawer] = useState(false)
  const [lastAdded, setLastAdded] = useState(0)
  const [loaded, setLoaded] = useState(false)

  // guarda o orçamento neste navegador, para não perder se a pessoa sair e voltar
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) {
        const d = JSON.parse(raw)
        if (Array.isArray(d.items)) setItems(d.items)
        if (d.client) setClientState({ ...emptyClient, ...d.client })
      }
    } catch { /* sem armazenamento: segue sem guardar */ }
    setLoaded(true)
  }, [])
  useEffect(() => {
    if (!loaded) return
    try { localStorage.setItem(KEY, JSON.stringify({ items, client })) } catch { /* ignora */ }
  }, [items, client, loaded])

  const add = useCallback((i: Omit<QuoteItem, 'key'>) => {
    setItems((list) => [...list, { ...i, key: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}` }])
    setLastAdded(Date.now())
  }, [])
  const update = useCallback((key: string, patch: Partial<QuoteItem>) => setItems((l) => l.map((x) => (x.key === key ? { ...x, ...patch } : x))), [])
  const remove = useCallback((key: string) => setItems((l) => l.filter((x) => x.key !== key)), [])
  const clear = useCallback(() => setItems([]), [])
  const setClient = useCallback((c: Partial<Client>) => setClientState((o) => ({ ...o, ...c })), [])

  const value = useMemo(
    () => ({ items, client, add, update, remove, clear, setClient, picking, pick, drawerOpen, openDrawer, lastAdded }),
    [items, client, add, update, remove, clear, setClient, picking, drawerOpen, lastAdded],
  )
  return <QuoteCtx.Provider value={value}>{children}</QuoteCtx.Provider>
}

export function useQuote() {
  const c = useContext(QuoteCtx)
  if (!c) throw new Error('useQuote fora do QuoteProvider')
  return c
}
