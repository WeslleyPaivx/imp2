/** Dados da Impermapel usados no site inteiro. */
/** Endereço oficial do site (troque quando o domínio próprio estiver apontado). Também em index.html, robots.txt e sitemap.xml. */
export const SITE_URL = 'https://imp-2-sepia.vercel.app/'
export const WHATSAPP_NUMBER = '5511915722244'
export const WHATSAPP_LABEL = '(11) 91572-2244'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Olá! Vim pelo site da Impermapel e gostaria de um orçamento.',
)}`
export const EMAIL_COMERCIAL = 'comercial@impermapel.com.br'
export const EMAIL_CONTATO = 'contato@impermapel.com.br'
export const EMAIL_URL = `mailto:${EMAIL_COMERCIAL}?subject=${encodeURIComponent('Orçamento pelo site')}`
export const ENDERECO = 'Rua Vitória, 220 · Jardim Santa Marta · Santana de Parnaíba – SP · CEP 06529-200'
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Rua Vitória, 220, Jardim Santa Marta, Santana de Parnaíba - SP, 06529-200')
export const CNPJ = '51.483.348/0001-18'

/** ID de medição do Google Analytics 4 (começa com G-). Vazio = Analytics desligado. */
export const GA_ID = ''

/** src e srcset de uma foto gerada em várias larguras (base-<w>.webp); src = a do meio. */
export const responsive = (base: string, widths: number[]) => ({
  src: asset(`${base}-${widths[Math.min(1, widths.length - 1)]}.webp`),
  srcSet: widths.map((w) => `${asset(`${base}-${w}.webp`)} ${w}w`).join(', '),
})

/** Caminho de um arquivo de /public, funciona em qualquer pasta da hospedagem. */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`
