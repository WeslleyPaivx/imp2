import { useEffect, useRef } from 'react'
import { asset, responsive } from '../site'
import { prefersReduced } from '../motion/env'
import ServicesBlock from './Services'
import './Factory.css'

const STEPS: [string, string][] = [
  ['Escolha do papel', 'Glassine resistente à água, seda, manilha, monolúcido, panetone, strong ou bucha, na gramatura certa.'],
  ['Calandragem', 'Os cilindros prensam e alisam a folha: é aqui que o glassine fica resistente à água.'],
  ['Corte ou bobina', 'Resmas no formato padrão ou sob medida, ou bobinas rebobinadas na largura certa.'],
  ['Palete e entrega', 'Embalado em kraft, paletizado e enviado para todo o Brasil.'],
]

/** "Como fazemos": calandra, passos do processo, serviços, formatos e fotos da fábrica numa seção só. */
export default function Factory() {
  const video = useRef<HTMLVideoElement>(null)

  // o vídeo só toca quando está na tela
  useEffect(() => {
    const v = video.current
    if (!v) return
    if (prefersReduced()) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <section className="fab" id="processo">
      <div className="wrap fab__inner">
        <div className="fab__text">
          <span className="label label--green reveal">Como fazemos</span>
          <h2 className="fab__title reveal" style={{ ['--reveal-delay' as string]: '120ms' }}>
            Da bobina ao palete,
            <span>tudo feito aqui.</span>
          </h2>
          <p className="fab__lead reveal" style={{ ['--reveal-delay' as string]: '220ms' }}>
            Na nossa fábrica em Santana de Parnaíba (SP), o papel passa pela calandra, pela rebobinadeira e pelo corte, e sai embalado e paletizado.
          </p>
          <ol className="fab__steps">
            {STEPS.map(([t, d], i) => (
              <li className="reveal" key={t} style={{ ['--reveal-delay' as string]: `${260 + i * 80}ms` }}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <div><b>{t}</b><p>{d}</p></div>
              </li>
            ))}
          </ol>
        </div>

        <div className="fab__media">
          <div className="fab__mark" aria-hidden />
          <figure className="fab__video reveal" style={{ ['--reveal-delay' as string]: '200ms' }}>
            <video
              ref={video}
              src={asset('media/calandra.mp4')}
              poster={asset('media/calandra-poster.webp')}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Calandra da Impermapel em funcionamento"
            />
            <figcaption className="glass"><i />Calandra em funcionamento</figcaption>
          </figure>
        </div>
      </div>

      <div className="wrap fab__services">
        <ServicesBlock />
      </div>

      <div className="wrap fab__photos">
        {[
          ['media/fotos/bobina-branca', 'Bobina de papel branco passando pela rebobinadeira', 'Rebobinadeira'],
          ['media/fotos/resmas-kraft', 'Resmas embaladas em kraft sobre palete', 'Resmas embaladas'],
          ['media/fotos/palete-frente', 'Palete de papel pronto para envio', 'Palete pronto'],
        ].map(([src, alt, cap], i) => (
          <figure className="fab__photo reveal" key={src} style={{ ['--reveal-delay' as string]: `${120 + i * 120}ms` }}>
            <img {...responsive(src, [320, 480, 960])} sizes={i === 0 ? '(max-width: 900px) 92vw, 440px' : '(max-width: 900px) 45vw, 440px'} alt={alt} width={480} height={408} loading="lazy" decoding="async" />
            <figcaption>{cap}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
