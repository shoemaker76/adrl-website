import { Link, NavLink, useParams } from 'react-router-dom';
import PageHead from '../components/PageHead';
import Blocks, { DocList } from '../components/Blocks';
import Gallery from '../components/Gallery';
import NotFoundPage from './PaginaNaoEncontrada';
import { asset } from '../lib/asset';
import { editions, endurance, intro } from '../content/btt';

function EditionYears() {
  return (
    <ul className="years" aria-label="Edições">
      {[...editions].reverse().map((e) => (
        <li key={e.year}>
          <NavLink to={`/rota-das-cortelhas/${e.year}`}>{e.year}</NavLink>
        </li>
      ))}
      <li>
        <NavLink to="/rota-das-cortelhas/3h-resistencia">3H Resistência</NavLink>
      </li>
    </ul>
  );
}

export default function CortelhasPage() {
  return (
    <>
      <PageHead title="Rota das Cortelhas" lede="A prova de BTT da ADR Loureiro, pelos trilhos em redor da aldeia.">
        <EditionYears />
      </PageHead>
      <section className="section">
        <div className="wrap">
          <div className="prose">
            <p>{intro}</p>
          </div>
          <ul className="index-list" style={{ marginTop: '2rem' }}>
            {editions.map((e) => (
              <li key={e.year}>
                <Link to={`/rota-das-cortelhas/${e.year}`}>
                  <span className="thumb">
                    <img src={asset(e.photo ?? e.poster ?? '/img/btt/title.webp')} alt="" loading="lazy" />
                  </span>
                  <span>
                    <span className="year">{e.date}</span>
                    <h3>{e.name}</h3>
                    <p>{e.stats.join(', ')}</p>
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link to="/rota-das-cortelhas/3h-resistencia">
                <span className="thumb">
                  <img src={asset(endurance.photo)} alt="" loading="lazy" />
                </span>
                <span>
                  <span className="year">{endurance.date}</span>
                  <h3>{endurance.name}</h3>
                  <p>A 1ª prova de resistência em BTT da ADR Loureiro: 3 horas, 62 dorsais.</p>
                </span>
              </Link>
            </li>
          </ul>
          <Gallery id="btt-trails" title="Os caminhos da Rota das Cortelhas" headingLevel={2} />
        </div>
      </section>
    </>
  );
}

export function EditionPage() {
  const { year } = useParams();
  const e = editions.find((x) => x.year === year);
  if (!e) return <NotFoundPage />;
  return (
    <>
      <PageHead title={e.name} crumbs={[{ label: 'Rota das Cortelhas', to: '/rota-das-cortelhas' }]}>
        <ul className="stats">
          <li>{e.date}</li>
          {e.stats.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <EditionYears />
      </PageHead>
      <section className="section">
        <div className="wrap edition">
          <div className="prose">
            {e.photo && (
              <figure className="figure" style={{ marginTop: 0 }}>
                <img src={asset(e.photo)} alt={`Rota das Cortelhas ${e.year}`} />
              </figure>
            )}
            <Blocks blocks={e.body} />
            {e.results && (
              <>
                <h2>Classificações e documentos</h2>
                <DocList items={e.results} />
              </>
            )}
            {e.photos && <DocList items={e.photos} icon={false} />}
          </div>
          {e.poster && (
            <aside>
              <a href={asset(e.poster)} target="_blank" rel="noopener">
                <img src={asset(e.poster)} alt={`Cartaz da Rota das Cortelhas ${e.year}`} />
              </a>
            </aside>
          )}
        </div>
        {e.galleries && (
          <div className="wrap">
            {e.galleries.map((g) => (
              <Gallery key={g} id={g} headingLevel={2} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export function EndurancePage() {
  const r = endurance;
  return (
    <>
      <PageHead title={r.name} crumbs={[{ label: 'Rota das Cortelhas', to: '/rota-das-cortelhas' }]}>
        <EditionYears />
      </PageHead>
      <section className="section">
        <div className="wrap edition">
          <div className="prose">
            <Blocks blocks={r.body} />
            <h2>Classificação e fotos</h2>
            <DocList items={r.results} />
            <DocList items={r.photos} icon={false} />
          </div>
          <aside>
            <img src={asset(r.poster)} alt="Cartaz da 3H Resistência ADR Loureiro" />
          </aside>
        </div>
      </section>
    </>
  );
}
