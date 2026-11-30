import type { Page } from './types';

// Past activities, newest first. Each one was a page (or several) on the original site.
export const activities: Page[] = [
  {
    slug: '35-anos-da-adrl',
    title: '35 Anos da ADRL',
    date: '2015',
    summary: 'A Associação celebrou 35 anos (1980–2015).',
    cover: '/img/anniversary-35-years.webp',
    body: [{ type: 'img', src: '/img/anniversary-35-years.webp', alt: 'ADR Loureiro — 35 anos, 1980–2015', wide: true }],
  },
  {
    slug: '30-aniversario-da-adrl',
    title: '30º Aniversário da ADRL',
    date: '2010',
    summary: 'Jantar comemorativo e caminhada em redor do Loureiro, a 13 e 14 de Novembro de 2010.',
    cover: '/img/anniversary-30-years.webp',
    body: [
      { type: 'p', text: 'O 30º aniversário da ADRLoureiro foi comemorado nos dias 13 e 14 de Novembro de 2010, com a 2ª Caminhada no dia 14 de Novembro.' },
      {
        type: 'facts',
        items: [
          ['Sábado, 13', '20h30 — Jantar comemorativo e retrospectiva das actividades da Associação'],
          ['Domingo, 14', '10h00 — Caminhada em redor do Loureiro'],
        ],
      },
      { type: 'img', src: '/img/anniversary-30-years.webp', alt: 'Cartaz do 30º aniversário da ADR Loureiro, 13 e 14 de Novembro' },
    ],
  },
  {
    slug: 'aniversario-da-adrl-2006',
    title: 'Aniversário da ADRL — 2006',
    date: '2006',
    summary: 'A festa de aniversário da Associação, a 18 e 19 de Novembro de 2006.',
    body: [{ type: 'gallery', id: 'adrl-anniversary', title: 'Aniversário da ADRL' }],
  },
  {
    slug: 'petanca',
    title: '1º Campeonato de Petanca do Loureiro',
    date: '2013',
    summary: 'O 1º Campeonato de Petanca do Loureiro juntou 12 equipas no campo de futebol da ADRL.',
    body: [
      { type: 'p', text: 'Decorreu no passado dia 3 de Agosto o 1º Campeonato de Petanca do Loureiro.' },
      {
        type: 'p',
        text: 'Com uma organização conjunta da ADRLoureiro e comissão de festas em honra de Nossa Senhora das Neves 2013, este campeonato decorreu durante todo o dia, no campo de futebol da ADRL e contou com a presença de 12 equipas.',
      },
      { type: 'p', text: 'Obrigado a todos os participantes e parabéns aos vencedores.' },
    ],
  },
  {
    slug: 'campeonato-de-petanca-2011',
    title: 'Campeonato de Petanca “Doublettes” 2011',
    date: '2011',
    summary: 'Campeonato de petanca por equipas, Loureiro – Cernache – Coimbra, a 31 de Julho de 2011.',
    body: [{ type: 'img', src: '/img/petanque-2011-poster.webp', alt: 'Cartaz do Campeonato de Petanca “Doublettes”, 31 de Julho de 2011' }],
  },
  {
    slug: 'campeonato-de-petanque-2010',
    title: 'Campeonato de “Petanque” Doublettes 2010',
    date: '2010',
    summary: 'Campeonato de petanque por equipas, Loureiro – Cernache – Coimbra, a 7 de Agosto de 2010.',
    body: [{ type: 'img', src: '/img/petanque-2011.webp', alt: 'Cartaz do Campeonato de Petanque “Doublettes”, 7 de Agosto de 2010' }],
  },
  {
    slug: 'feira-de-gastronomia-2012',
    title: 'V Feira de Gastronomia de Cernache',
    date: '2012',
    summary: 'A ADRL na V Feira de Gastronomia, Artesanato e Produtos Típicos de Cernache, a 1 e 2 de Setembro de 2012.',
    body: [
      { type: 'p', text: 'Mais uma vez a Associação Desportiva e Recreativa do Loureiro vai marcar presença na V Feira de Gastronomia de Cernache servindo a melhor gastronomia da região.' },
      { type: 'img', src: '/img/cernache-food-fair-5th.webp', alt: 'Cartaz da V Feira de Gastronomia de Cernache' },
    ],
  },
  {
    slug: 'feira-de-gastronomia-2010',
    title: '3ª Feira de Gastronomia de Cernache',
    date: '2010',
    summary: 'Uma tenda a servir a melhor gastronomia da região e a exposição de brinquedos populares no Museu do Moinho.',
    body: [
      { type: 'p', text: 'Decorreu no passado fim-de-semana 11 e 12 de Setembro a 3ª edição da Feira de Gastronomia de Cernache.' },
      {
        type: 'p',
        text: 'Como não podia deixar de ser, também a Associação Desportiva e Recreativa do Loureiro esteve presente com uma tenda a servir a melhor gastronomia da região.',
      },
      { type: 'p', text: 'No Museu do Moinho esteve patente a exposição de BRINQUEDOS POPULARES da nossa Associação.' },
      {
        type: 'p',
        text: 'A animação esteve a cargo dos Ranchos Folclóricos da freguesia, Rancho Folclórico e Etnográfico Moleirinhas de Casconha, Rancho Típico de Vila Nova e o grupo folclórico “Os Camponeses de Vila Nova”.',
      },
      { type: 'p', text: 'Uma boa iniciativa da Junta de Freguesia de Cernache, que já faz parte do calendário das actividades anuais.' },
      { type: 'img', src: '/img/cernache-food-fair-2010.webp', alt: 'Tenda da ADR Loureiro na Feira de Gastronomia de 2010' },
    ],
  },
  {
    slug: 'feira-de-gastronomia-2009',
    title: 'IIª Feira de Gastronomia de Cernache',
    date: '2009',
    summary: 'A IIª Feira de Gastronomia, Artesanato e Produtos Típicos da freguesia de Cernache.',
    body: [
      {
        type: 'p',
        text: 'Decorreu no passado fim-de-semana, 12 e 13 de Setembro, a IIª feira de gastronomia, artesanato e produtos típicos da freguesia de Cernache.',
      },
      {
        type: 'p',
        text: 'Como não podia deixar de ser, também a Associação Desportiva e Recreativa do Loureiro esteve presente com uma tenda a servir a melhor gastronomia da região.',
      },
      {
        type: 'p',
        text: 'A animação esteve a cargo do Rancho Folclórico de Meãs do Campo e do Rancho Folclórico e Etnográfico Moleirinhas de Casconha, que recriou, à noite um serão na eira, com a tradicional descamisada.',
      },
      {
        type: 'p',
        text: 'O grupo Gente D’Alma Portuguesa deu mais música ao recinto e a festa continuou pela noite dentro, com uma discoteca ao ar livre a fazer as maravilhas dos mais novos.',
      },
      {
        type: 'p',
        text: 'Actuaram também o Rancho Típico de Vila Nova e o grupo folclórico “Os Camponeses de Vila Nova” assim como um grupo musical da terra, os Double.',
      },
      { type: 'img', src: '/img/cernache-food-fair-1.webp', alt: 'Equipa da ADR Loureiro na tenda da feira' },
      { type: 'img', src: '/img/cernache-food-fair-2.webp', alt: 'Equipa da ADR Loureiro na tenda da feira' },
    ],
  },
  {
    slug: 'festa-de-natal-2011',
    title: 'Festa de Natal 2011',
    date: '2011',
    summary: 'O grupo de teatro do Loureiro trouxe as peças “Natal no país dos Sonhos” e “Manobras de TDT”.',
    body: [{ type: 'img', src: '/img/christmas-2011.webp', alt: 'Cartaz da Festa de Natal 2011' }],
  },
  {
    slug: 'festa-de-natal-2009',
    title: 'Festa de Natal 2009',
    date: '2009',
    summary: 'O grupo de teatro do Loureiro trouxe as peças “O Capuchinho Vermelho e o segredo de família” e “Os Ídolos do Rural”.',
    body: [{ type: 'img', src: '/img/christmas-2009.webp', alt: 'Cartaz da Festa de Natal 2009' }],
  },
  {
    slug: 'festa-de-natal-2008',
    title: 'Festa de Natal 2008',
    date: '2008',
    summary: 'A festa de Natal da Associação, no dia de Natal de 2008.',
    body: [{ type: 'gallery', id: 'christmas', title: 'Festa de Natal 2008' }],
  },
  {
    slug: 'festa-de-natal-2007',
    title: 'Festa de Natal 2007',
    date: '2007',
    summary: 'Teatro com “A Pimpinela” e “O Pai Natal foi de Férias”, e prendas para as crianças.',
    body: [
      {
        type: 'p',
        text: 'Decorreu no dia 25 de Dezembro mais uma grande festa de Natal da ADR Loureiro, com a actuação do grupo de Teatro do Loureiro com a peça “A Pimpinela” e “O Pai Natal foi de Férias”.',
      },
      { type: 'p', text: 'No final houve a entrega de prendas a todas as crianças com menos de 10 anos.' },
    ],
  },
  {
    slug: 'caminhada-da-invebora',
    title: '1ª Caminhada da Invêbora',
    date: '2010',
    summary: 'Cerca de 7 km de caminhos rurais em redor do Loureiro, até ao almoço campal da Romaria da Invêbora.',
    cover: '/galleries/walk-2010/003.webp',
    body: [
      { type: 'p', text: 'No passado dia 13 de Junho realizou-se a Iª caminhada em redor do Loureiro, integrada na Romaria da Invêbora.' },
      {
        type: 'p',
        text: 'Foram cerca de 7 quilómetros de caminhos rurais, percorridos com muita alegria e confraternização, com o final na Invêbora a tempo de desfrutar do almoço campal.',
      },
      { type: 'p', text: '2ª Caminhada no dia 14 de Novembro, por altura das comemorações do 30º aniversário da ADRLoureiro.' },
      { type: 'gallery', id: 'walk-2010', title: 'Fotos da 1ª caminhada' },
      { type: 'gallery', id: 'walk-2010-2', title: 'Novas fotos da 1ª caminhada' },
    ],
  },
  {
    slug: 'recolha-de-oleo',
    title: 'Recolha de Óleo Alimentar Usado',
    date: '2010',
    summary: 'Entregue o seu óleo alimentar usado na A.D.R. Loureiro: vira biodiesel e um donativo para a AMI.',
    cover: '/img/cooking-oil-collection.webp',
    body: [
      { type: 'h', text: 'A importância de não deitar fora o seu óleo alimentar usado' },
      { type: 'p', text: 'Talvez não saiba, mas o óleo alimentar que já não serve para si pode ainda ajudar muita gente. Por isso é importante que pense bem antes de o deitar fora.' },
      {
        type: 'p',
        text: 'Até hoje, o principal destino dos óleos usados em Portugal tem sido o despejo na rede de esgotos e este é um dos maiores erros que se pode cometer.',
      },
      {
        type: 'p',
        text: 'Quando lançados nas redes de drenagem de águas residuais os óleos poluem e obstruem os filtros existentes nas ETAR’s, tornando-se assim um grande obstáculo ao seu bom funcionamento.',
      },
      {
        type: 'p',
        text: 'Ao aderir ao projecto de Recolha de Óleos Alimentares Usados não só evita a poluição da água como está a transformar o Óleo em Biodiesel, uma fonte renovável de energia que diminui as emissões de CO2.',
      },
      { type: 'p', text: 'Além disso, cada litro de óleo será transformado num donativo para ajudar a AMI na luta contra a exclusão social em Portugal.' },
      { type: 'p', text: 'Adira ao Projecto. Entregue o seu Óleo Alimentar Usado na A.D.R. Loureiro.' },
      { type: 'img', src: '/img/cooking-oil-collection.webp', alt: 'Folheto do projecto de recolha de óleo alimentar usado' },
    ],
  },
  {
    slug: 'rvcc',
    title: 'Reconhecimento, Validação e Certificação de Competências',
    date: '2008',
    summary: '27 adultos certificados com o 9º ano na escola do Loureiro, e 5 com o 12º ano em 2010.',
    cover: '/galleries/rvcc/002.webp',
    body: [
      {
        type: 'p',
        text: 'Hoje, dia 13 de Março de 2008, foi sem dúvida um dia importante para todos aqueles que frequentaram o Processo de Reconhecimento, Validação e Certificação de Competências na escola do Loureiro.',
      },
      { type: 'p', text: 'Foi o dia em que puderam ver reconhecidas oficialmente as suas competências com a atribuição de um certificado de equivalências ao 9º ano de escolaridade.' },
      {
        type: 'p',
        text: 'Este processo que teve início em Junho de 2007, fruto de um protocolo celebrado entre a Escola Profissional e Tecnológica do Sicó e a Associação Desportiva e Recreativa do Loureiro, contou com a presença inicial de 36 candidatos, a grande maioria residentes no Loureiro, mas também alguns de Telhadela, Torre de Bera e Lousã.',
      },
      {
        type: 'p',
        text: 'Dos 36 candidatos foram constituídos dois grupos de 18 cada e conseguiram chegar ao fim 27, 11 de um grupo e 16 do outro, sendo atribuída a validação de competências a todos que chegaram ao final do Processo.',
      },
      {
        type: 'p',
        text: 'No dia 16 de Julho de 2010, realizou-se a sessão de júri para os candidatos ao 12º ano, tendo sido validadas as competências ao nível secundário dos 5 candidatos que se apresentaram a júri.',
      },
      { type: 'gallery', id: 'rvcc', title: 'Dia da apresentação final' },
    ],
  },
  {
    slug: 'contrato-programa',
    title: 'Assinatura do Contrato-Programa',
    date: '2009',
    summary: 'Medida 1 — 4ª Fase “Saúde e Segurança nas Instalações Desportivas”.',
    cover: '/galleries/idp-contract/002.webp',
    body: [
      { type: 'h', text: 'Medida 1 — 4ª Fase “Saúde e Segurança nas Instalações Desportivas”' },
      { type: 'p', text: 'A cerimónia decorreu no Governo Civil da Guarda, no dia 6 de Julho de 2009.' },
      {
        type: 'p',
        text: 'A Medida 1 — Saúde e Segurança nas Instalações Desportivas, promovida pela Secretaria de Estado da Juventude e do Desporto e operacionalizada pelo Instituto do Desporto de Portugal, IP, tem como prioridade a Saúde e a Segurança dos praticantes desportivos e destina-se a apoiar a realização de obras de beneficiação nas instalações de apoio dos clubes e associações desportivas.',
      },
      {
        type: 'p',
        text: 'No âmbito desta 4ª fase, foram apoiados vários Clubes/Associações Desportivas na região Centro, entre os quais a Associação Desportiva e Recreativa do Loureiro.',
      },
      { type: 'gallery', id: 'idp-contract', title: 'A cerimónia' },
    ],
  },
  {
    slug: 'campeonato-de-sueca',
    title: 'Torneio de Sueca',
    date: '2009',
    summary: 'Torneio e campeonato de sueca no Loureiro, a 14 de Novembro de 2009.',
    cover: '/img/sueca-tournament-2009.webp',
    body: [{ type: 'img', src: '/img/sueca-tournament-2009.webp', alt: 'Cartaz do Torneio de Sueca do Loureiro, 14 de Novembro de 2009' }],
  },
  {
    slug: 'paintball',
    title: 'Paintball na Aldeia Abandonada',
    date: '2009',
    summary: 'Domingo, 19 de Julho de 2009, na Invêbora, a 1 km do Loureiro.',
    cover: '/galleries/paintball/002.webp',
    body: [
      { type: 'h', text: 'Dia 19 de Julho de 2009 (Domingo)' },
      {
        type: 'p',
        text: 'Na Invêbora a 1Km do Loureiro, desfrutamos do cenário da Aldeia Abandonada com cerca de 10 casas abandonadas, esta aldeia tipicamente serrana é o ambiente ideal para a prática de paintball para jogadores experientes.',
      },
      {
        type: 'facts',
        items: [
          ['Preço', '18 Euros por pessoa / 200 bolas'],
          ['Inclui', 'Marcador Semi-automático, Máscara, Protecção de pescoço, Protecção de peito, Sweat-Shirt e 200 bolas'],
          ['Encontro', '9.30 horas na Invêbora'],
          ['Inscrições', 'Junto da Associação. Inscrições condicionadas ao mínimo de 16 participantes.'],
        ],
      },
      { type: 'gallery', id: 'paintball', title: 'Paintball' },
    ],
  },
  {
    slug: 'futebol-5',
    title: 'Torneio Relâmpago de Futebol 5',
    date: '2009',
    summary: 'Dias 30 e 31 de Maio de 2009, no Parque Desportivo da A.D.R.L.',
    body: [
      {
        type: 'facts',
        items: [
          ['Datas', 'Dias 30 e 31 de Maio 2009'],
          ['Local', 'Parque Desportivo da A.D.R.L.'],
          ['Prémios', '1º Classificado 250 euros · 2º Classificado 125 euros · Restantes equipas Troféus'],
          ['Preço', '80 € + 20 € de Caução'],
          ['Sorteio', 'Dia 29/05/09 às 22h00 na sede da A.D.R.L.'],
          ['Organização', 'Comissão Festas Nª Sª das Neves 2009 e A.D.R. Loureiro'],
        ],
      },
    ],
  },
  {
    slug: 'torneio-de-futebol-5-2007',
    title: 'Torneio de Futebol 5 — 2007',
    date: '2007',
    summary: 'O torneio de futebol de 5 no Parque Desportivo da ADRL, em Junho de 2007.',
    body: [{ type: 'gallery', id: 'five-a-side', title: 'Torneio de Futebol 5' }],
  },
  {
    slug: 'loureiro-activo',
    title: 'Loureiro Activo — Com Saúde 2008',
    date: '2008',
    summary: '110 pessoas fizeram controlo gratuito da tensão arterial, glicemia e índice de massa corporal.',
    cover: '/galleries/loureiro-activo/003.webp',
    body: [
      {
        type: 'p',
        text: 'Inserido no 14º Aniversário da Feira/Mercado do Loureiro a Associação Desportiva e Recreativa do Loureiro levou a efeito, no passado dia 27 de Julho, o projecto “Loureiro Activo — Com Saúde” que consistiu em efectuar a todos os interessados e de forma gratuita o controle de:',
      },
      { type: 'list', items: ['Tensão arterial', 'Glicemia (Diabetes)', 'Índice de Massa Corporal'] },
      { type: 'p', text: 'Durante esta actividade foram atendidas 110 pessoas.' },
      { type: 'img', src: '/img/loureiro-activo-chart-1.webp', alt: 'Gráfico: 110 controles efectuados por faixa etária' },
      { type: 'img', src: '/img/loureiro-activo-chart-2.webp', alt: 'Gráfico: índice de massa corporal por faixa etária' },
      { type: 'img', src: '/img/loureiro-activo-chart-3.webp', alt: 'Gráfico: glicemia por faixa etária' },
      {
        type: 'p',
        text: 'Nesta actividade estiveram envolvidos alguns técnicos de saúde e sócios da ADR do Loureiro, que colaboram gratuitamente há alguns anos nestas actividades.',
      },
      {
        type: 'p',
        text: 'A sua intervenção, para além do controle propriamente dito, consiste em prestar às pessoas toda a informação necessária para obviar alguma situação mais urgente, como infelizmente sempre acontece e, fundamentalmente, encaminhar as pessoas para o seu médico de família com a urgência que cada situação exige.',
      },
      {
        type: 'p',
        text: 'A título de exemplo informamos que, na avaliação da massa corporal constatou-se que 42% das pessoas tinham valores considerados como “saudável”, 45% tinham peso excessivo, 11% tinham valores considerados como obesos e apenas 2% tinham valores considerados como magros.',
      },
      {
        type: 'p',
        text: 'Relativamente à avaliação da Glicemia e T.A. depois de tratados os valores encontrados, as pessoas foram encaminhadas para o seu médico de família desde que a avaliação excedesse os valores tecnicamente recomendados. Estatisticamente, 19% das pessoas tinham valores de glicemia elevados.',
      },
      { type: 'gallery', id: 'loureiro-activo', title: 'Loureiro Activo — Com Saúde' },
    ],
  },
  {
    slug: 'loureiro-activo-2009',
    title: 'Loureiro Activo — Com Saúde 2009',
    date: '2009',
    summary: 'Controlo gratuito da tensão arterial, glicemia e peso no 15º aniversário da Feira/Mercado do Loureiro.',
    body: [{ type: 'img', src: '/img/loureiro-activo-poster.webp', alt: 'Cartaz do Loureiro Activo — Com Saúde, 15º aniversário da Feira/Mercado, 26 de Julho de 2009' }],
  },
  {
    slug: 'coro-misto',
    title: 'Coro Misto da Universidade de Coimbra',
    date: '2007',
    summary: 'Actuação na Capela do Loureiro, a 27 de Outubro, no Périplo pelas Freguesias.',
    body: [
      { type: 'h', text: 'Capela do Loureiro — dia 27 de Outubro' },
      {
        type: 'p',
        text: 'O Coro Misto da Universidade de Coimbra foi fundado em 1956 e é um dos sete organismos autónomos da Associação Académica de Coimbra.',
      },
      {
        type: 'p',
        text: 'Trata-se do coro misto, em actividade, mais antigo da Academia e teve como primeiro director artístico o Prof. Raposo Marques, sendo também de destacar o trabalho do Maestro Adelino Martins, director artístico durante 25 anos.',
      },
      { type: 'p', text: 'Actualmente o coro conta com cerca de 70 elementos, estudantes nas diversas Faculdades e Institutos Superiores da cidade.' },
      {
        type: 'p',
        text: 'No passado dia 27 de Outubro actuou na Capela do Loureiro, integrado no programa Périplo pelas Freguesias da Câmara Municipal de Coimbra.',
      },
    ],
  },
  {
    slug: 'dia-da-crianca',
    title: 'Dia da Criança',
    date: '2008',
    summary: 'Uma manhã cheia de alegria e animação para as crianças da nossa terra.',
    cover: '/galleries/childrens-day/002.webp',
    body: [
      { type: 'p', text: 'Vem comemorar connosco mais um Dia da Criança! Próximo domingo, dia 15, a partir das 9h na ADR Loureiro.' },
      { type: 'gallery', id: 'childrens-day', title: 'Dia da Criança' },
    ],
  },
  {
    slug: 'festa-sao-sebastiao',
    title: 'Festa em honra do Mártir S. Sebastião',
    date: '2011',
    summary: 'Programa das festas do Loureiro em honra de S. Sebastião.',
    cover: '/img/sao-sebastiao-festival.webp',
    body: [{ type: 'img', src: '/img/sao-sebastiao-festival.webp', alt: 'Programa da festa em honra do Mártir S. Sebastião, Loureiro' }],
  },
  {
    slug: 'maratona-btt-cidade-de-coimbra-2014',
    title: 'II Maratona BTT Cidade de Coimbra',
    date: '2014',
    summary: 'Prova de BTT da região divulgada pela ADRL e pelos Lobos da Serra.',
    body: [{ type: 'img', src: '/img/coimbra-mtb-marathon-2014.webp', alt: 'Cartaz da II Maratona BTT Cidade de Coimbra, 11 de Maio de 2014' }],
  },
  {
    slug: 'maratona-btt-cidade-de-coimbra-2013',
    title: 'Maratona BTT Cidade de Coimbra',
    date: '2013',
    summary: '1ª prova da Taça Regional do Centro XCM, com o apoio da ADRL.',
    body: [{ type: 'img', src: '/img/coimbra-mtb-marathon-2013.webp', alt: 'Cartaz da Maratona BTT Cidade de Coimbra, 24 de Março de 2013' }],
  },
];
