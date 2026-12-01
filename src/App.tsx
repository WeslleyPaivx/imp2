import { useEffect, useState } from 'react'
import Hero from './sections/Hero'
import DropTest from './sections/DropTest'
import Stats from './sections/Stats'
import Process from './sections/Process'
import Catalog from './sections/Catalog'
import Services from './sections/Services'
import Factory from './sections/Factory'
import Cta from './sections/Cta'
import Faq from './sections/Faq'
import Footer from './sections/Footer'
import { QuoteProvider } from './quote/QuoteContext'
import Picker from './quote/Picker'
import QuoteDrawer from './quote/QuoteDrawer'
import QuoteFab from './quote/QuoteFab'
import './quote/quote.css'
import { useReveal } from './motion/useReveal'
import { useSmoothScroll } from './motion/useSmoothScroll'
import { isDesktop } from './motion/env'
import { trackWhatsappClicks } from './analytics'

export default function App() {
  const [ready, setReady] = useState(false)
  const [desktop, setDesktop] = useState(isDesktop)

  // sem tela de carregamento: a página já vem pronta no HTML e as animações começam no primeiro quadro
  useEffect(() => {
    const r = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(r)
  }, [])

  // desktop × celular (só muda de verdade ao cruzar 900 px)
  useEffect(() => {
    const onResize = () => setDesktop(isDesktop())
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => trackWhatsappClicks(), [])

  useReveal(ready, desktop)
  useSmoothScroll(ready)

  return (
    <QuoteProvider>
      <div className="grain" aria-hidden />
      <main>
        <Hero ready={ready} />
        <Catalog />
        <DropTest ready={ready} desktop={desktop} />
        <Services />
        <Process />
        <Factory desktop={desktop} />
        <Stats />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <QuoteFab />
      <Picker />
      <QuoteDrawer />
    </QuoteProvider>
  )
}
