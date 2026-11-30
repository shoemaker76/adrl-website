import PageHead from '../components/PageHead';
import Gallery from '../components/Gallery';
import { asset } from '../lib/asset';
import { useContent } from '../content';
import { useT } from '../lib/i18n';

export default function ToysPage() {
  const t = useT();
  const { toys, toysIntro, otherToys } = useContent();
  return (
    <>
      <PageHead
        title={t('Brinquedos Populares', 'Traditional Toys')}
        lede={t('Os brinquedos do “Pé Descalço”: a colecção de brinquedos dos nossos pais e avós.', 'The “barefoot” toys: our collection of the toys our parents and grandparents played with.')}
      />
      <section className="section">
        <div className="wrap">
          <div className="prose" style={{ marginBottom: '3rem' }}>
            {toysIntro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="toys">
            {toys.map((b) => (
              <article className="toy" key={b.name}>
                <figure>
                  <img src={asset(b.image)} alt={t(`${b.name}, reconstrução em madeira`, `${b.name}, wooden reconstruction`)} loading="lazy" />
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
          <h2 style={{ marginTop: '4rem' }}>{t('Outras peças da colecção', 'More pieces from the collection')}</h2>
          <div className="toy-strip">
            {otherToys.map((b) => (
              <figure key={b.name}>
                <img src={asset(b.image)} alt={b.name} loading="lazy" />
                <figcaption>{b.name}</figcaption>
              </figure>
            ))}
          </div>
          <Gallery id="exhibitions" title={t('Exposições', 'Exhibitions')} headingLevel={2} />
        </div>
      </section>
    </>
  );
}
