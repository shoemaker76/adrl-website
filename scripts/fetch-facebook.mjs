// Pulls recent posts and events from the ADR Loureiro Facebook page into
// src/data/facebook.json, and saves their images to public/fb/.
//
// Needs two environment variables (see README):
//   FB_PAGE_ID     the page id or username, e.g. adrloureiro
//   FB_PAGE_TOKEN  a long-lived Page access token with pages_read_engagement
//
// If the token is missing or Facebook returns an error, the existing data is
// kept and the script exits successfully, so the site still builds.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'src', 'data', 'facebook.json');
const IMG_DIR = path.join(ROOT, 'public', 'fb');
const API = `https://graph.facebook.com/${process.env.FB_API_VERSION || 'v23.0'}`;
const PAGE = process.env.FB_PAGE_ID || 'adrloureiro';
const TOKEN = process.env.FB_PAGE_TOKEN;
const PAGE_URL = 'https://www.facebook.com/adrloureiro';

const warn = (msg) => console.log(process.env.GITHUB_ACTIONS ? `::warning::${msg}` : `Aviso: ${msg}`);

if (!TOKEN) {
  warn('FB_PAGE_TOKEN não definido — as notícias do Facebook não foram actualizadas.');
  process.exit(0);
}

async function graph(endpoint, params) {
  const url = new URL(`${API}/${endpoint}`);
  for (const [k, v] of Object.entries({ ...params, access_token: TOKEN })) url.searchParams.set(k, v);
  const res = await fetch(url);
  const body = await res.json();
  if (!res.ok || body.error) throw new Error(body.error?.message ?? `HTTP ${res.status}`);
  return body.data ?? [];
}

/** Download an image and store a resized webp copy. Facebook image URLs expire, so we keep our own. */
async function saveImage(url, name) {
  if (!url) return undefined;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const file = path.join(IMG_DIR, `${name}.webp`);
    await sharp(buf).rotate().resize(1200, 1200, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toFile(file);
    return `/fb/${name}.webp`;
  } catch (e) {
    warn(`imagem não guardada (${name}): ${e.message}`);
    return undefined;
  }
}

const safe = (id) => id.replace(/[^a-zA-Z0-9_-]/g, '_');

let posts;
try {
  const raw = await graph(`${PAGE}/posts`, {
    fields: 'id,message,created_time,permalink_url,full_picture',
    limit: '30',
  });
  posts = raw.filter((p) => p.message?.trim());
} catch (e) {
  warn(`não foi possível obter as publicações: ${e.message}`);
  process.exit(0);
}

let events = [];
try {
  events = await graph(`${PAGE}/events`, {
    fields: 'id,name,description,start_time,end_time,place{name},cover{source}',
    limit: '25',
  });
} catch (e) {
  // The events endpoint needs extra permissions on some pages; posts still work without it.
  warn(`não foi possível obter os eventos: ${e.message}`);
}

fs.rmSync(IMG_DIR, { recursive: true, force: true });
fs.mkdirSync(IMG_DIR, { recursive: true });

const data = {
  updated: new Date().toISOString(),
  pageUrl: PAGE_URL,
  posts: [],
  events: [],
};

for (const p of posts) {
  data.posts.push({
    id: p.id,
    message: p.message.trim(),
    created: p.created_time,
    image: await saveImage(p.full_picture, `post-${safe(p.id)}`),
    url: p.permalink_url ?? `${PAGE_URL}/posts/${p.id}`,
  });
}

for (const e of events) {
  data.events.push({
    id: e.id,
    name: e.name,
    description: (e.description ?? '').trim(),
    start: e.start_time,
    end: e.end_time,
    place: e.place?.name,
    image: await saveImage(e.cover?.source, `event-${safe(e.id)}`),
    url: `https://www.facebook.com/events/${e.id}`,
  });
}

fs.writeFileSync(OUT, JSON.stringify(data, null, 2) + '\n');
console.log(`Facebook: ${data.posts.length} publicações, ${data.events.length} eventos.`);
