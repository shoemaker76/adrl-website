import { Link, useParams } from 'react-router-dom';
import PageHead from '../components/PageHead';
import Blocks, { DocList } from '../components/Blocks';
import Slideshow from '../components/Slideshow';
import NotFoundPage from './PaginaNaoEncontrada';
import { asset } from '../lib/asset';
import { findMemory, type Memory } from '../content/memories';
import { useContent } from '../content';
import { useLang, useT } from '../lib/i18n';

const UNDATED = 'undated';

function groupByYear(list: Memory[]) {
  const groups = new Map<string, Memory[]>();
  for (const m of list) {
    const key = m.year ?? UNDATED;
    groups.set(key, [...(groups.get(key) ?? []), m]);
  }
  return [...groups.entries()];
}

function MemoryCard({ m }: { m: Memory }) {
  const t = useT();
  const cover = m.photos[0];
  return (
    <li className="memory-card">
      <Link to={`/memorias/${m.slug}`}>
        <span className="memory-cover">
          {cover ? <img src={asset(cover.thumb ?? cover.src)} alt="" loading="lazy" /> : <img className="memory-logo" src={asset('/logo.webp')} alt="" loading="lazy" />}
          {m.photos.length > 1 && <span className="memory-count">{t(`${m.photos.length} fotografias`, `${m.photos.length} photos`)}</span>}
        </span>
        <span className="memory-text">
          <h3>{m.title}</h3>
          <p>{m.summary}</p>
        </span>
      </Link>
    </li>
  );
}

export default function MemoriesPage() {
  const t = useT();
  const { memories } = useContent();
  const groups = groupByYear(memories);
  const photos = memories.reduce((n, m) => n + m.photos.length, 0);
  return (
    <>
      <PageHead
        title={t('Memórias', 'Memories')}
        lede={t(
          `Festas, provas, passeios e projectos da Associação ao longo dos anos: ${memories.length} momentos e ${photos} fotografias.`,
          `Celebrations, races, outings and projects of the Association over the years: ${memories.length} moments and ${photos} photos.`,
        )}
      >
        <nav className="year-jump" aria-label={t('Saltar para o ano', 'Jump to year')}>
          {groups.map(([year]) => (
            <a key={year} href={`#ano-${year === UNDATED ? 'sem-data' : year}`}>
              {year === UNDATED ? t('Sem data', 'Undated') : year}
            </a>
          ))}
        </nav>
      </PageHead>
      <section className="section">
        <div className="wrap">
          {groups.map(([year, list]) => (
            <section key={year} className="memory-year" id={`ano-${year === UNDATED ? 'sem-data' : year}`} aria-labelledby={`h-${year}`}>
              <h2 id={`h-${year}`}>{year === UNDATED ? t('Sem data', 'Undated') : year}</h2>
              <ul className="memory-grid">
                {list.map((m) => (
                  <MemoryCard key={m.slug} m={m} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}

export function MemoryPage() {
  const { slug } = useParams();
  const t = useT();
  const { lang } = useLang();
  const { memories } = useContent();
  const m = findMemory(lang, slug);
  if (!m) return <NotFoundPage />;
  const i = memories.indexOf(m);
  const newer = memories[i - 1];
  const older = memories[i + 1];

  return (
    <>
      <PageHead title={m.title} crumbs={[{ label: t('Memórias', 'Memories'), to: '/memorias' }]}>
        {(m.date || m.year || m.stats) && (
          <ul className="stats">
            {(m.date || m.year) && <li>{m.date ?? m.year}</li>}
            {m.stats?.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}
      </PageHead>
      <section className="section">
        <div className="wrap">
          {m.photos.length > 0 ? (
            <Slideshow key={m.slug} photos={m.photos} title={m.title} />
          ) : (
            <p className="empty">{t('Não há fotografias deste momento.', 'There are no photos of this moment.')}</p>
          )}
          <div className="prose memory-body">
            <Blocks blocks={m.body} />
            {m.docs && m.docs.length > 0 && (
              <>
                <h2>{t('Classificações e documentos', 'Results and documents')}</h2>
                <DocList items={m.docs} />
              </>
            )}
            {m.links && m.links.length > 0 && <DocList items={m.links} icon={false} />}
          </div>
          <nav className="post-nav" aria-label={t('Outras memórias', 'More memories')}>
            {newer ? (
              <Link to={`/memorias/${newer.slug}`} rel="prev">
                <small>{t('Memória mais recente', 'Newer')}</small>
                {newer.title}
              </Link>
            ) : (
              <span />
            )}
            {older && (
              <Link to={`/memorias/${older.slug}`} rel="next" className="next">
                <small>{t('Memória mais antiga', 'Older')}</small>
                {older.title}
              </Link>
            )}
          </nav>
        </div>
      </section>
    </>
  );
}
