import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource/sora/400.css'
import '@fontsource/sora/500.css'
import '@fontsource/sora/600.css'
import '@fontsource/sora/700.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import '@fontsource/instrument-serif/400-italic.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/glass.css'
import './styles/reveal.css'
import App from './App'

// o HTML pré-renderizado serve ao Google; no navegador o React monta a página do zero
const rootEl = document.getElementById('root')!
rootEl.innerHTML = ''
ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
