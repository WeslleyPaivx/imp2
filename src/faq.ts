import { WHATSAPP_LABEL, EMAIL_COMERCIAL } from './site'

/** Perguntas frequentes: aparecem na página e nos dados estruturados (FAQPage). Só fatos confirmados pela Impermapel. */
export const FAQ: { q: string; a: string }[] = [
  {
    q: 'O papel seda da Impermapel é impermeável?',
    a: 'Ele é resistente à água. O papel seda passa pela calandra, que prensa e alisa a folha: a superfície fica mais lisa e fechada, a gota fica por cima e a água demora muito mais para entrar do que num papel seda comum.',
  },
  {
    q: 'Quais gramaturas de papel seda vocês fabricam?',
    a: 'Papel seda nas gramaturas 18, 20 e 25 g/m². Os papéis manteiga, manilha, glass e manteca saem em 35, 40 e 60 g/m². Papel kraft e papel para panetone têm gramatura sob consulta.',
  },
  {
    q: 'Quais são os formatos de papel disponíveis?',
    a: 'Formatos padrão de 50×70 cm (pacote com 400 folhas), 25×35 cm e 70×100 cm. Formatos específicos e bobinas rebobinadas sob consulta.',
  },
  {
    q: 'Qual é o pedido mínimo?',
    a: 'Para resmas, o pedido mínimo é de 100 pacotes, o que dá 1 palete. Para bobinas, o pedido mínimo é de 1.000 kg.',
  },
  {
    q: 'Vocês entregam em todo o Brasil? Qual é o prazo?',
    a: 'Sim, atendemos todo o Brasil. O prazo de entrega é sob consulta, em média 15 dias depois da confirmação do pedido.',
  },
  {
    q: 'O que é calandragem de papel?',
    a: 'É a etapa em que o papel passa por uma sequência de cilindros que prensam e alisam a folha, deixando a superfície mais lisa, fechada e uniforme. Também fazemos calandragem e rebobinamento de papel como serviço.',
  },
  {
    q: 'Como peço um orçamento?',
    a: `Pelo WhatsApp ${WHATSAPP_LABEL} ou pelo e-mail ${EMAIL_COMERCIAL}. Informe o tipo de papel, a gramatura, o formato e a quantidade.`,
  },
]
