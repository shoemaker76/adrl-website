// Page content is written as a list of blocks, so anyone can edit the text
// in src/content/*.ts without touching layout code.

export type Doc = { label: string; href: string };

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'img'; src: string; alt: string; caption?: string; wide?: boolean }
  | { type: 'gallery'; id: string; title?: string }
  | { type: 'docs'; title?: string; items: Doc[] }
  | { type: 'links'; title?: string; items: Doc[] }
  | { type: 'facts'; items: [string, string][] };

export type Page = {
  slug: string;
  title: string;
  /** one-line summary used on cards and in <meta> */
  summary: string;
  /** cover image path (under public/) */
  cover?: string;
  /** ISO date or year, for archive items */
  date?: string;
  body: Block[];
};

/** English version of a page: any field left out falls back to Portuguese. */
export type Translation = { title?: string; summary?: string; body?: Block[] };
