// Imports the ADR Loureiro Facebook page into the site:
//
//   posts  -> blog posts, one file each in src/content/blog/*.json, photos in
//             public/blog/<slug>/. Posts are KEPT: once imported they stay in the
//             repo (the GitHub Action commits them), so the blog keeps its whole
//             history even after Facebook stops returning older posts.
//   events -> src/data/eventos.json, photos in public/eventos/. Rebuilt on every run
//             and committed too, so the Action can tell when something changed.
//
// Environment (see README):
//   FB_PAGE_ID     page id or username (default: adrloureiro)
//   FB_PAGE_TOKEN  long-lived Page access token with pages_read_engagement
//   FB_MAX_POSTS   how far back to look on each run (default 500)
//   FB_FIXTURE     test only: folder with posts.json / events.json in Graph API
//                  format, used instead of calling Facebook
//
// If the token is missing or Facebook returns an error, existing content is kept
// and the script exits successfully, so the site still builds.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const BLOG_DIR = path.join(ROOT, 'src', 'content', 'blog');
const BLOG_IMG = path.join(ROOT, 'public', 'blog');
const EVENTS_FILE = path.join(ROOT, 'src', 'data', 'eventos.json');
const EVENTS_IMG = path.join(ROOT, 'public', 'eventos');

const API = `https://graph.facebook.com/${process.env.FB_API_VERSION || 'v23.0'}`;
const PAGE = process.env.FB_PAGE_ID || 'adrloureiro';
const TOKEN = process.env.FB_PAGE_TOKEN;
const FIXTURE = process.env.FB_FIXTURE;
const MAX_POSTS = Number(process.env.FB_MAX_POSTS || 500);
const PAGE_URL = 'https://www.facebook.com/adrloureiro';

const warn = (msg) => console.log(process.env.GITHUB_ACTIONS ? `::warning::${msg}` : `Aviso: ${msg}`);

if (!TOKEN && !FIXTURE) {
  warn('FB_PAGE_TOKEN não definido — o blog e os eventos não foram actualizados.');
  process.exit(0);
}

// ------------------------------------------------------------------ fetch --

async function getJson(url) {
  const res = await fetch(url);
  const body = await res.json();
  if (!res.ok || body.error) throw new Error(body.error?.message ?? `HTTP ${res.status}`);
  return body;
}

/** Follows Graph API paging until `max` items or the end. */
async function list(endpoint, params, max) {
  if (FIXTURE) {
    const f = path.join(FIXTURE, `${endpoint.split('/').pop()}.json`);
    return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).data : [];
  }
  const url = new URL(`${API}/${endpoint}`);
  for (const [k, v] of Object.entries({ ...params, access_token: TOKEN })) url.searchParams.set(k, v);
  const out = [];
  let next = url.toString();
  while (next && out.length < max) {
    const body = await getJson(next);
    out.push(...(body.data ?? []));
    next = body.paging?.next;
  }
  return out.slice(0, max);
}

async function download(src) {
  if (FIXTURE && !/^https?:/.test(src)) return fs.readFileSync(path.resolve(FIXTURE, src));
  const res = await fetch(src);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

/** Saves a full-size and a thumbnail webp. Facebook image URLs expire, so we keep our own copies. */
async function saveImage(src, dir, name) {
  try {
    const buf = await download(src);
    fs.mkdirSync(dir, { recursive: true });
    const full = await sharp(buf).rotate().resize(1600, 1600, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(dir, `${name}.webp`));
    await sharp(buf).rotate().resize(640, 640, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 72 }).toFile(path.join(dir, `${name}-t.webp`));
    const pub = '/' + path.relative(path.join(ROOT, 'public'), dir).replaceAll('\\', '/');
    return { src: `${pub}/${name}.webp`, thumb: `${pub}/${name}-t.webp`, width: full.width, height: full.height };
  } catch (e) {
    warn(`imagem não guardada (${name}): ${e.message}`);
    return undefined;
  }
}

// -------------------------------------------------------------- transform --

function slugify(s) {
  let slug = s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  // keep addresses short, cutting at a word boundary
  if (slug.length > 60) slug = slug.slice(0, 60).replace(/-[^-]*$/, '');
  return slug || 'publicacao';
}

/** The first line becomes the title; the rest is the body. Long first lines are shortened. */
function splitMessage(message) {
  const text = message.replace(/\r\n/g, '\n').trim();
  const lines = text.split('\n');
  const first = lines[0].trim();
  if (first.length <= 110) return { title: first.replace(/[.:!]+$/, ''), body: lines.slice(1).join('\n').trim() };
  const cut = first.slice(0, 90);
  return { title: cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:]+$/, '') + '…', body: text };
}

/** All photos of a post, including every photo of an album. */
function mediaOf(post) {
  const out = [];
  let video = false;
  for (const a of post.attachments?.data ?? []) {
    const items = a.subattachments?.data?.length ? a.subattachments.data : [a];
    for (const it of items) {
      if (it.media_type === 'video' || /video/.test(it.type ?? '')) video = true;
      const src = it.media?.image?.src;
      if (src) out.push(src);
    }
  }
  if (!out.length && post.full_picture) out.push(post.full_picture);
  return { images: [...new Set(out)], video };
}

function linkOf(post) {
  const a = (post.attachments?.data ?? []).find((x) => x.type === 'share' && x.url);
  if (!a) return undefined;
  let url = a.url;
  // Facebook wraps outgoing links in l.facebook.com/l.php?u=...
  try {
    const u = new URL(url);
    if (u.hostname.endsWith('facebook.com') && u.searchParams.get('u')) url = u.searchParams.get('u');
  } catch {}
  return { url, title: a.title ?? '', description: a.description ?? '' };
}

// ------------------------------------------------------------------- posts --

function loadExisting() {
  fs.mkdirSync(BLOG_DIR, { recursive: true });
  const byId = new Map();
  const slugs = new Set();
  for (const f of fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.json'))) {
    const p = JSON.parse(fs.readFileSync(path.join(BLOG_DIR, f), 'utf8'));
    byId.set(p.facebookId ?? p.slug, { ...p, file: f });
    slugs.add(p.slug);
  }
  return { byId, slugs };
}

async function importPosts() {
  let raw;
  try {
    raw = await list(
      `${PAGE}/posts`,
      {
        fields:
          'id,message,created_time,updated_time,permalink_url,full_picture,attachments{media_type,type,url,title,description,media,subattachments{media_type,type,media}}',
        limit: '50',
      },
      MAX_POSTS,
    );
  } catch (e) {
    warn(`não foi possível obter as publicações: ${e.message}`);
    return null;
  }

  const { byId, slugs } = loadExisting();
  let added = 0;
  let updated = 0;

  for (const p of raw) {
    if (!p.message?.trim()) continue; // photo-only shares, cover changes, etc.
    const { title, body } = splitMessage(p.message);
    const existing = byId.get(p.id);

    if (existing) {
      // Text edited on Facebook (and not hand-edited here): refresh it, keep photos.
      if (!existing.locked && existing.message !== p.message.trim()) {
        const next = { ...existing, title, body, message: p.message.trim() };
        delete next.file;
        fs.writeFileSync(path.join(BLOG_DIR, existing.file), JSON.stringify(next, null, 2) + '\n');
        updated++;
      }
      continue;
    }

    const date = p.created_time.slice(0, 10);
    let slug = `${slugify(title)}`;
    if (slugs.has(slug)) slug = `${slug}-${date}`;
    if (slugs.has(slug)) slug = `${slug}-${p.id.split('_').pop()}`;
    slugs.add(slug);

    const { images, video } = mediaOf(p);
    const saved = [];
    for (const [i, src] of images.entries()) {
      const img = await saveImage(src, path.join(BLOG_IMG, slug), String(i + 1).padStart(2, '0'));
      if (img) saved.push(img);
    }

    const post = {
      slug,
      title,
      body,
      date: p.created_time,
      images: saved,
      ...(video ? { video: true } : {}),
      ...(linkOf(p) ? { link: linkOf(p) } : {}),
      facebookId: p.id,
      facebookUrl: p.permalink_url ?? `${PAGE_URL}/posts/${p.id}`,
      message: p.message.trim(),
    };
    fs.writeFileSync(path.join(BLOG_DIR, `${date}-${slug}.json`), JSON.stringify(post, null, 2) + '\n');
    added++;
  }
  return { added, updated, total: byId.size + added };
}

// ------------------------------------------------------------------ events --

async function importEvents() {
  let raw;
  try {
    raw = await list(`${PAGE}/events`, { fields: 'id,name,description,start_time,end_time,place{name},cover{source}', limit: '25' }, 50);
  } catch (e) {
    // The events endpoint needs extra permissions on some pages; the blog still works without it.
    warn(`não foi possível obter os eventos: ${e.message}`);
    return null;
  }
  // Rebuilt from scratch on every run; .gitkeep keeps the folder in the repo.
  fs.rmSync(EVENTS_IMG, { recursive: true, force: true });
  fs.mkdirSync(EVENTS_IMG, { recursive: true });
  fs.writeFileSync(path.join(EVENTS_IMG, '.gitkeep'), '');
  const events = [];
  for (const e of raw) {
    events.push({
      id: e.id,
      name: e.name,
      description: (e.description ?? '').trim(),
      start: e.start_time,
      end: e.end_time,
      place: e.place?.name,
      image: e.cover?.source ? (await saveImage(e.cover.source, EVENTS_IMG, e.id.replace(/\W/g, '_')))?.thumb : undefined,
      url: `https://www.facebook.com/events/${e.id}`,
    });
  }
  // No timestamp in the file: an unchanged calendar must produce an unchanged file,
  // so the scheduled job can tell that there is nothing new to publish.
  events.sort((a, b) => a.start.localeCompare(b.start) || a.id.localeCompare(b.id));
  fs.writeFileSync(EVENTS_FILE, JSON.stringify({ events }, null, 2) + '\n');
  return events.length;
}

const posts = await importPosts();
const events = await importEvents();
if (posts) console.log(`Blog: ${posts.added} novas, ${posts.updated} actualizadas, ${posts.total} no total.`);
if (events !== null) console.log(`Eventos: ${events}.`);
