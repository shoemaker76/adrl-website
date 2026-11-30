import type { Page } from './types';

export const sections: Page[] = [
  {
    slug: 'apoio-a-comunidade',
    title: 'Apoio à Comunidade',
    summary: 'Ginástica de manutenção, avaliação da tensão arterial e o projecto “Loureiro Activo — Com Saúde”.',
    cover: '/galleries/blood-pressure/002.webp',
    body: [
      { type: 'h', text: 'Objectivos da secção' },
      {
        type: 'list',
        items: [
          'Proporcionar convívio entre a população.',
          'Alertar a comunidade sobre os riscos de doenças cardiovasculares e endócrinas.',
          'Despistar situações de risco na área da saúde.',
        ],
      },
      { type: 'h', text: 'Acções a desenvolver' },
      { type: 'p', text: 'Continuação com a ginástica de manutenção, a funcionar no salão da associação, duas vezes por semana.' },
      {
        type: 'facts',
        items: [
          [
            'Mensalmente',
            'Avaliação da tensão arterial, no último Domingo do mês, coincidente com o dia da Feira Mensal, a todos os sócios interessados, com registo individual, na sede da ADRL.',
          ],
          [
            'Anualmente',
            'Organização do projecto “Loureiro Activo — Com Saúde” pelo nono ano consecutivo, coincidente com o dia do Aniversário da Feira Mensal do Loureiro. Realização da Festa de Natal, para crianças e idosos. Participação na Feira Gastronómica de Cernache. Organização de uma excursão para os sócios, população e aldeias vizinhas.',
          ],
        ],
      },
      { type: 'team', lead: 'Cláudia Oliveira', members: 'Cláudia Oliveira, José Vicente e Milene Oliveira' },
      {
        type: 'links',
        title: 'Memórias',
        items: [
          { label: 'Festa de Natal 2011', href: '/memorias/festa-de-natal-2011' },
          { label: 'Festa de Natal 2009', href: '/memorias/festa-de-natal-2009' },
          { label: 'Festa de Natal 2008', href: '/memorias/festa-de-natal-2008' },
          { label: 'Festa de Natal 2007', href: '/memorias/festa-de-natal-2007' },
          { label: 'Excursão a Óbidos', href: '/memorias/excursao-a-obidos' },
          { label: 'Avaliação da Tensão Arterial', href: '/memorias/avaliacao-da-tensao-arterial' },
          { label: 'Loureiro Activo — Com Saúde 2009', href: '/memorias/loureiro-activo-2009' },
          { label: 'Loureiro Activo — Com Saúde 2008', href: '/memorias/loureiro-activo' },
        ],
      },
    ],
  },
  {
    slug: 'cultural-recreativa',
    title: 'Cultural e Recreativa',
    summary: 'Defender e divulgar o património cultural, e organizar as festas que juntam a terra.',
    cover: '/galleries/childrens-day/003.webp',
    body: [
      { type: 'h', text: 'Objectivos da secção' },
      {
        type: 'list',
        items: [
          'Sensibilizar a população para a defesa do património cultural e sua valorização (brinquedos/jogos tradicionais, património arquitectónico, danças e cantares, modos de vida, e outras tradições);',
          'Divulgar o património cultural através de exposições temáticas, participação em diversas feiras, conferências, imprensa regional;',
          'Levar junto da população outras formas de expressão cultural;',
          'Organizar festas populares no sentido de promover o convívio entre a população;',
          'Promover actividades culturais e recreativas que ocupem, de forma útil e saudável, os seus sócios mais jovens.',
        ],
      },
      { type: 'h', text: 'Acções a desenvolver' },
      {
        type: 'facts',
        items: [
          ['Comemoração do Dia Mundial da Criança', 'Pretendemos proporcionar às crianças da nossa terra uma manhã cheia de alegria e animação.'],
          [
            'Participação na Feira Medieval de Coimbra',
            'Mais uma vez pretendemos participar neste evento, vendendo e construindo brinquedos da época. É também nosso objectivo recriar o ambiente lúdico da época.',
          ],
          [
            'Comemoração do XXVII Aniversário da ADRL',
            'Como todos os aniversários, este vai ser também comemorado durante um fim de semana. Pretendemos organizar uma festa temática no Sábado à noite e uma actividade cultural e/ou recreativa na tarde de Domingo.',
          ],
          [
            'Festa de Natal',
            'Sendo esta uma das festas mais importantes a ser organizada pela secção cultural e recreativa, é com muito agrado, que pretendemos comemorar da melhor forma mais um Natal junto dos nossos associados. Desta forma, pretendemos organizar uma festa com a participação do grupo de teatro do Loureiro, que irá representar mais uma das suas peças, e que nos irá animar com o grupo de palhaços; com a participação das crianças da escola e da catequese, com as suas danças e canções. O Pai Natal de certeza que também não vai faltar.',
          ],
        ],
      },
      { type: 'team', lead: 'Natércia Ferreira', members: 'Milene de Oliveira, Cláudia Oliveira, Susana Simões, Natércia Ferreira' },
      {
        type: 'links',
        title: 'Memórias',
        items: [
          { label: 'Dia da Criança', href: '/memorias/dia-da-crianca' },
          { label: '35 Anos da ADRL', href: '/memorias/35-anos-da-adrl' },
          { label: '30º Aniversário da ADRL', href: '/memorias/30-aniversario-da-adrl' },
          { label: 'Aniversário da ADRL — 2006', href: '/memorias/aniversario-da-adrl-2006' },
          { label: 'Teatro', href: '/memorias/teatro' },
          { label: 'Feira Medieval de Coimbra', href: '/memorias/feira-medieval-de-coimbra' },
          { label: 'Exposições', href: '/memorias/exposicoes' },
        ],
      },
    ],
  },
  {
    slug: 'desportiva',
    title: 'Desportiva',
    summary: 'Competir para participar, para partilhar e para conviver: futebol, BTT e manhãs desportivas.',
    cover: '/galleries/five-a-side/003.webp',
    body: [
      { type: 'h', text: 'Objectivos da secção' },
      {
        type: 'p',
        text: 'Desde há muito, esta secção procura incentivar nos nossos jovens a prática desportiva para que neles possa crescer uma vontade, não só de competir para vencer mas, de competir para participar, para partilhar e no fundo para conviver.',
      },
      {
        type: 'p',
        text: 'O objectivo proposto é no fundo ajudar a criar uma união de esforços, onde a ajuda mútua e o espirito de grupo estejam sempre presentes, proporcionando o desporto para todos de uma forma saudável.',
      },
      { type: 'h', text: 'Acções a desenvolver' },
      {
        type: 'p',
        text: 'O torneio de futebol será organizado conjuntamente com a comissão de Festas em Honra de Nª Sª das Neves. Participam normalmente 12 equipas o que representam cerca de 120 a 140 atletas.',
      },
      {
        type: 'p',
        text: 'A Secção desportiva tem por objectivo inscrever neste torneio equipas que tenham a sua residência em aldeias vizinhas, de forma a promover o bom convívio entre as populações.',
      },
      {
        type: 'p',
        text: 'Criar a iniciativa “Manhãs desportivas”, todos os domingos de manhã e que consiste em proporcionar a todos condições para a prática do desporto saudável.',
      },
      { type: 'team', lead: 'José Adelino', members: 'José Adelino, Nuno Rodrigues e Pedro Vicente' },
      {
        type: 'links',
        title: 'Memórias',
        items: [
          { label: 'Rota das Cortelhas 2018', href: '/memorias/rota-das-cortelhas-2018' },
          { label: 'Rota das Cortelhas 2017', href: '/memorias/rota-das-cortelhas-2017' },
          { label: 'Rota das Cortelhas 2016', href: '/memorias/rota-das-cortelhas-2016' },
          { label: 'Rota das Cortelhas 2015', href: '/memorias/rota-das-cortelhas-2015' },
          { label: 'Rota das Cortelhas 2014', href: '/memorias/rota-das-cortelhas-2014' },
          { label: 'Rota das Cortelhas 2013', href: '/memorias/rota-das-cortelhas-2013' },
          { label: 'Rota das Cortelhas 2012', href: '/memorias/rota-das-cortelhas-2012' },
          { label: 'Rota das Cortelhas 2011', href: '/memorias/rota-das-cortelhas-2011' },
          { label: 'Rota das Cortelhas 2010', href: '/memorias/rota-das-cortelhas-2010' },
          { label: '3H Resistência ADR Loureiro', href: '/memorias/3h-resistencia' },
          { label: 'Torneio de Futebol 5 — 2009', href: '/memorias/futebol-5' },
          { label: 'Torneio de Futebol 5 — 2007', href: '/memorias/torneio-de-futebol-5-2007' },
        ],
      },
    ],
  },
  {
    slug: 'aventura',
    title: 'Aventura',
    summary: 'Descida do Mondego em canoa, paintball e passeios pedestres pela natureza.',
    cover: '/galleries/river-descent/009.webp',
    body: [
      { type: 'h', text: 'Objectivos da secção' },
      {
        type: 'list',
        items: [
          'Mobilizar as camadas mais jovens através da realização de actividades saudáveis.',
          'Possibilitar o contacto próximo e equilibrado com a natureza.',
        ],
      },
      { type: 'h', text: 'Acções a desenvolver' },
      { type: 'list', items: ['Realizar descida do rio Mondego em canoa;', 'Jogo de Paintball;', 'Passeios pedestres de exploração da natureza.'] },
      { type: 'team', lead: 'João Luís Amado', members: 'João Luís Amado e Nuno Rodrigues' },
      {
        type: 'links',
        title: 'Memórias',
        items: [
          { label: 'Descida do Rio Mondego', href: '/memorias/descida-do-rio-mondego' },
          { label: 'Paintball', href: '/memorias/paintball' },
          { label: 'Passeio Pedestre', href: '/memorias/passeio-pedestre' },
        ],
      },
    ],
  },
  {
    slug: 'feira',
    title: 'Feira',
    summary: 'A Feira Mensal do Loureiro, no último domingo de cada mês, das 7h às 14h.',
    cover: '/img/market-teams.webp',
    body: [
      { type: 'h', text: 'Objectivos' },
      {
        type: 'p',
        text: 'Apoiar os feirantes e visitantes, aproveitando para divulgar as nossas actividades, uma vez que para além de ser muito visitada, a Feira tem também um rico aspecto cultural e turístico.',
      },
      { type: 'h', text: 'Acções a desenvolver' },
      {
        type: 'p',
        text: 'Por ser uma actividade que promove e divulga, quer a povoação do Loureiro quer a Associação, a A.D.R.L. pretende manter a abertura mensal (no último domingo de cada mês) das 07 às 14 horas, com 4 equipas de trabalho.',
      },
      { type: 'img', src: '/img/market-teams.webp', alt: 'Equipas de trabalho da feira' },
      {
        type: 'docs',
        items: [
          { label: 'Escala de Feira', href: '/docs/market/escala-feira.pdf' },
          { label: 'Escala de Bar', href: '/docs/market/escala-bar.pdf' },
        ],
      },
      { type: 'team', lead: 'Marco Ferreira' },
    ],
  },
  {
    slug: 'agricola',
    title: 'Agrícola',
    summary: 'Protocolo com a Cooperativa Agrícola de Coimbra para o fornecimento de adubos aos sócios.',
    body: [
      { type: 'h', text: 'Objectivos' },
      { type: 'p', text: 'Proporcionar aos sócios, e à população em geral um melhor fornecimento de fertilizantes químicos.' },
      { type: 'h', text: 'Acções a desenvolver' },
      {
        type: 'p',
        text: 'Tendo o lugar do Loureiro muitos associados que se dedicam a actividades agrícolas, a ADRL pretende manter o protocolo com a Cooperativa Agrícola de Coimbra, a fim de poder apoiar os seus associados no fornecimento de adubos.',
      },
      { type: 'team', lead: 'Joaquim Neto' },
    ],
  },
  {
    slug: 'obras-e-melhoramentos',
    title: 'Obras e Melhoramentos',
    summary: 'Cuidar da sede e do parque desportivo, e acompanhar as obras necessárias no lugar.',
    body: [
      { type: 'h', text: 'Objectivos da secção' },
      {
        type: 'p',
        text: 'É da responsabilidade desta secção todo o tipo de obras e melhoramentos na sede e polidesportivo, assim como fazer o levantamento de todas as obras necessárias no lugar, alertando e pressionando a Junta de Freguesia de Cernache para uma rápida intervenção.',
      },
      {
        type: 'p',
        text: 'Os objectivos desta secção são proporcionar condições para o bem-estar de todos os associados, criando, conservando e reparando as infra-estruturas necessárias.',
      },
      { type: 'h', text: 'Acções a desenvolver' },
      {
        type: 'facts',
        items: [
          ['Sede', 'As obras propostas para a sede são de pequena monta, visando apenas a conservação do edifício.'],
          ['Parque Desportivo', 'Dar continuidade aos trabalhos já iniciados com vista a conclusão dos balneários durante o ano de 2009.'],
        ],
      },
      {
        type: 'p',
        text: 'A A.D.R.L. é uma associação sem fins lucrativos, logo para que este plano agora apresentado tenha sucesso, é fundamental a colaboração das várias entidades oficiais e da população do Loureiro, continuando a ajudar sempre que é solicitada.',
      },
      { type: 'team', lead: 'Paulo Amado', members: 'José Adelino, Joaquim Neto e Paulo Amado' },
    ],
  },
];
