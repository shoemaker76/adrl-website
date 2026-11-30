// All site content in the visitor's language. Portuguese is the source; the
// English versions live in src/content/en/ and fall back to Portuguese.
import { useLang, type Lang } from '../lib/i18n';
import { sections } from './sections';
import { board, facilities, previousBoard } from './association';
import { otherToys, toys, toysIntro } from './toys';
import { links, location, timeline } from './site';
import { getMemories, localize } from './memories';
import { sectionsEn } from './en/sections';
import { facilitiesEn, linksEn, locationEn, otherToysEn, timelineEn, toysEn, toysIntroEn, translateBoard } from './en/other';

function build(lang: Lang) {
  if (lang === 'pt') {
    return { sections, board, previousBoard, facilities, toys, toysIntro, otherToys, links, location, timeline, memories: getMemories('pt') };
  }
  return {
    sections: sections.map((s) => localize(s, sectionsEn[s.slug])),
    board: translateBoard(board),
    previousBoard: translateBoard(previousBoard),
    facilities: facilities.map((f) => localize(f, facilitiesEn[f.slug])),
    toys: toysEn,
    toysIntro: toysIntroEn,
    otherToys: otherToysEn,
    links: links.map((l) => ({ ...l, label: linksEn[l.href] ?? l.label })),
    location: locationEn,
    timeline: timeline.map((t) => ({ ...t, text: timelineEn[t.year] ?? t.text })),
    memories: getMemories('en'),
  };
}

const content = { pt: build('pt'), en: build('en') };

export const useContent = () => content[useLang().lang];
