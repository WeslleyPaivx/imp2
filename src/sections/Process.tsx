import { useRef } from 'react'
import { Files, Rows, Scissors, Truck } from '@phosphor-icons/react'
import { useInView } from '../motion/useInView'
import { asset } from '../site'
import './Process.css'

const STEPS = [
  { n: '01', icon: <Files size={22} />, t: 'Escolha', d: 'Manteiga resistente à água, seda, manilha, monolúcido, panetone, strong ou bucha, na gramatura certa para o seu uso.' },
  { n: '02', icon: <Rows size={22} />, t: 'Calandragem', d: 'Os cilindros prensam e alisam a folha. É aqui que o papel manteiga ganha resistência à água.' },
  { n: '03', icon: <Scissors size={22} />, t: 'Corte ou bobina', d: 'Folhas de 50×70, 25×35 ou 70×100 cm, sob medida, ou bobinas rebobinadas.' },
  { n: '04', icon: <Truck size={22} />, t: 'Palete e entrega', d: 'Embalado em kraft, paletizado e enviado para todo o Brasil.' },
]

export default function Process() {
  const row = useRef<HTMLOListElement>(null)
  const inView = useInView(row)
  return (
    <section className="proc" id="processo">
      <div className="wrap">
        <h2 className="title proc__title reveal">
          Da bobina à resma.
          <span className="grad-green">Tudo feito aqui.</span>
        </h2>
        <ol className={`proc__steps${inView ? ' on' : ''}`} ref={row}>
          {STEPS.map((s, i) => (
            <li className="step" key={s.n} style={{ ['--i' as string]: i }}>
              <span className="step__n">{s.n}</span>
              <div className="step__head">
                <span className="step__icon">{s.icon}</span>
                <h3>{s.t}</h3>
              </div>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="proc__foot reveal">
          <img src={asset('simbolo.svg')} alt="" />
          Calandragem, rebobinamento e corte feitos na nossa fábrica em Santana de Parnaíba (SP).
        </p>
      </div>
    </section>
  )
}
