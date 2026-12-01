import { renderToString } from 'react-dom/server'
import App from './App'
import LegalPage from './legal/LegalPage'
import ProductPage from './pages/ProductPage'
import { productFaq } from './pages/productFaq'
import { DOCS } from './legal/content'
import { FAQ } from './faq'
import { PAPERS, SERVICES, bySlug, productDescription } from './catalog'
export { PAPERS } from './catalog'
import { SITE_URL, WHATSAPP_NUMBER, EMAIL_COMERCIAL, CNPJ, WHATSAPP_URL } from './site'
export { GA_ID } from './site'

/** HTML da página para o Google ler sem precisar rodar o JavaScript. */
export function render() {
  return renderToString(<App />)
}

/** HTML das páginas de política e termos. */
export function renderLegal(slug: 'privacidade' | 'termos') {
  return renderToString(<LegalPage doc={DOCS[slug]} />)
}

/** HTML da página de um papel. */
export function renderProduct(slug: string) {
  return renderToString(<ProductPage p={bySlug(slug)!} />)
}

/** Dados estruturados da página de um papel: produto, trilha de navegação e perguntas. */
export function productJsonLd(slug: string) {
  const p = bySlug(slug)!
  const url = `${SITE_URL}${p.slug}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      description: productDescription(p),
      image: `${SITE_URL}${p.photo}-720.webp`,
      url,
      category: 'Papéis especiais',
      brand: { '@type': 'Brand', name: 'Impermapel' },
      manufacturer: { '@id': `${SITE_URL}#empresa` },
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Fornecimento', value: 'Bobinas e resmas' },
        { '@type': 'PropertyValue', name: 'Gramaturas', value: p.grams.length ? `${p.grams.join(', ')}/m²` : 'Sob consulta' },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Catálogo', item: `${SITE_URL}#catalogo` },
        { '@type': 'ListItem', position: 3, name: p.name, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: productFaq(p).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]
}

/** Dados estruturados (schema.org) da Impermapel. Só informações confirmadas. */
export function jsonLd() {
  const business = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}#empresa`,
    name: 'Impermapel',
    legalName: 'Impermapel Indústria e Comércio de Papéis Ltda',
    description:
      'Indústria e comércio de papéis especiais em Santana de Parnaíba (SP): papel manteiga impermeável (glassine, resistente à água), seda, panetone, monolúcido, strong, bucha e manilha, em bobinas e resmas, em qualquer largura e gramatura. Calandragem e rebobinamento de papel.',
    url: SITE_URL,
    logo: `${SITE_URL}icon-512.png`,
    image: `${SITE_URL}og-image.jpg`,
    telephone: `+${WHATSAPP_NUMBER}`,
    email: EMAIL_COMERCIAL,
    taxID: CNPJ,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Rua Vitória, 220, Jardim Santa Marta',
      addressLocality: 'Santana de Parnaíba',
      addressRegion: 'SP',
      postalCode: '06529-200',
      addressCountry: 'BR',
    },
    areaServed: { '@type': 'Country', name: 'Brasil' },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: `+${WHATSAPP_NUMBER}`,
      email: EMAIL_COMERCIAL,
      availableLanguage: 'Portuguese',
      url: WHATSAPP_URL,
    },
    knowsAbout: ['papel manteiga impermeável', 'papel glassine', 'papel seda', 'papel manilha', 'papel monolúcido', 'papel panetone', 'papel strong', 'papel bucha', 'calandragem de papel', 'rebobinamento de papel'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Catálogo de papéis Impermapel 2026',
      itemListElement: [
        ...PAPERS.map((p) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: p.name,
            description: p.desc + (p.grams.length ? ` Gramaturas: ${p.grams.join(', ')}/m².` : '') + ' Em bobinas ou resmas.',
            image: `${SITE_URL}${p.photo}-720.webp`,
            brand: { '@type': 'Brand', name: 'Impermapel' },
          },
        })),
        ...SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.desc } })),
      ],
    },
  }
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const site = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Impermapel', url: SITE_URL, inLanguage: 'pt-BR', publisher: { '@id': `${SITE_URL}#empresa` } }
  return [business, faq, site]
}
