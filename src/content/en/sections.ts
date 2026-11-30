import type { Translation } from '../types';

// English versions of src/content/sections.ts, by slug.
export const sectionsEn: Record<string, Translation> = {
  'apoio-a-comunidade': {
    title: 'Community Support',
    summary: 'Keep-fit classes, blood pressure checks and the “Loureiro Activo — Com Saúde” project.',
    body: [
      { type: 'h', text: 'Aims of the section' },
      {
        type: 'list',
        items: [
          'To bring people in the community together.',
          'To raise awareness of the risks of cardiovascular and endocrine diseases.',
          'To screen for health risks.',
        ],
      },
      {
        type: 'links',
        title: 'Memories',
        items: [
          { label: 'Christmas Party 2011', href: '/memorias/festa-de-natal-2011' },
          { label: 'Christmas Party 2009', href: '/memorias/festa-de-natal-2009' },
          { label: 'Christmas Party 2008', href: '/memorias/festa-de-natal-2008' },
          { label: 'Christmas Party 2007', href: '/memorias/festa-de-natal-2007' },
          { label: 'Trip to Óbidos', href: '/memorias/excursao-a-obidos' },
          { label: 'Blood Pressure Checks', href: '/memorias/avaliacao-da-tensao-arterial' },
          { label: 'Loureiro Activo — Com Saúde 2009', href: '/memorias/loureiro-activo-2009' },
          { label: 'Loureiro Activo — Com Saúde 2008', href: '/memorias/loureiro-activo' },
        ],
      },
    ],
  },
  'cultural-recreativa': {
    title: 'Culture and Recreation',
    summary: 'Protecting and sharing our cultural heritage, and organising the festivities that bring the village together.',
    body: [
      { type: 'h', text: 'Aims of the section' },
      {
        type: 'list',
        items: [
          'To make people aware of the need to protect and value our cultural heritage (traditional toys and games, architecture, dances and songs, ways of life and other traditions);',
          'To share our cultural heritage through themed exhibitions, fairs, talks and the regional press;',
          'To bring other forms of cultural expression to the community;',
          'To organise popular festivities that bring people together;',
          'To promote cultural and recreational activities that keep our younger members usefully and healthily occupied.',
        ],
      },
      {
        type: 'links',
        title: 'Memories',
        items: [
          { label: 'Children’s Day', href: '/memorias/dia-da-crianca' },
          { label: '35 Years of ADRL', href: '/memorias/35-anos-da-adrl' },
          { label: '30th Anniversary of ADRL', href: '/memorias/30-aniversario-da-adrl' },
          { label: 'ADRL Anniversary — 2006', href: '/memorias/aniversario-da-adrl-2006' },
          { label: 'Theatre', href: '/memorias/teatro' },
          { label: 'Coimbra Medieval Fair', href: '/memorias/feira-medieval-de-coimbra' },
          { label: 'Exhibitions', href: '/memorias/exposicoes' },
        ],
      },
    ],
  },
  desportiva: {
    title: 'Sports',
    summary: 'Taking part, sharing and getting together: football, mountain biking and sports mornings.',
    body: [
      { type: 'h', text: 'Aims of the section' },
      {
        type: 'p',
        text: 'For a long time this section has encouraged our young people to take up sport, so that they grow a wish not only to compete to win, but to compete to take part, to share and, above all, to get together.',
      },
      {
        type: 'p',
        text: 'The aim is really to help build a joint effort, where mutual help and team spirit are always present, offering sport for everyone in a healthy way.',
      },
      {
        type: 'links',
        title: 'Memories',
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
          { label: '3H Endurance ADR Loureiro', href: '/memorias/3h-resistencia' },
          { label: 'Five-a-side Football Tournament — 2009', href: '/memorias/futebol-5' },
          { label: 'Five-a-side Football Tournament — 2007', href: '/memorias/torneio-de-futebol-5-2007' },
        ],
      },
    ],
  },
  aventura: {
    title: 'Adventure',
    summary: 'Canoeing down the Mondego, paintball and nature walks.',
    body: [
      { type: 'h', text: 'Aims of the section' },
      {
        type: 'list',
        items: ['To get young people involved through healthy activities.', 'To offer close and balanced contact with nature.'],
      },
      {
        type: 'links',
        title: 'Memories',
        items: [
          { label: 'Mondego River Descent', href: '/memorias/descida-do-rio-mondego' },
          { label: 'Paintball', href: '/memorias/paintball' },
          { label: 'Nature Walk', href: '/memorias/passeio-pedestre' },
        ],
      },
    ],
  },
};

/** English versions of the events built from the section photo sets (src/content/memories.ts). */
export const sectionEventsEn: Record<string, Translation & { links?: { label: string; href: string }[] }> = {
  'descida-do-rio-mondego': {
    title: 'Mondego River Descent',
    summary: 'Canoeing down the Mondego river, organised by the Adventure section.',
    body: [
      {
        type: 'p',
        text: 'One of the activities of the Adventure section, which aims to get young people involved through healthy activities and to offer close and balanced contact with nature.',
      },
    ],
    links: [{ label: 'Adventure section', href: '/seccoes/aventura' }],
  },
  'passeio-pedestre': {
    title: 'Nature Walk',
    summary: 'A walk to explore nature, organised by the Adventure section.',
    body: [
      {
        type: 'p',
        text: 'Nature walks are one of the activities of the Adventure section, which aims to offer close and balanced contact with nature.',
      },
    ],
    links: [{ label: 'Adventure section', href: '/seccoes/aventura' }],
  },
  'excursao-a-obidos': {
    title: 'Trip to Óbidos',
    summary: 'A trip for members, the community and the neighbouring villages.',
    body: [
      {
        type: 'p',
        text: 'Every year the Community Support section organises a trip for members, the community and the neighbouring villages, to bring people together.',
      },
    ],
    links: [{ label: 'Community Support section', href: '/seccoes/apoio-a-comunidade' }],
  },
  'avaliacao-da-tensao-arterial': {
    title: 'Blood Pressure Checks',
    summary: 'Free monthly blood pressure checks at the ADRL headquarters.',
    body: [
      {
        type: 'p',
        text: 'Blood pressure checks on the last Sunday of the month, the day of the Monthly Fair, for all interested members, with an individual record, at the ADRL headquarters.',
      },
    ],
    links: [{ label: 'Community Support section', href: '/seccoes/apoio-a-comunidade' }],
  },
  teatro: {
    title: 'Theatre',
    summary: 'The Loureiro theatre group on stage.',
    body: [{ type: 'p', text: 'The Loureiro theatre group performs its plays at the Association’s celebrations, such as the Christmas Party.' }],
    links: [
      { label: 'Christmas Party 2008', href: '/memorias/festa-de-natal-2008' },
      { label: 'Culture and Recreation section', href: '/seccoes/cultural-recreativa' },
    ],
  },
  'feira-medieval-de-coimbra': {
    title: 'Coimbra Medieval Fair',
    summary: 'ADRL at the Coimbra Medieval Fair, selling and making toys of the period.',
    body: [
      {
        type: 'p',
        text: 'The Association takes part in the Coimbra Medieval Fair, selling and making toys of the period, with the aim of recreating the playful atmosphere of the time.',
      },
    ],
    links: [{ label: 'Culture and Recreation section', href: '/seccoes/cultural-recreativa' }],
  },
  'os-caminhos-da-rota-das-cortelhas': {
    title: 'The trails of the Rota das Cortelhas',
    summary: 'The trails around Loureiro that the Rota das Cortelhas follows.',
    body: [{ type: 'p', text: 'Photos of the country paths around the village of Loureiro that the Rota das Cortelhas follows.' }],
  },
  exposicoes: {
    title: 'Exhibitions',
    summary: 'Themed exhibitions to share our cultural heritage.',
    body: [
      {
        type: 'p',
        text: 'Sharing our cultural heritage through themed exhibitions is one of the aims of the Culture and Recreation section, like the Association’s exhibition of traditional toys.',
      },
    ],
    links: [
      { label: 'Traditional Toys', href: '/brinquedos' },
      { label: 'Culture and Recreation section', href: '/seccoes/cultural-recreativa' },
    ],
  },
};

/** Photo descriptions used by those events, in English. */
export const sectionEventPhotoAltEn: Record<string, string> = {
  'descida-do-rio-mondego': 'Canoeing down the Mondego river',
  'passeio-pedestre': 'Nature walk',
  'excursao-a-obidos': 'Trip to Óbidos',
  'avaliacao-da-tensao-arterial': 'Blood pressure checks at the headquarters',
  teatro: 'The Loureiro theatre group',
  'feira-medieval-de-coimbra': 'Coimbra Medieval Fair',
  'os-caminhos-da-rota-das-cortelhas': 'A trail of the Rota das Cortelhas',
  exposicoes: 'ADR Loureiro exhibition',
};
