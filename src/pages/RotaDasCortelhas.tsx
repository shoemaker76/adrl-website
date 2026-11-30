import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead';
import Gallery from '../components/Gallery';
import { asset } from '../lib/asset';
import { intro } from '../content/btt';
import { findMemory, rotaEditions } from '../content/memories';

/** Overview of the race, inside Memórias; each edition is a memory of its own. */
export default function CortelhasPage() {
  const endurance = findMemory('3h-resistencia');
  const list = endurance ? [...rotaEditions, endurance] : rotaEditions;
  return (
    <>
      <PageHead title="Rota das Cortelhas" lede="A prova de BTT da ADR Loureiro, pelos trilhos em redor da aldeia." crumbs={[{ label: 'Memórias', to: '/memorias' }]}>
        <ul className="years" aria-label="Edições">
          {[...rotaEditions].reverse().map((e) => (
            <li key={e.slug}>
              <Link to={`/memorias/${e.slug}`}>{e.year}</Link>
            </li>
          ))}
          {endurance && (
            <li>
              <Link to={`/memorias/${endurance.slug}`}>3H Resistência</Link>
            </li>
          )}
        </ul>
      </PageHead>
      <section className="section">
        <div className="wrap">
          <div className="prose">
            <p>{intro}</p>
          </div>
          <ul className="index-list" style={{ marginTop: '2rem' }}>
            {list.map((m) => {
              const cover = m.photos[0];
              return (
                <li key={m.slug}>
                  <Link to={`/memorias/${m.slug}`}>
                    <span className="thumb">
                      <img src={asset(cover?.thumb ?? cover?.src ?? '/img/btt/title.webp')} alt="" loading="lazy" />
                    </span>
                    <span>
                      <span className="year">{m.date ?? m.year}</span>
                      <h3>{m.title}</h3>
                      <p>{[...(m.stats ?? []), m.photos.length > 1 ? `${m.photos.length} fotografias` : ''].filter(Boolean).join(', ')}</p>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Gallery id="btt-trails" title="Os caminhos da Rota das Cortelhas" headingLevel={2} />
        </div>
      </section>
    </>
  );
}
