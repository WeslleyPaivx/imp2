import { FormEvent, useEffect, useState } from 'react'
import { X, Plus, Minus, Check } from '@phosphor-icons/react'
import { FORMATS, FormatId, byId } from '../catalog'
import { asset } from '../site'
import { useQuote } from './QuoteContext'
import Overlay from './Overlay'

/** Janela para escolher gramatura, formato e quantidade de um papel (ou detalhes de um serviço). */
export default function Picker() {
  const { picking, pick, add } = useQuote()
  const product = picking ? byId(picking) : undefined
  return (
    <Overlay open={!!product} onClose={() => pick(null)} className="ov--picker" label={product ? `Adicionar ${product.name} ao orçamento` : 'Adicionar ao orçamento'}>
      {product && <PickerForm key={product.id} id={product.id} onDone={() => pick(null)} onAdd={add} />}
    </Overlay>
  )
}

function PickerForm({ id, onDone, onAdd }: { id: string; onDone: () => void; onAdd: ReturnType<typeof useQuote>['add'] }) {
  const p = byId(id)!
  const isService = p.kind === 'servico'
  const [gram, setGram] = useState(p.grams[0] ?? '')
  const [gramOther, setGramOther] = useState('')
  const [paper, setPaper] = useState('')
  const isOther = p.id === 'outro'
  const [format, setFormat] = useState<FormatId>('50x70')
  const [size, setSize] = useState('')
  const [unit, setUnit] = useState<'pacotes' | 'paletes' | 'kg'>(isService ? 'kg' : 'pacotes')
  const [qty, setQty] = useState(isService ? 1000 : 100)
  const [note, setNote] = useState('')

  const bobina = !isService && format === 'bobina'
  useEffect(() => {
    if (isService) return
    if (bobina) { setUnit('kg'); setQty(1000) }
    else if (unit === 'kg') { setUnit('pacotes'); setQty(100) }
  }, [bobina]) // eslint-disable-line react-hooks/exhaustive-deps

  const step = unit === 'kg' ? 100 : unit === 'paletes' ? 1 : 10
  const setUnitSmart = (u: 'pacotes' | 'paletes') => {
    if (u === unit) return
    setUnit(u)
    setQty(u === 'paletes' ? Math.max(1, Math.round(qty / 100)) : Math.max(100, qty * 100))
  }
  const min = unit === 'kg' ? (isService && p.id === 'calandragem' ? 0 : 1000) : unit === 'paletes' ? 1 : 100
  const below = min > 0 && qty < min

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const f = FORMATS.find((x) => x.id === format)
    onAdd({
      productId: p.id,
      name: isOther ? `Outro papel: ${paper.trim()}` : p.short,
      gram: isService ? '' : p.grams.length && gram !== 'outra' ? `${gram}/m²` : (gram === 'outra' ? gramOther : gram).trim(),
      format: isService ? '' : f ? f.label + ('note' in f && f.note ? ` · ${f.note}` : '') : '',
      size: format === 'bobina' && !isService && size.trim() ? `largura ${size.trim()}` : size.trim(),
      qty: Math.max(1, Math.round(qty)),
      unit,
      note,
    })
    onDone()
  }

  return (
    <form className="pk" onSubmit={submit}>
      <header className="pk__head">
        {p.photo ? <img className="pk__photo" src={asset(`${p.photo}-360.webp`)} alt="" width={64} height={64} /> : <div className="pk__swatch tone-servico" aria-hidden><i /><i /></div>}
        <div>
          <span className="label">{isService ? 'Serviço' : 'Papel'}</span>
          <h2>{p.name}</h2>
        </div>
        <button type="button" className="pk__close" onClick={onDone} aria-label="Fechar"><X size={18} weight="bold" /></button>
      </header>

      <div className="pk__body">
        {isOther && (
          <label className="pk__field">
            <span className="pk__legend">Qual papel?</span>
            <input className="pk__input" type="text" required placeholder="Ex.: papel kraft natural, papel monolúcido branco…" value={paper} onChange={(e) => setPaper(e.target.value)} data-autofocus />
          </label>
        )}

        {!isService && (
          <fieldset className="pk__field">
            <legend>Gramatura</legend>
            {p.grams.length ? (
              <>
                <div className="pk__chips">
                  {[...p.grams, 'outra'].map((g) => (
                    <label key={g} className={`chip${gram === g ? ' chip--on' : ''}`}>
                      <input type="radio" name="gram" value={g} checked={gram === g} onChange={() => setGram(g)} />
                      {g === 'outra' ? 'Outra' : `${g}/m²`}
                    </label>
                  ))}
                </div>
                {gram === 'outra' && <input className="pk__input" type="text" placeholder="Qual gramatura? (ex.: 30 g)" value={gramOther} onChange={(e) => setGramOther(e.target.value)} required />}
              </>
            ) : (
              <input className="pk__input" type="text" placeholder="Sob consulta: informe se souber (ex.: 80 g)" value={gram} onChange={(e) => setGram(e.target.value)} />
            )}
          </fieldset>
        )}

        {!isService && (
          <fieldset className="pk__field">
            <legend>Formato</legend>
            <div className="pk__chips">
              {FORMATS.map((f) => (
                <label key={f.id} className={`chip${format === f.id ? ' chip--on' : ''}`}>
                  <input type="radio" name="format" value={f.id} checked={format === f.id} onChange={() => setFormat(f.id)} />
                  {f.label}
                </label>
              ))}
            </div>
            <p className="pk__hint">{format === '50x70' ? 'Pacote com 400 folhas. ' : ''}Qualquer largura e gramatura, mediante a conjugação.</p>
            {format === 'medida' && <input className="pk__input" type="text" placeholder="Medida desejada (ex.: 40 × 60 cm)" value={size} onChange={(e) => setSize(e.target.value)} required />}
            {format === 'bobina' && <input className="pk__input" type="text" placeholder="Largura da bobina (opcional)" value={size} onChange={(e) => setSize(e.target.value)} />}
          </fieldset>
        )}

        {isService && (
          <label className="pk__field">
            <span className="pk__legend">{p.id === 'rebobinamento' ? 'Papel e largura das bobinas' : 'Qual papel e quanto'}</span>
            <input className="pk__input" type="text" placeholder={p.id === 'rebobinamento' ? 'Ex.: papel glassine 40 g, largura 50 cm' : 'Ex.: papel seda 20 g em bobina'} value={size} onChange={(e) => setSize(e.target.value)} />
          </label>
        )}

        <fieldset className="pk__field">
          <legend>Quantidade</legend>
          <div className="pk__qty">
            <div className="stepper">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - step))} aria-label="Diminuir"><Minus size={16} weight="bold" /></button>
              <input type="number" inputMode="numeric" min={1} value={qty} onChange={(e) => setQty(Math.max(0, Number(e.target.value)))} aria-label="Quantidade" />
              <button type="button" onClick={() => setQty((q) => q + step)} aria-label="Aumentar"><Plus size={16} weight="bold" /></button>
            </div>
            {unit === 'kg' ? (
              <span className="pk__unit">kg</span>
            ) : (
              <div className="seg" role="radiogroup" aria-label="Unidade">
                {(['pacotes', 'paletes'] as const).map((u) => (
                  <button type="button" key={u} role="radio" aria-checked={unit === u} className={unit === u ? 'on' : ''} onClick={() => setUnitSmart(u)}>{u}</button>
                ))}
              </div>
            )}
          </div>
          <p className={`pk__hint${below ? ' pk__hint--warn' : ''}`}>
            {unit === 'kg'
              ? p.id === 'calandragem' ? 'Quantidade aproximada, em kg.' : 'Pedido mínimo em bobinas: 1.000 kg.'
              : 'Pedido mínimo de resmas: 100 pacotes (1 palete).'}
          </p>
        </fieldset>

        <label className="pk__field">
          <span className="pk__legend">Observação <small>(opcional)</small></span>
          <textarea className="pk__input" rows={2} placeholder="Cor, uso, prazo desejado…" value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
      </div>

      <footer className="pk__foot">
        <button type="submit" className="btn btn--dark pk__add">
          Adicionar ao orçamento
          <span className="btn__dot"><Check size={16} weight="bold" /></span>
        </button>
      </footer>
    </form>
  )
}
