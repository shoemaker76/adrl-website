import PageHead from '../components/PageHead';
import Gallery from '../components/Gallery';
import { asset } from '../lib/asset';
import { brinquedos, brinquedosIntro, outrosBrinquedos } from '../content/brinquedos';

export default function Brinquedos() {
  return (
    <>
      <PageHead title="Brinquedos Populares" lede="Os brinquedos do “Pé Descalço”: a colecção de brinquedos dos nossos pais e avós." />
      <section className="section">
        <div className="wrap">
          <div className="prose" style={{ marginBottom: '3rem' }}>
            {brinquedosIntro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="toys">
            {brinquedos.map((b) => (
              <article className="toy" key={b.name}>
                <figure>
                  <img src={asset(b.image)} alt={`${b.name}, reconstrução em madeira`} loading="lazy" />
                </figure>
                <div className="prose">
                  <h2 style={{ marginTop: 0 }}>{b.name}</h2>
                  {b.aka && <p className="aka">{b.aka}</p>}
                  {b.text.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <h2 style={{ marginTop: '4rem' }}>Outras peças da colecção</h2>
          <div className="toy-strip">
            {outrosBrinquedos.map((b) => (
              <figure key={b.name}>
                <img src={asset(b.image)} alt={b.name} loading="lazy" />
                <figcaption>{b.name}</figcaption>
              </figure>
            ))}
          </div>
          <Gallery id="exposicoes" title="Exposições" headingLevel={2} />
        </div>
      </section>
    </>
  );
}
