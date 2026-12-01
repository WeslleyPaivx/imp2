import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource/sora/400.css'
import '@fontsource/sora/600.css'
import '@fontsource/sora/700.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/glass.css'
import LegalPage from './legal/LegalPage'
import { DOCS } from './legal/content'
import { trackWhatsappClicks } from './analytics'

trackWhatsappClicks()

const doc = DOCS[(document.body.dataset.page as keyof typeof DOCS) || 'privacidade']
const rootEl = document.getElementById('root')!
rootEl.innerHTML = ''
ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <LegalPage doc={doc} />
  </React.StrictMode>,
)
