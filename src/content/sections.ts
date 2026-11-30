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
    body: [
      { type: 'h', text: 'Objectivos' },
      {
        type: 'p',
        text: 'Apoiar os feirantes e visitantes, aproveitando para divulgar as nossas actividades, uma vez que para além de ser muito visitada, a Feira tem também um rico aspecto cultural e turístico.',
      },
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
    ],
  },
];
