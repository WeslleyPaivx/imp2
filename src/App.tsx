import { useCallback, useEffect, useState } from 'react'
import Hero from './sections/Hero'
import DropTest from './sections/DropTest'
import Stats from './sections/Stats'
import Process from './sections/Process'
import Catalog from './sections/Catalog'
import Factory from './sections/Factory'
import Cta from './sections/Cta'
import Faq from './sections/Faq'
import Footer from './sections/Footer'
import Loader from './sections/Loader'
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

  const handleReady = useCallback(() => setReady(true), [])

  // limite de segurança: a tela de carregamento sai em no máximo 8 s
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 8000)
    return () => window.clearTimeout(t)
  }, [])

  // trava o scroll enquanto carrega, sem a página pular para o lado
  useEffect(() => {
    const html = document.documentElement
    if (!ready) {
      const bar = window.innerWidth - html.clientWidth
      html.classList.add('is-locked')
      html.style.paddingRight = bar ? `${bar}px` : ''
    } else {
      html.classList.remove('is-locked')
      html.style.paddingRight = ''
    }
  }, [ready])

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
      <Loader done={ready} />
      <main>
        <Hero onReady={handleReady} ready={ready} />
        <Catalog />
        <DropTest ready={ready} desktop={desktop} />
        <Stats />
        <Process />
        <Factory desktop={desktop} />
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
