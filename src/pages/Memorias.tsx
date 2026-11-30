import { Link, Navigate, NavLink, useParams } from 'react-router-dom';
import PageHead from '../components/PageHead';
import Blocks, { DocList } from '../components/Blocks';
import Slideshow from '../components/Slideshow';
import NotFoundPage from './PaginaNaoEncontrada';
import { asset } from '../lib/asset';
import { findMemory, memories, memoryAliases, rotaEditions, type Memory } from '../content/memories';
import { intro } from '../content/btt';

const UNDATED = 'Sem data';

function groupByYear(list: Memory[]) {
  const groups = new Map<string, Memory[]>();
  for (const m of list) {
    const key = m.year ?? UNDATED;
    groups.set(key, [...(groups.get(key) ?? []), m]);
  }
  return [...groups.entries()];
}

function MemoryCard({ m }: { m: Memory }) {
  const cover = m.photos[0];
  return (
    <li className="memory-card">
      <Link to={`/memorias/${m.slug}`}>
        <span className="memory-cover">
          {cover ? <img src={asset(cover.thumb ?? cover.src)} alt="" loading="lazy" /> : <img className="memory-logo" src={asset('/logo.webp')} alt="" loading="lazy" />}
          {m.photos.length > 1 && <span className="memory-count">{m.photos.length} fotografias</span>}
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
  const groups = groupByYear(memories);
  const photos = memories.reduce((n, m) => n + m.photos.length, 0);
  return (
    <>
      <PageHead
        below="var(--ink)"
        title="Memórias"
        lede={`Festas, provas, passeios e projectos da Associação ao longo dos anos: ${memories.length} momentos e ${photos} fotografias.`}
      >
        <nav className="year-jump" aria-label="Saltar para o ano">
          {groups.map(([year]) => (
            <a key={year} href={`#ano-${year === UNDATED ? 'sem-data' : year}`}>
              {year}
            </a>
          ))}
        </nav>
      </PageHead>
      <section className="rota-band" aria-labelledby="rota-title">
        <div className="wrap">
          <div>
            <h2 id="rota-title">Rota das Cortelhas</h2>
            <p>{intro}</p>
            <ul className="years" aria-label="Edições">
              {[...rotaEditions].reverse().map((e) => (
                <li key={e.slug}>
                  <Link to={`/memorias/${e.slug}`}>{e.year}</Link>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: '1.5rem' }}>
              <Link className="btn btn-primary" to="/memorias/rota-das-cortelhas">
                Ver a prova e todas as edições
              </Link>
            </p>
          </div>
          <img src={asset('/img/btt/2014.webp')} alt="Betetistas à partida da Rota das Cortelhas 2014" loading="lazy" />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {groups.map(([year, list]) => (
            <section key={year} className="memory-year" id={`ano-${year === UNDATED ? 'sem-data' : year}`} aria-labelledby={`h-${year}`}>
              <h2 id={`h-${year}`}>{year}</h2>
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
  const m = findMemory(slug);
  if (!m && slug && memoryAliases[slug]) return <Navigate to={`/memorias/${memoryAliases[slug]}`} replace />;
  if (!m) return <NotFoundPage />;
  const i = memories.indexOf(m);
  const newer = memories[i - 1];
  const older = memories[i + 1];

  return (
    <>
      <PageHead
        title={m.title}
        crumbs={[
          { label: 'Memórias', to: '/memorias' },
          ...(m.series ? [{ label: 'Rota das Cortelhas', to: '/memorias/rota-das-cortelhas' }] : []),
        ]}
      >
        {(m.date || m.year || m.stats) && (
          <ul className="stats">
            {(m.date || m.year) && <li>{m.date ?? m.year}</li>}
            {m.stats?.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}
        {m.series && (
          <ul className="years" aria-label="Outras edições">
            {[...rotaEditions].reverse().map((e) => (
              <li key={e.slug}>
                <NavLink to={`/memorias/${e.slug}`}>{e.year}</NavLink>
              </li>
            ))}
          </ul>
        )}
      </PageHead>
      <section className="section">
        <div className="wrap">
          {m.photos.length > 0 ? (
            <Slideshow key={m.slug} photos={m.photos} title={m.title} />
          ) : (
            <p className="empty">Não há fotografias deste momento.</p>
          )}
          <div className="prose memory-body">
            <Blocks blocks={m.body} />
            {m.docs && m.docs.length > 0 && (
              <>
                <h2>Classificações e documentos</h2>
                <DocList items={m.docs} />
              </>
            )}
            {m.links && m.links.length > 0 && <DocList items={m.links} icon={false} />}
          </div>
          <nav className="post-nav" aria-label="Outras memórias">
            {newer ? (
              <Link to={`/memorias/${newer.slug}`} rel="prev">
                <small>Memória mais recente</small>
                {newer.title}
              </Link>
            ) : (
              <span />
            )}
            {older && (
              <Link to={`/memorias/${older.slug}`} rel="next" className="next">
                <small>Memória mais antiga</small>
                {older.title}
              </Link>
            )}
          </nav>
        </div>
      </section>
    </>
  );
}
