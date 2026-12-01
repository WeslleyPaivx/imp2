// Depois do build: põe o HTML pronto de cada página, os dados estruturados,
// o CSS embutido (para não segurar a primeira tela) e o Google Analytics (se houver ID).
import { readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ssr = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)
const GA_ID = ssr.GA_ID || ''

// CSS dentro do HTML: o navegador desenha a página sem esperar outro arquivo
function inlineCss(html) {
  return html.replace(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/g, (tag, href) => {
    const file = resolve(root, 'dist', href.replace(/^\//, ''))
    if (!existsSync(file)) return tag
    const css = readFileSync(file, 'utf8').replace(/<\/style/gi, '<\\/style')
    return `<style>${css}</style>`
  })
}

function analytics(html) {
  if (!GA_ID) return html
  const tag = `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');</script>`
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function page(rel, fill) {
  const file = resolve(root, 'dist', rel)
  let html = readFileSync(file, 'utf8')
  html = analytics(inlineCss(fill(html)))
  writeFileSync(file, html)
  console.log('prerender ok:', rel, Math.round(html.length / 1024), 'KB')
}

const ld = ssr.jsonLd()
  .map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
  .join('\n    ')
page('index.html', (h) => h.replace('<!--app-->', ssr.render()).replace('<!--jsonld-->', ld))
page('privacidade.html', (h) => h.replace('<!--app-->', ssr.renderLegal('privacidade')))
page('termos.html', (h) => h.replace('<!--app-->', ssr.renderLegal('termos')))
for (const p of ssr.PAPERS) {
  const pld = ssr.productJsonLd(p.slug)
    .map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ')
  page(`${p.slug}.html`, (h) => h.replace('<!--app-->', ssr.renderProduct(p.slug)).replace('<!--jsonld-->', pld))
}

rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true })
