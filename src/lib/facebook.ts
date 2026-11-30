import data from '../data/facebook.json';

export type FbPost = {
  id: string;
  message: string;
  created: string;
  image?: string;
  url: string;
};

export type FbEvent = {
  id: string;
  name: string;
  description: string;
  start: string;
  end?: string;
  place?: string;
  image?: string;
  url: string;
};

type FbData = { updated: string | null; pageUrl: string; posts: FbPost[]; events: FbEvent[] };

export const facebook = data as FbData;

export const upcomingEvents = () => {
  const now = Date.now();
  return facebook.events
    .filter((e) => new Date(e.end ?? e.start).getTime() >= now)
    .sort((a, b) => +new Date(a.start) - +new Date(b.start));
};

export const pastEvents = () => {
  const now = Date.now();
  return facebook.events
    .filter((e) => new Date(e.end ?? e.start).getTime() < now)
    .sort((a, b) => +new Date(b.start) - +new Date(a.start));
};

/** First line of a post, used as its headline. */
export const postTitle = (m: string) => {
  const first = m.split('\n').find((l) => l.trim()) ?? '';
  return first.length > 90 ? first.slice(0, 87).trimEnd() + '…' : first;
};
