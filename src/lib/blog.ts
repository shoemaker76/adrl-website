import type { Photo } from '../components/Gallery';
import eventosData from '../data/eventos.json';

export type Post = {
  slug: string;
  title: string;
  body: string;
  date: string;
  images: Photo[];
  video?: boolean;
  link?: { url: string; title: string; description: string };
  facebookUrl?: string;
  hidden?: boolean;
};

const files = import.meta.glob<Post>('../content/blog/*.json', { eager: true, import: 'default' });

/** All visible posts, newest first. */
export const posts: Post[] = Object.values(files)
  .filter((p) => !p.hidden)
  .sort((a, b) => +new Date(b.date) - +new Date(a.date));

export const findPost = (slug?: string) => posts.findIndex((p) => p.slug === slug);

/** Plain-text excerpt for cards. */
export const excerpt = (p: Post, max = 180) => {
  const t = p.body.replace(/\s+/g, ' ').trim();
  return t.length > max ? t.slice(0, t.lastIndexOf(' ', max)) + '…' : t;
};

export type Evento = {
  id: string;
  name: string;
  description: string;
  start: string;
  end?: string;
  place?: string;
  image?: string;
  url: string;
};

const eventos = (eventosData as { updated: string | null; events: Evento[] }).events;

export const upcomingEvents = () => {
  const now = Date.now();
  return eventos.filter((e) => new Date(e.end ?? e.start).getTime() >= now).sort((a, b) => +new Date(a.start) - +new Date(b.start));
};

export const pastEvents = () => {
  const now = Date.now();
  return eventos.filter((e) => new Date(e.end ?? e.start).getTime() < now).sort((a, b) => +new Date(b.start) - +new Date(a.start));
};

export const FACEBOOK_URL = 'https://www.facebook.com/adrloureiro';
