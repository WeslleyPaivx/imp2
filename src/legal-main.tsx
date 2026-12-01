import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource/sora/latin-400.css'
import '@fontsource/sora/latin-600.css'
import '@fontsource/sora/latin-700.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/glass.css'
import LegalPage from './legal/LegalPage'
import { DOCS } from './legal/content'
import { trackWhatsappClicks } from './analytics'

trackWhatsappClicks()

const doc = DOCS[(document.body.dataset.page as keyof typeof DOCS) || 'privacidade']
ReactDOM.hydrateRoot(
  document.getElementById('root')!,
  <React.StrictMode>
    <LegalPage doc={doc} />
  </React.StrictMode>,
)
