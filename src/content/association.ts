import type { Page } from './types';

export type BoardBody = { name: string; members: [string, string][] };

/** Board members: the most recent list from the original site. */
export const board: BoardBody[] = [
  {
    name: 'Direcção',
    members: [
      ['Presidente', 'José Adelino dos Reis Vicente'],
      ['Vice-Presidente', 'Natércia Catarina Domingues Ferreira'],
      ['Secretário', 'Rodrigo Emanuel Amado Ferreira'],
      ['2º Secretário', 'Cláudia Isabel Gamboa de Oliveira'],
      ['Tesoureiro', 'Marco Paulo Amado Ferreira'],
      ['Vogal', 'Fernando Paulo Rodrigues Amado'],
      ['Vogal', 'Joana Sofia Almeida Silva'],
      ['Vogal', 'Cátia Albuquerque'],
    ],
  },
  {
    name: 'Assembleia Geral',
    members: [
      ['Presidente', 'Narcindo Rodrigues Cunha'],
      ['1º Secretário', 'Milene Luisa Frutuoso China de Oliveira'],
      ['2º Secretário', 'Paulo Ricardo Laranjeira Silva'],
    ],
  },
  {
    name: 'Conselho Fiscal',
    members: [
      ['Presidente', 'Sérgio Miguel Ferreira Rodrigues'],
      ['Secretário', 'Susana Raquel Amado Simões'],
      ['Vogal', 'João Luís da Gama Amado'],
    ],
  },
];

/** The earlier list, kept for the record. */
export const previousBoard: BoardBody[] = [
  {
    name: 'Direcção',
    members: [
      ['Presidente', 'José Adelino dos Reis Vicente'],
      ['Vice-Presidente', 'Natércia Catarina Domingues Ferreira'],
      ['Secretário', 'Sérgio Miguel Ferreira Rodrigues'],
      ['2º Secretário', 'Isabel Cristão Correia'],
      ['Tesoureiro', 'Marco Paulo Amado Ferreira'],
      ['Vogal', 'Susana Raquel Amado Simões'],
    ],
  },
  {
    name: 'Assembleia Geral',
    members: [
      ['Presidente', 'Narcindo Rodrigues Cunha'],
      ['1º Secretário', 'Fernando Paulo Rodrigues Amado'],
      ['2º Secretário', 'Milene Luisa Frutuoso China de Oliveira'],
    ],
  },
  {
    name: 'Conselho Fiscal',
    members: [
      ['Presidente', 'Cláudia Isabel Gamboa de Oliveira'],
      ['Secretário', 'Ana Isabel Dias de Oliveira'],
      ['Vogal', 'João Luís da Gama Amado'],
    ],
  },
];

export const facilities: Page[] = [
  {
    slug: 'sede',
    title: 'Sede',
    summary: 'Uma casa em ruínas reconstruída com a ajuda de todos.',
    cover: '/img/headquarters.webp',
    body: [
      { type: 'p', text: 'Pode dizer-se que a A.D.R.L. teve inicio sobre a forma da Comissão de Moradores do Loureiro.' },
      {
        type: 'p',
        text: 'Nessa altura houve grande preocupação em adquirir um espaço próprio para servir a comunidade, o que viria a ser conseguido pouco tempo depois, com a compra de uma casa em ruinas e a sua consequente reconstrução com a ajuda de todos.',
      },
      {
        type: 'p',
        text: 'Alguns anos mais tarde, depois da transição efectuada de comissão de Moradores para a agora denominada Associação Desportiva e Recreativa do Loureiro, esta adquiriu um edificio anexo, também em ruinas e reconstruiu-o, alargando assim o património.',
      },
      { type: 'img', src: '/img/headquarters.webp', alt: 'Edifício da sede da ADR Loureiro' },
    ],
  },
  {
    slug: 'parque-desportivo',
    title: 'Parque Desportivo',
    summary: 'Campo de futebol de 11, polidesportivo, balneários e casa de apoio.',
    cover: '/img/sports-park.webp',
    body: [
      {
        type: 'p',
        text: 'A Associação Desportiva e Recreativa do Loureiro é proprietária de um espaço destinado à prática desportiva, com um campo de futebol de 11 e um polidesportivo descoberto destinado à prática de diversas modalidades desportivas como sejam: futebol de 5; ténis; andebol de 7; etc.',
      },
      { type: 'p', text: 'A área contempla também uma infra-estrutura indispensável de balneários e uma casa de apoio.' },
      { type: 'img', src: '/img/sports-park.webp', alt: 'Polidesportivo da ADR Loureiro' },
    ],
  },
];
