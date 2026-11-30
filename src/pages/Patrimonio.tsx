import PageHead from '../components/PageHead';
import Blocks from '../components/Blocks';
import { asset } from '../lib/asset';
import { useContent } from '../content';
import { useT } from '../lib/i18n';

export default function HeritagePage() {
  const t = useT();
  const { facilities } = useContent();
  return (
    <>
      <PageHead
        title={t('Património', 'Heritage')}
        lede={t('A sede e o parque desportivo da Associação, construídos e conservados com a ajuda de todos.', 'The Association’s headquarters and sports park, built and looked after with everyone’s help.')}
      />
      {facilities.map((p, i) => {
        const photo = p.body.find((b) => b.type === 'img');
        return (
          <section className={`section ${i % 2 ? 'section-alt' : ''}`} key={p.slug} id={p.slug}>
            <div className="wrap split">
              <div className="prose">
                <h2 style={{ marginTop: 0 }}>{p.title}</h2>
                <Blocks blocks={p.body.filter((b) => b.type !== 'img')} />
              </div>
              {photo && photo.type === 'img' && (
                <figure className="figure" style={{ margin: 0 }}>
                  <img src={asset(photo.src)} alt={photo.alt} loading="lazy" />
                </figure>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}
