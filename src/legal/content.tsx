import { ReactNode } from 'react'
import { CNPJ, EMAIL_COMERCIAL, EMAIL_CONTATO, WHATSAPP_LABEL } from '../site'

export type LegalDoc = { slug: 'privacidade' | 'termos'; title: string; seoTitle: string; description: string; updated: string; body: ReactNode }

const RAZAO = 'Impermapel Indústria e Comércio de Papéis Ltda'
const ENDERECO_TXT = 'Rua Vitória, 220, Jardim Santa Marta, Santana de Parnaíba – SP, CEP 06529-200'
const UPDATED = '1º de dezembro de 2026'

const Mail = ({ to }: { to: string }) => <a href={`mailto:${to}`}>{to}</a>

export const PRIVACIDADE: LegalDoc = {
  slug: 'privacidade',
  title: 'Política de privacidade',
  seoTitle: 'Política de privacidade | Impermapel',
  description: 'Como a Impermapel trata os dados de quem visita o site e pede orçamento, de acordo com a LGPD.',
  updated: UPDATED,
  body: (
    <>
      <p className="lg__lead">
        Esta página explica, em linguagem simples, quais dados o site da Impermapel recebe, para que usamos, com quem compartilhamos e como você pode pedir para ver, corrigir ou apagar seus dados. Ela segue a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, a LGPD).
      </p>

      <h2>1. Quem é o responsável pelos seus dados</h2>
      <p>
        <b>{RAZAO}</b>, CNPJ {CNPJ}, com endereço na {ENDERECO_TXT}.
      </p>
      <p>
        Para qualquer assunto sobre seus dados, fale com a gente pelo e-mail <Mail to={EMAIL_CONTATO} />. Esse é o nosso canal de atendimento sobre privacidade.
      </p>

      <h2>2. Que dados o site recebe</h2>
      <h3>Quando você monta um orçamento</h3>
      <p>
        No orçamento você pode informar <b>nome, telefone/WhatsApp, empresa, cidade e observações</b>, além dos papéis, gramaturas, formatos e quantidades que escolher.
      </p>
      <ul>
        <li>Enquanto você monta o orçamento, esses dados ficam guardados <b>só no seu navegador</b> (no armazenamento local do aparelho), para você não perder o pedido se sair e voltar. Eles não vão para nenhum servidor nosso nessa etapa.</li>
        <li>Quando você toca em <b>“Enviar pedido pelo WhatsApp”</b>, o site abre o WhatsApp com a mensagem pronta. O pedido só chega até nós se você tocar em enviar dentro do WhatsApp.</li>
        <li>Para apagar o que ficou guardado no navegador, use “Limpar orçamento” ou limpe os dados do site no seu navegador.</li>
      </ul>
      <h3>Quando você fala com a gente pelo WhatsApp ou por e-mail</h3>
      <p>Recebemos o que você nos enviar: seu nome, número de telefone ou e-mail e o conteúdo da conversa.</p>
      <h3>Dados técnicos de acesso</h3>
      <p>
        Como todo site, a hospedagem registra dados técnicos da visita, como endereço IP, tipo de navegador e aparelho, data e hora e páginas acessadas. Eles servem para o site funcionar com segurança.
      </p>
      <h3>Medição de visitas</h3>
      <p>
        Podemos usar o <b>Google Analytics</b> para entender, de forma agregada, quantas pessoas visitam o site, de onde vêm e quais páginas veem. Essa ferramenta usa cookies e identificadores do navegador e não nos mostra quem você é pelo nome.
      </p>

      <h2>3. Para que usamos seus dados</h2>
      <ul>
        <li>Responder seu pedido de orçamento e enviar proposta comercial.</li>
        <li>Conversar sobre especificações, prazos, entrega e pedidos.</li>
        <li>Emitir documentos fiscais e cumprir obrigações legais quando houver compra.</li>
        <li>Manter o site funcionando, seguro e melhorar o que oferecemos a partir da medição de visitas.</li>
      </ul>
      <p>
        Usamos seus dados com base no seu pedido de orçamento e na negociação de um contrato (art. 7º, V, da LGPD), no cumprimento de obrigações legais (art. 7º, II) e no nosso legítimo interesse em manter e melhorar o site (art. 7º, IX). Não vendemos seus dados.
      </p>

      <h2>4. Com quem compartilhamos</h2>
      <ul>
        <li><b>Meta (WhatsApp):</b> quando você envia o pedido ou conversa pelo WhatsApp, a mensagem passa pelos serviços da Meta.</li>
        <li><b>Google:</b> quando a medição de visitas (Google Analytics) está ativa.</li>
        <li><b>Hospedagem do site (Vercel):</b> que registra os dados técnicos de acesso.</li>
        <li><b>Transportadoras:</b> quando há um pedido, o necessário para a entrega.</li>
        <li><b>Contabilidade e autoridades:</b> quando a lei exigir.</li>
      </ul>
      <p>Alguns desses serviços podem guardar dados fora do Brasil, seguindo as regras da LGPD para transferência internacional.</p>

      <h2>5. Por quanto tempo guardamos</h2>
      <ul>
        <li><b>No seu navegador:</b> até você limpar o orçamento ou os dados do site.</li>
        <li><b>Conversas e pedidos de orçamento:</b> enquanto forem necessários para o atendimento e a relação comercial.</li>
        <li><b>Dados ligados a compras:</b> pelo prazo que a lei fiscal e contábil exige.</li>
      </ul>
      <p>Depois disso, os dados são apagados ou tornados anônimos.</p>

      <h2>6. Seus direitos e como pedir</h2>
      <p>Pela LGPD (art. 18), você pode, a qualquer momento:</p>
      <ul>
        <li>saber se tratamos seus dados e ter acesso a eles;</li>
        <li>corrigir dados incompletos ou errados;</li>
        <li>pedir que seus dados sejam apagados, anonimizados ou bloqueados quando forem desnecessários;</li>
        <li>pedir a portabilidade dos dados;</li>
        <li>saber com quem compartilhamos seus dados;</li>
        <li>retirar seu consentimento, quando ele for a base do uso.</li>
      </ul>
      <p>
        Para pedir, mande um e-mail para <Mail to={EMAIL_CONTATO} /> dizendo o que você quer. Podemos pedir alguma informação para confirmar que é você. Se não ficar satisfeito, você também pode reclamar na Autoridade Nacional de Proteção de Dados (ANPD).
      </p>

      <h2>7. Cookies e armazenamento no navegador</h2>
      <p>
        O site guarda o seu orçamento no armazenamento local do navegador, como explicado acima. Quando a medição de visitas está ativa, o Google Analytics usa cookies próprios. Não usamos cookies de publicidade. Você pode apagar cookies e dados do site nas configurações do seu navegador.
      </p>

      <h2>8. Segurança</h2>
      <p>O site usa conexão segura (HTTPS). Cuidamos para que só as pessoas da equipe que precisam acessem os pedidos e conversas.</p>

      <h2>9. Mudanças nesta política</h2>
      <p>Podemos atualizar esta política. A data da última atualização fica no topo da página.</p>
    </>
  ),
}

export const TERMOS: LegalDoc = {
  slug: 'termos',
  title: 'Termos de uso',
  seoTitle: 'Termos de uso | Impermapel',
  description: 'Regras de uso do site da Impermapel: catálogo, pedidos de orçamento, pedido mínimo, prazos e condições.',
  updated: UPDATED,
  body: (
    <>
      <p className="lg__lead">
        Estes termos explicam como funciona o site da Impermapel e o pedido de orçamento. Ao usar o site, você concorda com estas regras.
      </p>

      <h2>1. Quem somos</h2>
      <p>
        <b>{RAZAO}</b>, CNPJ {CNPJ}, {ENDERECO_TXT}. Contato: WhatsApp {WHATSAPP_LABEL}, <Mail to={EMAIL_COMERCIAL} /> e <Mail to={EMAIL_CONTATO} />.
      </p>

      <h2>2. O que o site oferece</h2>
      <p>
        O site apresenta o catálogo de papéis da Impermapel e permite montar um <b>pedido de orçamento</b>, que é enviado pelo WhatsApp. O site não é uma loja: nada é comprado ou pago aqui.
      </p>

      <h2>3. Como funciona o orçamento e o pedido</h2>
      <ol>
        <li>Você escolhe os papéis, gramaturas, formatos e quantidades e envia o pedido de orçamento pelo WhatsApp.</li>
        <li>Nossa equipe comercial confirma as especificações disponíveis e envia uma <b>proposta comercial</b> com preço, prazo, forma de pagamento e frete.</li>
        <li>O pedido só fica confirmado quando você aceita a proposta. Enviar o orçamento pelo site não cria obrigação de compra nem de venda.</li>
      </ol>

      <h2>4. Pedido mínimo</h2>
      <ul>
        <li><b>Resmas:</b> 100 pacotes, o que dá 1 palete.</li>
        <li><b>Bobinas:</b> 1.000 kg.</li>
      </ul>

      <h2>5. Prazo de entrega</h2>
      <p>
        O prazo é sob consulta e fica definido na proposta comercial. Em média, a entrega acontece 15 dias depois da confirmação do pedido. Atendemos todo o Brasil.
      </p>

      <h2>6. Produtos, fotos e especificações</h2>
      <ul>
        <li>As fotos do catálogo são ilustrativas. Tons e texturas podem variar de um lote para outro e de uma tela para outra.</li>
        <li>Fazemos qualquer largura e gramatura, mediante a conjugação. As especificações finais são as que constam na proposta aceita.</li>
        <li>Consulte nossa equipe para confirmar a aplicação recomendada para o seu uso.</li>
      </ul>

      <h2>7. Cancelamento, trocas e devoluções</h2>
      <ul>
        <li>As condições de cancelamento, troca e devolução de cada pedido, inclusive de produtos feitos sob medida, são as que constam na proposta comercial aceita.</li>
        <li>Quando a compra for feita por um consumidor, fora do estabelecimento, ele pode desistir em até 7 dias a contar do recebimento, como prevê o Código de Defesa do Consumidor (art. 49).</li>
        <li>Se algum produto chegar com defeito ou diferente do pedido, avise nossa equipe assim que receber, pelo WhatsApp ou por e-mail.</li>
      </ul>

      <h2>8. Uso do site</h2>
      <p>
        Os textos, fotos, logo e demais conteúdos do site pertencem à Impermapel e não podem ser copiados para uso comercial sem autorização. Os dados pessoais enviados pelo site são tratados conforme a nossa <a href="/privacidade">Política de privacidade</a>.
      </p>

      <h2>9. Mudanças nestes termos</h2>
      <p>Podemos atualizar estes termos. A data da última atualização fica no topo da página.</p>

      <h2>10. Foro</h2>
      <p>
        Fica eleito o foro da comarca de Santana de Parnaíba – SP para resolver questões sobre estes termos, ressalvado o direito do consumidor de propor ação no foro do seu domicílio.
      </p>
    </>
  ),
}

export const DOCS = { privacidade: PRIVACIDADE, termos: TERMOS }
