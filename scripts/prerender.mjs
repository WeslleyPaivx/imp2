// Depois do build: põe o HTML da página e os dados estruturados dentro do dist/index.html.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { render, jsonLd } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)

const file = resolve(root, 'dist/index.html')
let html = readFileSync(file, 'utf8')
const ld = jsonLd()
  .map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
  .join('\n    ')
html = html.replace('<!--app-->', render()).replace('<!--jsonld-->', ld)
writeFileSync(file, html)
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true })
console.log('prerender ok:', Math.round(html.length / 1024), 'KB')
