// Converts the images and documents of the original site into optimised web
// assets in public/, and writes src/data/galleries.json.
//
// The original site lives in its own repository
// (https://github.com/shoemaker76/site-adrl). Point OLD_SITE at a clone of it:
//   OLD_SITE=../site npm run assets
// It is idempotent: re-running regenerates everything from the original site.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const ROOT = path.resolve(import.meta.dirname, '..');
const R = path.resolve(ROOT, process.env.OLD_SITE || '../site'); // original site, root version
if (!fs.existsSync(path.join(R, 'caminhada1_online'))) {
  console.error(`Original site not found at ${R}. Set OLD_SITE to a clone of github.com/shoemaker76/site-adrl.`);
  process.exit(1);
}
const N = path.join(R, 'caminhada1_online'); // newer copy of the site
const OUT_IMG = path.join(ROOT, 'public', 'img');
const OUT_GAL = path.join(ROOT, 'public', 'galleries');
const OUT_DOC = path.join(ROOT, 'public', 'docs');
const DATA = path.join(ROOT, 'src', 'data');

const FULL = 1600; // max edge for full-size photos
const THUMB = 520; // max edge for thumbnails

const mkdir = (d) => fs.mkdirSync(d, { recursive: true });
const rel = (p) => path.relative(ROOT, p).replaceAll('\\', '/');

/** Resolve a legacy path, preferring the newer copy. */
function src(p) {
  for (const base of [N, R]) {
    const f = path.join(base, p);
    if (fs.existsSync(f)) return f;
  }
  throw new Error(`missing source: ${p}`);
}

async function toWebp(input, out, max = FULL, quality = 80) {
  mkdir(path.dirname(out));
  const img = sharp(input, { animated: false }).rotate();
  const info = await img
    .resize(max, max, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality })
    .toFile(out);
  return { width: info.width, height: info.height };
}

/** Stitch Fireworks-style slices (name_r{row}_c{col}.ext) back into one image. */
async function stitch(files) {
  const parts = files.map((f) => {
    const m = /_r(\d+)_c(\d+)\.\w+$/i.exec(f);
    return { f, r: +m[1], c: +m[2] };
  });
  const metas = await Promise.all(parts.map((p) => sharp(p.f).metadata()));
  parts.forEach((p, i) => Object.assign(p, { w: metas[i].width, h: metas[i].height }));
  const rows = [...new Set(parts.map((p) => p.r))].sort((a, b) => a - b);
  let y = 0;
  let width = 0;
  const comps = [];
  for (const r of rows) {
    const row = parts.filter((p) => p.r === r).sort((a, b) => a.c - b.c);
    let x = 0;
    for (const p of row) {
      comps.push({ input: await sharp(p.f).png().toBuffer(), left: x, top: y });
      x += p.w;
    }
    width = Math.max(width, x);
    y += Math.max(...row.map((p) => p.h));
  }
  return sharp({ create: { width, height: y, channels: 3, background: '#ffffff' } })
    .composite(comps)
    .png()
    .toBuffer();
}

function slices(dir, prefix) {
  const d = src(dir);
  return fs
    .readdirSync(d)
    .filter((f) => f.startsWith(prefix) && /_r\d+_c\d+\.(jpe?g|gif)$/i.test(f))
    .map((f) => path.join(d, f));
}

// ---------------------------------------------------------------- SWF ----
// The old site showed many photo slideshows as Flash (.swf). Browsers can no
// longer play Flash, so we pull the embedded bitmaps out of each file.
function* swfTags(file) {
  let d = fs.readFileSync(file);
  const sig = d.subarray(0, 3).toString();
  if (sig === 'CWS') d = Buffer.concat([d.subarray(0, 8), zlib.inflateSync(d.subarray(8))]);
  else if (sig !== 'FWS') throw new Error(`unsupported swf ${file}`);
  const nbits = d[8] >> 3;
  let p = 8 + Math.ceil((5 + 4 * nbits) / 8) + 4;
  while (p < d.length) {
    const h = d.readUInt16LE(p);
    p += 2;
    const code = h >> 6;
    let len = h & 0x3f;
    if (len === 0x3f) {
      len = d.readUInt32LE(p);
      p += 4;
    }
    yield { code, body: d.subarray(p, p + len) };
    p += len;
    if (code === 0) break;
  }
}

const stripSoi = (b) => (b[0] === 0xff && b[1] === 0xd9 && b[2] === 0xff && b[3] === 0xd8 ? b.subarray(4) : b);

function losslessToRaw(body, alpha) {
  const fmt = body[2];
  const w = body.readUInt16LE(3);
  const h = body.readUInt16LE(5);
  const out = Buffer.alloc(w * h * 3);
  if (fmt === 3) {
    const n = body[7] + 1;
    const data = zlib.inflateSync(body.subarray(8));
    const cs = alpha ? 4 : 3;
    const stride = (w + 3) & ~3;
    const pix = n * cs;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = data[pix + y * stride + x] * cs;
        data.copy(out, (y * w + x) * 3, i, i + 3);
      }
  } else if (fmt === 5) {
    const data = zlib.inflateSync(body.subarray(7));
    for (let i = 0; i < w * h; i++) data.copy(out, i * 3, i * 4 + 1, i * 4 + 4);
  } else return null;
  return { raw: out, w, h };
}

/** Returns image buffers (in order) embedded in a SWF file. */
function swfImages(file) {
  const imgs = [];
  for (const { code, body } of swfTags(file)) {
    if (code === 21) imgs.push({ input: stripSoi(body.subarray(2)) });
    else if (code === 35 || code === 90) {
      const off = body.readUInt32LE(2);
      imgs.push({ input: stripSoi(body.subarray(6, 6 + off)) });
    } else if (code === 20 || code === 36) {
      const r = losslessToRaw(body, code === 36);
      if (r) imgs.push({ input: r.raw, raw: { width: r.w, height: r.h, channels: 3 } });
    }
  }
  return imgs;
}

// ------------------------------------------------------------ galleries --
const galleries = {};

async function addGallery(id, title, sources) {
  const dir = path.join(OUT_GAL, id);
  fs.rmSync(dir, { recursive: true, force: true });
  mkdir(dir);
  const photos = [];
  let i = 0;
  for (const s of sources) {
    const input = typeof s === 'string' ? s : s.input;
    const opts = typeof s === 'string' ? {} : s.raw ? { raw: s.raw } : {};
    let meta;
    try {
      meta = await sharp(input, opts).metadata();
    } catch {
      continue;
    }
    // skip buttons, logos and other slideshow chrome
    if (Math.min(meta.width, meta.height) < 150) continue;
    // skip blank frames (solid backgrounds used by the Flash slideshows)
    const { channels } = await sharp(input, opts).stats();
    if (Math.max(...channels.slice(0, 3).map((c) => c.stdev)) < 6) continue;
    const n = String(++i).padStart(3, '0');
    const full = path.join(dir, `${n}.webp`);
    const thumb = path.join(dir, `${n}-t.webp`);
    const pipe = () => sharp(input, opts).rotate();
    const f = await pipe()
      .resize(FULL, FULL, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(full);
    await pipe().resize(THUMB, THUMB, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 70 }).toFile(thumb);
    photos.push({ src: `/${rel(full)}`.replace('/public', ''), thumb: `/${rel(thumb)}`.replace('/public', ''), width: f.width, height: f.height });
  }
  galleries[id] = { title, photos };
  console.log(`gallery ${id}: ${photos.length} photos`);
}

const listImages = (dir) =>
  fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|gif)$/i.test(f))
    .sort()
    .map((f) => path.join(dir, f));

const swfGallery = (name) => swfImages(src(`flash/${name}.swf`));

// --------------------------------------------------------------- images --
async function images() {
  fs.rmSync(OUT_IMG, { recursive: true, force: true });
  const img = (p, out, max) => toWebp(src(p), path.join(OUT_IMG, out), max);
  const stitched = async (dir, prefix, out, max = FULL) =>
    toWebp(await stitch(slices(dir, prefix)), path.join(OUT_IMG, out), max);

  // brand
  mkdir(OUT_IMG);
  fs.copyFileSync(src('favicon.ico'), path.join(ROOT, 'public', 'favicon.ico'));
  await stitched('imag_emb_adrl', 'adrl_', 'emblem.webp', 800);
  await img('ADRL email.jpg', 'anniversary-35-years.webp');
  await img('aniversario.jpg', 'anniversary-30-years.webp');
  await img('imag/publicacao-DR.jpg', 'official-gazette-1980.webp');

  // facilities and board
  await stitched('imag_sede', 'adr1_', 'headquarters.webp');
  await stitched('imag_parque_despor', 'parque_desp_', 'sports-park.webp');
  await stitched('imag_organi', 'organi_', 'org-chart.webp');
  await img('localizacao.jpg', 'location.webp');
  await img('mapa.jpg', 'map.webp');

  // activities
  await stitched('imag_activ', 'feira_', 'loureiro-activo-poster.webp');
  await stitched('campe_sueca', 'sueca_loureiro_2009_', 'sueca-tournament-2009.webp');
  await stitched('petanca', 'petanque_', 'petanque-2011.webp');
  await img('petanque2011_small.png', 'petanque-2011-poster.webp');
  await img('escalafeira.png', 'market-teams.webp');
  await img('Digitalizar0001.jpg', 'cooking-oil-collection.webp');
  await img('feira de cernache.jpg', 'cernache-food-fair-1.webp');
  await img('feira cernache1.jpg', 'cernache-food-fair-2.webp');
  await img('gastronomia.jpg', 'cernache-food-fair-2010.webp');
  await img('V_Feira_de_Gastronomia_Cernache_web.jpg', 'cernache-food-fair-5th.webp');
  await img('natal/natal.gif', 'christmas-2011.webp');
  await img('images/natal09.jpg', 'christmas-2009.webp');
  await img('images/martir.jpg', 'sao-sebastiao-festival.webp');
  await img('Flyer.jpg', 'coimbra-mtb-marathon-2013.webp');
  await img('MCC-2014web.jpg', 'coimbra-mtb-marathon-2014.webp');
  for (const n of ['002', '004', '006', '008', '010', '012'].map((x) => `activproximas_clip_image${x}`)) {
    const d = src('imag_ativi_prox');
    const f = fs.readdirSync(d).find((x) => x.startsWith(n) && !x.endsWith('.mno'));
    if (f) await toWebp(path.join(d, f), path.join(OUT_IMG, 'rvcc', `${n.slice(-3)}.webp`), 600);
  }
  for (const [i, n] of ['002', '004', '006'].entries())
    await img(`lou_activo_clip_image${n}_0000.gif`, `loureiro-activo-chart-${i + 1}.webp`, 900);

  // traditional toys collection
  const toys = {
    'andador.png': 'walker',
    'mota.png': 'wooden-motorbike',
    'espingarda.png': 'cane-gun',
    'arraioco.jpg': 'nut-whirligig',
    'carro.png': 'cart',
    'carrula.png': 'carrula',
    'trotinete.png': 'kick-scooter',
  };
  for (const [from, to] of Object.entries(toys)) await img(`brinquedos pgn/${from}`, `toys/${to}.webp`, 900);

  // BTT Rota das Cortelhas
  const btt = {
    'btt/titulo.jpg': 'title.webp',
    'btt1.JPG': '2010.webp',
    'images/CARTAZBTT2011.jpg': '2011-poster.webp',
    'bttpartida.jpg': '2011.webp',
    'btt/btt_fotonet.jpg': '2012.webp',
    'btt/cartaz_net.jpg': '2012-poster.webp',
    'btt/Cortelhas.JPG': '2013.webp',
    'btt/cartaz2013_net.jpg': '2013-poster.webp',
    'btt/Foto2014.jpg': '2014.webp',
    'btt/cartaz2014_web.jpg': '2014-poster.webp',
    'btt/rota15.JPG': '2015.webp',
    'btt/cartaz2015_web.jpg': '2015-poster.webp',
    'btt/foto2016.jpg': '2016.webp',
    'btt/cartaz_net2016.jpg': '2016-poster.webp',
    'btt/cartaz rota 17.jpeg': '2017-poster.webp',
    'btt/cartaz_rota_cortelhas-18.png': '2018-poster.webp',
    'btt/net3HResis.jpg': '3h-endurance-poster.webp',
    'btt/brunopereira.jpg': '3h-endurance.webp',
    'btt/btt 60km.jpg': 'elevation-60km.webp',
    'btt/btt30km.jpg': 'elevation-30km.webp',
    'altimetria/altimetria 50km.jpg': 'elevation-2011-50km.webp',
    'altimetria/altimetria25km.jpg': 'elevation-2011-25km.webp',
    'altimetria 2014.jpg': 'elevation-2014.webp',
    'caminhada_foto.JPG': 'walk-2010.webp',
  };
  for (const [from, to] of Object.entries(btt)) await img(from, `btt/${to}`);
}

// ------------------------------------------------------- email redaction --
// A few posters print the association's email address. The site uses a contact
// form instead, so cover it. Boxes are [left, top, width, height] in pixels of
// the generated image, as listed with its size; they scale if that size changes.
const COVER = {
  'christmas-2011.webp': { size: [598, 824], boxes: [[296, 776, 162, 26]] },
  'christmas-2009.webp': { size: [598, 824], boxes: [[325, 786, 149, 20]] },
  'loureiro-activo-poster.webp': { size: [599, 721], boxes: [[447, 687, 122, 21]] },
  'btt/3h-endurance-poster.webp': { size: [638, 933], boxes: [[120, 821, 124, 21]] },
};

async function coverEmails() {
  for (const [file, { size, boxes }] of Object.entries(COVER)) {
    const f = path.join(OUT_IMG, file);
    const input = fs.readFileSync(f); // read first: Windows keeps files sharp opened locked
    const img = sharp(input);
    const { width, height } = await img.metadata();
    const sx = width / size[0];
    const sy = height / size[1];
    const patches = [];
    for (const [x, y, w, h] of boxes) {
      const box = { left: Math.round(x * sx), top: Math.round(y * sy), width: Math.round(w * sx), height: Math.round(h * sy) };
      // fill with the most common colour around the text, so the patch blends in
      const { dominant } = await sharp(input).extract(box).stats();
      patches.push({ input: { create: { width: box.width, height: box.height, channels: 3, background: dominant } }, left: box.left, top: box.top });
    }
    const buf = await img.composite(patches).webp({ quality: 80 }).toBuffer();
    fs.writeFileSync(f, buf);
  }
  console.log('email addresses covered on', Object.keys(COVER).length, 'images');
}

// ------------------------------------------------------------ documents --
const DOCS = {
  archive: {
    'botoes/arquivos/Plano Actividades 2006.pdf': 'plano-actividades-2006.pdf',
    'botoes/arquivos/Plano Actividades 2007.pdf': 'plano-actividades-2007.pdf',
    'botoes/arquivos/Plano Actividades 2008_1.pdf': 'plano-actividades-2008.pdf',
    'botoes/arquivos/Plano Actividades 2009.pdf': 'plano-actividades-2009.pdf',
    'botoes/arquivos/Plano Actividades 2010.pdf': 'plano-actividades-2010.pdf',
    'botoes/arquivos/P.Activ.2011.pdf': 'plano-actividades-2011.pdf',
    'botoes/arquivos/Relatorio de atividades 2005.pdf': 'relatorio-actividades-2005.pdf',
    'botoes/arquivos/Relatorio de atividades 2006.pdf': 'relatorio-actividades-2006.pdf',
    'botoes/arquivos/Relatorio de atividades 2007_1.pdf': 'relatorio-actividades-2007.pdf',
    'botoes/arquivos/Relatorio de atividades 2008.pdf': 'relatorio-actividades-2008.pdf',
    'botoes/arquivos/Relatorio Actividades 2009.pdf': 'relatorio-actividades-2009.pdf',
    'botoes/arquivos/R Actividades 2010.pdf': 'relatorio-actividades-2010.pdf',
    '../comunicado.pdf': 'comunicado.pdf',
  },
  newspaper: Object.fromEntries(
    fs.readdirSync(path.join(R, 'jornal')).filter((f) => f.endsWith('.pdf')).map((f) => [
      `../jornal/${f}`,
      f
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9.]+/g, '-')
        .replace(/-+/g, '-'),
    ]),
  ),
  market: {
    'escala_feira.pdf': 'escala-feira.pdf',
    'escala_bar.pdf': 'escala-bar.pdf',
  },
  btt: {
    'classificacao.pdf': 'classificacao-2010.pdf',
    'inscritos.pdf': 'inscritos-2010.pdf',
    'btt2011/classificacaoBTT2011.pdf': 'classificacao-2011.pdf',
    'btt2011/Programa Rota das cortelhas-2011.pdf': 'programa-2011.pdf',
    'btt2011/Regulamento raid -2011.pdf': 'regulamento-2011.pdf',
    'btt/classificacao_60km.pdf': 'classificacao-2012-maratona-60km.pdf',
    'btt/classificacao_30km.pdf': 'classificacao-2012-meia-maratona-30km.pdf',
    'btt/listadepremiados.pdf': 'premiados-2012.pdf',
    'btt/Classificacoes Gerais-2013.pdf': 'classificacao-2013.pdf',
    'btt/Programa Rota das cortelhas 2013.pdf': 'programa-2013.pdf',
    'btt/regulamento_raid2013.pdf': 'regulamento-2013.pdf',
    'btt/3Hresistencia_Class_final.pdf': 'classificacao-3h-resistencia.pdf',
    'btt/regulamento16.pdf': 'regulamento-2016.pdf',
    'btt/Regulamento.pdf': 'regulamento.pdf',
    'btt/Decl_menores.pdf': 'declaracao-menores.pdf',
  },
};

function docs() {
  fs.rmSync(OUT_DOC, { recursive: true, force: true });
  for (const [group, files] of Object.entries(DOCS))
    for (const [from, to] of Object.entries(files)) {
      const out = path.join(OUT_DOC, group, to);
      mkdir(path.dirname(out));
      fs.copyFileSync(src(from), out);
    }
  console.log('documents copied');
}

// ----------------------------------------------------------------- main --
await images();
await coverEmails();
console.log('images done');
docs();

await addGallery('btt-2010-start', 'Rota das Cortelhas 2010 — Partida', listImages(path.join(R, 'Fotosbtt_partida/data/images')));
await addGallery('btt-2010-course', 'Rota das Cortelhas 2010 — Percurso', listImages(path.join(R, 'online_fotos/data/images')));
await addGallery('btt-2010-course-2', 'Rota das Cortelhas 2010 — Percurso (2)', listImages(path.join(N, 'online_fotosbtt_1/data/images')));
await addGallery('btt-trails', 'Os caminhos da Rota das Cortelhas', listImages(src('caminhos')));
await addGallery('walk-2010', '1ª Caminhada da Invêbora 2010', listImages(path.join(R, 'caminhada_online/data/images')));
await addGallery('walk-2010-2', '1ª Caminhada da Invêbora 2010 — Novas fotos', listImages(path.join(N, 'caminhada1_online/data/images')));

const swf = {
  'paintball': 'paint_ball',
  'river-descent': 'descida_rio',
  'hike': 'passeio_pedestre',
  'christmas': 'natal',
  'obidos-trip': 'excursoes',
  'blood-pressure': 'tensao_arterial',
  'loureiro-activo': 'Loureiro_com_saude',
  'childrens-day': 'dia_crianca',
  'adrl-anniversary': 'aniversario_adrl',
  'theatre': 'teatro',
  'medieval-fair': 'medieval',
  'five-a-side': 'futebol5',
  'idp-contract': 'protocolo',
  'rvcc': 'rvcc',
  'exhibitions': 'exposicoes',
};
const titles = {
  'paintball': 'Paintball',
  'river-descent': 'Descida do Rio Mondego',
  'hike': 'Passeio Pedestre',
  'christmas': 'Festa de Natal',
  'obidos-trip': 'Excursão a Óbidos',
  'blood-pressure': 'Avaliação da Tensão Arterial',
  'loureiro-activo': 'Loureiro Activo — Com Saúde',
  'childrens-day': 'Dia da Criança',
  'adrl-anniversary': 'Aniversário da ADRL',
  'theatre': 'Teatro',
  'medieval-fair': 'Feira Medieval de Coimbra',
  'five-a-side': 'Torneio de Futebol 5',
  'idp-contract': 'Assinatura do Contrato-Programa',
  'rvcc': 'RVCC — Dia da apresentação final',
  'exhibitions': 'Exposições',
};
for (const [id, name] of Object.entries(swf)) await addGallery(id, titles[id], swfGallery(name));

mkdir(DATA);
fs.writeFileSync(path.join(DATA, 'galleries.json'), JSON.stringify(galleries, null, 1));
console.log('wrote src/data/galleries.json');
