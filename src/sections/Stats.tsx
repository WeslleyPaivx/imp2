import { PointerEvent, useRef } from 'react'
import { useInView } from '../motion/useInView'
import { useCountUp } from '../motion/useCountUp'
import './Stats.css'

function follow(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}
function reset(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty('--mx', '28%')
  e.currentTarget.style.setProperty('--my', '18%')
}

function Count({ end, unit, active, label }: { end: number; unit: string; active: boolean; label: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useCountUp(ref, end, active)
  return (
    <div className="st-card reveal" onPointerMove={follow} onPointerLeave={reset}>
      <strong className="st-num"><span ref={ref}>0</span><small>{unit}</small></strong>
      <p>{label}</p>
    </div>
  )
}

export default function Stats() {
  const grid = useRef<HTMLDivElement>(null)
  const inView = useInView(grid)
  return (
    <section className="stats" aria-label="Pedidos e entrega">
      <div className="wrap">
        <h2 className="title stats__title reveal">
          <span className="dim">Da nossa fábrica</span>
          para todo o Brasil.
        </h2>
        <div className="stats__grid" ref={grid}>
          <Count end={15} unit="dias" active={inView} label="Prazo médio de entrega depois da confirmação do pedido (sob consulta)." />
          <Count end={1000} unit="kg" active={inView} label="Pedido mínimo em bobinas. Rebobinamos no tamanho que você precisa." />
          <div className="st-card st-card--text reveal" onPointerMove={follow} onPointerLeave={reset}>
            <strong>100 pacotes = 1 palete.</strong>
            <p>É o pedido mínimo de resmas. Cada pacote 50×70 cm leva 400 folhas.</p>
          </div>
          <div className="st-card st-card--text reveal" onPointerMove={follow} onPointerLeave={reset}>
            <strong>Atendemos todo o Brasil.</strong>
            <p>Saímos de Santana de Parnaíba (SP), embalados e paletizados, para qualquer estado.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
