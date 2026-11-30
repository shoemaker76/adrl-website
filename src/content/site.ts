export const site = {
  name: 'Associação Desportiva e Recreativa do Loureiro',
  short: 'A.D.R. Loureiro',
  founded: '13 de Outubro de 1980',
  address: ['Rua Canto da Rua — Loureiro', '3040-787 Cernache'],
  // No email or phone here on purpose: visitors write through the contact form,
  // so the association's address never appears in the site or its code.
  facebook: 'https://www.facebook.com/loureiro.adr',
  // Location of the association, from the pin shared on Google Maps
  map: {
    lat: 40.132321,
    lng: -8.430573,
    url: 'https://www.google.com/maps/search/?api=1&query=40.132321,-8.430573',
  },
};

export const links = [
  { label: 'Junta de Freguesia de Cernache', href: 'http://www.freguesiadecernache.eu/' },
  { label: 'Câmara Municipal de Coimbra', href: 'https://www.cm-coimbra.pt' },
  { label: 'Instituto Português do Desporto e Juventude', href: 'https://ipdj.gov.pt' },
  { label: 'Fundação INATEL', href: 'https://www.inatel.pt' },
  { label: 'Lobos da Serra — Equipa de BTT e Trail da ADR Loureiro', href: 'http://www.lobosdaserra.pt' },
];

/** About text from the original home page. */
export const about = [
  'A Associação Desportiva e Recreativa do Loureiro foi fundada em 13 de Outubro de 1980, com publicação em Diário da República III-SÉRIE-Nº263-13-11-1980 e conta actualmente com cerca de 300 sócios.',
  'As suas acções dirigem-se não só aos seus sócios, mas também a toda a comunidade.',
  'É uma Associação com sede e estatutos próprios e tem como principais objectivos promover a cultura dos seus sócios; preservar, defender e valorizar o património na região; estabelecer a sã convivência entre os seus vários sócios; captar, iniciar e formar a juventude, nomeadamente no âmbito das actividades que leva a cabo.',
];

export const location =
  'A ADRL fica localizada no lugar do Loureiro, no extremo serrano da freguesia de Cernache a cerca de 12 km da Cidade de Coimbra, entre a Freguesia de Vila Seca (Casal dos Balaus e Alcouce) a Freguesia de Almalaguês (Monte de Bera) e a freguesia de Assafarge (Abrunheira e Vale Cântaro).';

/** Milestones drawn from the original site's pages. */
export const timeline: { year: string; text: string; to?: string }[] = [
  { year: '1980', text: 'Fundação da Associação, a 13 de Outubro, a partir da Comissão de Moradores do Loureiro.', to: '/patrimonio#sede' },
  { year: '2007', text: 'Início do processo RVCC na escola do Loureiro, em protocolo com a Escola Profissional e Tecnológica do Sicó.', to: '/memorias/rvcc' },
  { year: '2009', text: 'Assinatura do Contrato-Programa “Saúde e Segurança nas Instalações Desportivas”.', to: '/memorias/contrato-programa' },
  { year: '2010', text: 'Iª Rota das Cortelhas em BTT e 1ª Caminhada da Invêbora. 30º aniversário da ADRL.', to: '/memorias/rota-das-cortelhas-2010' },
  { year: '2013', text: '1º Campeonato de Petanca do Loureiro.', to: '/memorias/petanca' },
  { year: '2015', text: '35 anos da Associação.', to: '/memorias/35-anos-da-adrl' },
  { year: '2018', text: '9ª edição da Rota das Cortelhas, com 120 betetistas.', to: '/memorias/rota-das-cortelhas-2018' },
];
