import { renderToString } from 'react-dom/server'
import App from './App'
import { FAQ } from './faq'
import { SITE_URL, WHATSAPP_NUMBER, EMAIL_COMERCIAL, CNPJ, WHATSAPP_URL } from './site'

/** HTML da página para o Google ler sem precisar rodar o JavaScript. */
export function render() {
  return renderToString(<App />)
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
      'Indústria e comércio de papéis em Santana de Parnaíba (SP): papel seda resistente à água (calandrado), papel manteiga, manilha, glass e manteca, papel kraft e papel para panetone, em folhas ou bobinas. Calandragem e rebobinamento de papel.',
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
    knowsAbout: ['papel seda resistente à água', 'calandragem de papel', 'rebobinamento de papel', 'papel manteiga', 'papel kraft', 'papel para panetone'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Papéis e serviços',
      itemListElement: [
        ['Papel seda resistente à água', 'Papel seda calandrado nas gramaturas 18, 20 e 25 g/m². Formatos 50×70, 25×35 e 70×100 cm ou sob medida.'],
        ['Papel manteiga, manilha, glass e manteca', 'Gramaturas 35, 40 e 60 g/m².'],
        ['Papel kraft', 'Gramatura e formato sob consulta.'],
        ['Papel para panetone', 'Gramatura e formato sob consulta.'],
        ['Calandragem de papel', 'Serviço de calandragem: o papel passa por cilindros que deixam a folha mais lisa e fechada.'],
        ['Rebobinamento de papel', 'Bobinas rebobinadas sob medida. Pedido mínimo de 1.000 kg.'],
      ].map(([name, description]) => ({
        '@type': 'Offer',
        itemOffered: { '@type': name.startsWith('Calandragem') || name.startsWith('Rebobinamento') ? 'Service' : 'Product', name, description },
      })),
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
