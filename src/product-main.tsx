import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource/sora/latin-400.css'
import '@fontsource/sora/latin-500.css'
import '@fontsource/sora/latin-600.css'
import '@fontsource/sora/latin-700.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/glass.css'
import './styles/reveal.css'
import ProductPage from './pages/ProductPage'
import { bySlug, PAPERS } from './catalog'

const p = bySlug(document.body.dataset.page || '') ?? PAPERS[0]
ReactDOM.hydrateRoot(
  document.getElementById('root')!,
  <React.StrictMode>
    <ProductPage p={p} />
  </React.StrictMode>,
)
