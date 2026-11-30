import type { Block, Doc } from './types';

export type Edicao = {
  year: string;
  /** edition number as written on the original site */
  name: string;
  date: string;
  /** riders, distance — for the summary line */
  stats: string[];
  photo?: string;
  poster?: string;
  body: Block[];
  results?: Doc[];
  photos?: Doc[];
  galleries?: string[];
};

const lobos = (id: number) => `https://www.lobosdaserra.pt/site/?module=publicCompetitions&target=tabs&id=${id}`;

export const intro =
  'A Rota das Cortelhas é a prova de BTT da Associação Desportiva e Recreativa do Loureiro, realizada desde 2010 pelos trilhos em redor da aldeia, aproveitando os muitos caminhos rurais para que todos possam desfrutar de uma excelente manhã de BTT e, claro, da jeropiga e da simpatia do povo do Loureiro.';

export const edicoes: Edicao[] = [
  {
    year: '2018',
    name: '9ª Edição da Rota das Cortelhas',
    date: '22 de Abril de 2018',
    stats: ['120 betetistas', '≈ 40 km'],
    poster: '/img/btt/2018-cartaz.webp',
    body: [
      { type: 'p', text: 'A Associação Desportiva e Recreativa do Loureiro realizou no dia 22 de Abril de 2018 a 9ª edição da Rota das Cortelhas.' },
      {
        type: 'p',
        text: 'A prova contou com a presença de 120 betetistas, que percorreram os trilhos em redor da aldeia do Loureiro, num percurso único de aproximadamente 40km, aproveitando os muitos caminhos rurais e onde puderam desfrutar de uma excelente manhã de BTT e, claro, da jeropiga e da simpatia do povo do Loureiro.',
      },
      { type: 'h', text: 'Programa' },
      {
        type: 'facts',
        items: [
          ['21/04/2018', '17h00 / 21h00 — Levantamento de dorsais e brindes'],
          ['22/04/2018', '07h30 / 09h15 — Levantamento de dorsais e brindes · 09h15 — Concentração · 09h30 — Partida · 12h30 — Início de almoço'],
        ],
      },
      { type: 'p', text: 'Os prémios serão entregues no final, assim que se completar o pódio de cada escalão.' },
      { type: 'h', text: 'Prémios' },
      {
        type: 'facts',
        items: [
          [
            'Masculinos',
            'Prémios para os três primeiros classificados no seu escalão: Juniores (até aos 18 anos), Elites (19 aos 29 anos), Veteranos A (de 30 a 39 anos), Veteranos B (de 40 a 49 anos), Veteranos C (mais de 50 anos). Prémios para os três primeiros da classificação geral. Oferta de inscrição na prova de 2019 para o primeiro classificado à geral masculino.',
          ],
          ['Femininos', 'Prémios para as três primeiras classificadas. Oferta de inscrição na prova de 2019 para a primeira classificada.'],
          ['Inscrições', 'Homens — 10 euros · Senhoras — 7,50 euros · Almoço — 5 euros · Acompanhantes — 7 euros'],
        ],
      },
    ],
    results: [{ label: 'Classificação e fotos (Lobos da Serra)', href: lobos(19) }],
  },
  {
    year: '2017',
    name: '8ª Edição da Rota das Cortelhas',
    date: '2017',
    stats: ['150 betetistas'],
    poster: '/img/btt/2017-cartaz.webp',
    body: [
      { type: 'p', text: 'Foram 150 os betetistas que marcaram presença no Loureiro para mais uma edição da Rota das Cortelhas.' },
      { type: 'p', text: 'Com o sol a brilhar, os trilhos em redor do Loureiro proporcionaram uma manhã de diversão a todos os bttistas presentes.' },
      { type: 'p', text: 'Parabéns aos vencedores e para o ano cá vos esperamos.' },
    ],
    results: [{ label: 'Classificação e fotos (Lobos da Serra)', href: lobos(17) }],
  },
  {
    year: '2016',
    name: '7ª Edição da Rota das Cortelhas',
    date: '8 de Maio de 2016',
    stats: ['≈ 100 betetistas', '≈ 40 km'],
    photo: '/img/btt/2016.webp',
    poster: '/img/btt/2016-cartaz.webp',
    body: [
      {
        type: 'p',
        text: 'A Associação Desportiva e Recreativa do Loureiro vai realizar no próximo dia 8 de Maio a 7ª edição do Raid BTT Rota das Cortelhas. A prova dispensa apresentações, sendo realizada em redor da aldeia do Loureiro, num percurso único de aproximadamente 40km, aproveitando os muitos caminhos rurais para que todos possam desfrutar de uma excelente manhã de BTT e, claro, da jeropiga e da simpatia do povo do Loureiro.',
      },
      {
        type: 'p',
        text: 'Nesta edição marcaram presença cerca de 100 betetistas, numa prova marcada mais uma vez pela chuva, apesar de ter sido realizada um pouco mais tarde, 8 de Maio.',
      },
      {
        type: 'p',
        text: 'Com um percurso com alguns trilhos novos e mais concentrado em redor do Loureiro, pensamos que foi do agrado de todos os participantes, apesar de por motivos de segurança, a organização ter eliminado a parte mais perigosa, fazendo o percurso passar por uma alternativa em asfalto.',
      },
      { type: 'h', text: 'Programa' },
      {
        type: 'facts',
        items: [
          ['07/05/2016', '17h00 / 22h00 — Levantamento de dorsais e brindes'],
          ['08/05/2016', '07h30 / 09h15 — Levantamento de dorsais e brindes · 09h15 — Concentração · 09h30 — Partida · 12h30 — Início de almoço'],
          [
            'Prémios',
            'Masculinos: três primeiros classificados de cada escalão (Juniores, Elites, Veteranos A, B e C) e três primeiros da geral; oferta de inscrição na prova de 2017 ao primeiro classificado. Femininos: três primeiras classificadas; oferta de inscrição na prova de 2017 à primeira classificada.',
          ],
          ['Inscrições', 'Homens — 10 euros · Senhoras — 7,50 euros · Almoço — 5 euros · Acompanhantes — 7 euros'],
        ],
      },
    ],
    results: [
      { label: 'Classificação e fotos (Lobos da Serra)', href: lobos(15) },
      { label: 'Regulamento 2016', href: '/docs/btt/regulamento-2016.pdf' },
    ],
  },
  {
    year: '2015',
    name: '6º Raid BTT Rota das Cortelhas',
    date: '3 de Maio de 2015',
    stats: ['150 betetistas', '36 km'],
    photo: '/img/btt/2015.webp',
    poster: '/img/btt/2015-cartaz.webp',
    body: [
      { type: 'p', text: 'Foram 150 os Betetistas que se apresentaram para mais uma Rota das Cortelhas, desta vez realizada um pouco mais tarde, dia 3 de Maio.' },
      {
        type: 'p',
        text: 'A chuva que caiu durante a prova e nos dias anteriores acrescentou alguma dificuldade aos participantes nesta 6ª edição, num percurso um pouco mais rolante, com menos quilómetros (36 km) e menos altimetria.',
      },
      { type: 'p', text: 'Esperamos ter agradado a todos os presentes e no próximo ano contamos novamente convosco.' },
    ],
    results: [{ label: 'Classificação e fotos (Lobos da Serra)', href: lobos(14) }],
  },
  {
    year: '2014',
    name: '5º Raid BTT Rota das Cortelhas',
    date: '6 de Abril de 2014',
    stats: ['≈ 130 betetistas', '42 km'],
    photo: '/img/btt/2014.webp',
    poster: '/img/btt/2014-cartaz.webp',
    body: [
      {
        type: 'p',
        text: 'Realizou-se no passado dia 6 de Abril mais uma edição da Rota das Cortelhas em BTT. Com um percurso idêntico ao ano passado, foram cerca de 130 os Bttistas que alinharam à partida.',
      },
      {
        type: 'p',
        text: 'O terreno bastante escorregadio, uma altimetria alta e percurso com alguma pedra, foram as dificuldades que todos tiveram que enfrentar para completar os 42km que totalizaram o percurso, numa soalheira manhã de BTT e de puro convívio.',
      },
      { type: 'p', text: 'Obrigado pela vossa participação e parabéns aos vencedores.' },
      { type: 'img', src: '/img/btt/altimetria-2014.webp', alt: 'Perfil de altimetria do percurso de 2014', caption: 'Altimetria 2014' },
    ],
    results: [{ label: 'Classificação e fotos (Lobos da Serra)', href: lobos(12) }],
  },
  {
    year: '2013',
    name: '4º Raid BTT Rota das Cortelhas',
    date: '2013',
    stats: ['150 bttistas', '40 km'],
    photo: '/img/btt/2013.webp',
    poster: '/img/btt/2013-cartaz.webp',
    body: [
      {
        type: 'p',
        text: 'Mais uma edição da Rota das Cortelhas em BTT, num Raid de 40km, homologada na vertente de prova aberta e contou com uma participação de 150 Bttistas.',
      },
      { type: 'p', text: 'A todos quantos contribuíram para a organização deste evento o nosso muito obrigado, em especial aos Bombeiros Voluntários de Condeixa-a-Nova.' },
      { type: 'p', text: 'Obrigado a todos os participantes e muitos parabéns aos vencedores.' },
    ],
    results: [
      { label: 'Classificações gerais 2013', href: '/docs/btt/classificacao-2013.pdf' },
      { label: 'Programa 2013', href: '/docs/btt/programa-2013.pdf' },
      { label: 'Regulamento 2013', href: '/docs/btt/regulamento-2013.pdf' },
    ],
    photos: [{ label: 'Fotos no Facebook', href: 'http://www.facebook.com/media/set/?set=a.508818479180599.1073741825.100001573547519&type=1' }],
  },
  {
    year: '2012',
    name: 'Maratona Rota das Cortelhas 2012',
    date: '22 de Abril de 2012',
    stats: ['Maratona 60 km', 'Meia Maratona 30 km'],
    photo: '/img/btt/2012.webp',
    poster: '/img/btt/2012-cartaz.webp',
    body: [
      { type: 'p', text: 'Foi no dia 22 de Abril que se realizou mais uma edição da Rota das Cortelhas em BTT.' },
      {
        type: 'p',
        text: 'Neste ano passou a denominar-se de Maratona Rota das Cortelhas e contou com duas provas, a Maratona de 60 km e Meia Maratona de 30 km, homologada na vertente de prova aberta.',
      },
      { type: 'p', text: 'Também, pela primeira vez foram atribuídos prémios por escalões aos participantes masculinos.' },
      { type: 'p', text: 'A todos quantos contribuíram para a organização deste evento o nosso muito obrigado, em especial aos Bombeiros Voluntários de Condeixa-a-Nova.' },
      { type: 'p', text: 'Obrigado a todos os participantes e muitos parabéns aos vencedores.' },
      { type: 'img', src: '/img/btt/altimetria-60km.webp', alt: 'Altimetria da Maratona de 60 km', caption: 'Altimetria — Maratona 60 km' },
      { type: 'img', src: '/img/btt/altimetria-30km.webp', alt: 'Altimetria da Meia Maratona de 30 km', caption: 'Altimetria — Meia Maratona 30 km' },
    ],
    results: [
      { label: 'Classificação geral — Maratona 60 km', href: '/docs/btt/classificacao-2012-maratona-60km.pdf' },
      { label: 'Classificação geral — Meia Maratona 30 km', href: '/docs/btt/classificacao-2012-meia-maratona-30km.pdf' },
      { label: 'Prémios atribuídos', href: '/docs/btt/premiados-2012.pdf' },
      { label: 'Regulamento', href: '/docs/btt/regulamento.pdf' },
      { label: 'Declaração para menores', href: '/docs/btt/declaracao-menores.pdf' },
    ],
  },
  {
    year: '2011',
    name: 'II Rota das Cortelhas',
    date: '10 de Abril de 2011',
    stats: ['25 km e 50 km'],
    photo: '/img/btt/2011.webp',
    poster: '/img/btt/2011-cartaz.webp',
    body: [
      {
        type: 'p',
        text: 'A ADRLoureiro vai pelo 2º ano consecutivo organizar o Raid BTT Rota das Cortelhas no dia 10 de Abril. Este ano a prova irá sofrer algumas alterações, desde logo a divisão da prova em duas maratonas, uma com cerca de 50 km para os mais atrevidos e a outra com cerca de 25km.',
      },
      { type: 'p', text: 'Decorreu no dia 10 de Abril mais uma edição da Rota das Cortelhas.' },
      {
        type: 'p',
        text: 'Este ano o raid foi dividido em duas provas, de 25km e de 50km. Os primeiros 25km foram comuns às duas provas, obrigando os concorrentes dos 50km a fazer uma passagem pela meta para depois entrar num percurso diferente até completar os 50km.',
      },
      {
        type: 'p',
        text: 'A todos quantos contribuíram para a organização deste evento o nosso muito obrigado, em especial aos Bombeiros Voluntários de Condeixa-a-Nova e Sapadores de Coimbra.',
      },
      { type: 'p', text: 'Obrigado a todos os participantes, muitos parabéns aos vencedores.' },
      { type: 'h', text: 'Altimetria' },
      {
        type: 'facts',
        items: [
          ['50 km', 'Diferença de altitudes: 168 m (de 132 m a 300 m) · Subida acumulada 1.096 m · Descida acumulada 1.092 m'],
          ['25 km', 'Diferença de altitudes: 132 m (de 132 m a 264 m) · Subida acumulada 506 m · Descida acumulada 508 m'],
        ],
      },
      { type: 'img', src: '/img/btt/altimetria-2011-50km.webp', alt: 'Altimetria do percurso de 50 km', caption: 'Altimetria 50 km' },
      { type: 'img', src: '/img/btt/altimetria-2011-25km.webp', alt: 'Altimetria do percurso de 25 km', caption: 'Altimetria 25 km' },
    ],
    results: [
      { label: 'Classificação 2011', href: '/docs/btt/classificacao-2011.pdf' },
      { label: 'Programa 2011', href: '/docs/btt/programa-2011.pdf' },
      { label: 'Regulamento 2011', href: '/docs/btt/regulamento-2011.pdf' },
    ],
  },
  {
    year: '2010',
    name: '1º Raid BTT Rota das Cortelhas',
    date: '11 de Abril de 2010',
    stats: ['95 betetistas', '40 km'],
    photo: '/img/btt/2010.webp',
    body: [
      {
        type: 'p',
        text: 'Pela primeira vez vai ser realizado o raid, Rota das Cortelhas em BTT e esperemos que seja mesmo a primeira de muitas, nos trilhos da zona do Loureiro que são simplesmente espectaculares para a prática e desenvolvimento da modalidade.',
      },
      {
        type: 'p',
        text: 'O evento vai-se realizar a 11-04-2010 com o secretariado a funcionar entre as 7h30 e 9h20. A concentração será junto ao polidesportivo da ADR Loureiro, com partida às 9h30 para um percurso único de 40km. Os concorrentes podem contar com um trajecto sinuoso mas perfeitamente convidativo a qualquer praticante.',
      },
      {
        type: 'p',
        text: 'As inscrições serão de 10€ para os Homens e 7.5€ para as Senhoras, com mais 5€ para quem quiser almoço. Quanto a acompanhantes pagarão também 5€ para almoçar. Está incluído o normal destas andanças, ou seja, abastecimentos, dorsal, brindes, seguro, banhos, local para lavagem da bike e muita simpatia.',
      },
      { type: 'h', text: 'Como correu' },
      {
        type: 'p',
        text: 'Decorreu no dia 11 de Abril o Iº Raid BTT Rota das Cortelhas, uma prova que contou com a presença de 95 betetistas que percorreram os caminhos em redor do Loureiro, numa manhã divertida e com muito sol. Dos 95 betetistas, terminaram a prova 76, sendo 73 Homens e 3 Senhoras.',
      },
      { type: 'p', text: 'A partida foi dada do Largo da Rua, com muitos Loureirenses a assistir às primeiras pedaladas.' },
      {
        type: 'p',
        text: 'A organização contou com o apoio de cerca de 50 pessoas, umas fazendo segurança nas zonas de asfalto onde passou a prova e outras na preparação das refeições, garantindo a satisfação de todos os participantes e mostrando que o Loureiro sabe receber bem as pessoas que nos visitam.',
      },
    ],
    results: [
      { label: 'Classificação 2010', href: '/docs/btt/classificacao-2010.pdf' },
      { label: 'Lista de inscritos', href: '/docs/btt/inscritos-2010.pdf' },
    ],
    galleries: ['btt-2010-partida', 'btt-2010-percurso', 'btt-2010-percurso-2'],
  },
];

export const resistencia = {
  name: '3H Resistência ADR Loureiro',
  date: '17 de Novembro',
  photo: '/img/btt/3h-resistencia.webp',
  poster: '/img/btt/3h-resistencia-cartaz.webp',
  body: [
    { type: 'p', text: 'Teve lugar no dia 17 de Novembro a 1ª prova de resistência em BTT, denominada de “3H Resistência ADR Loureiro”.' },
    {
      type: 'p',
      text: 'Com 62 dorsais atribuídos, a prova decorreu entre as 14 e as 17 horas, num percurso com 9,5 km e muita lama o que tornou a prova difícil.',
    },
    {
      type: 'p',
      text: 'A prova serviu também para encerramento de época e gala de entrega de prémios da VITALIS / DIÁRIO DE COIMBRA OPEN XCM CUP.',
    },
    { type: 'img', src: '/img/btt/3h-resistencia.webp', alt: 'Bruno Pereira no final da prova', caption: 'Satisfação final — Bruno Pereira, Castro BTT Mousinho Vale de Rãs' },
  ] as Block[],
  results: [{ label: 'Classificação 3H Resistência', href: '/docs/btt/classificacao-3h-resistencia.pdf' }],
  photos: [{ label: 'Fotos no Facebook', href: 'http://www.facebook.com/media/set/?set=a.437876462941468.106584.100001573547519&type=1' }],
};
