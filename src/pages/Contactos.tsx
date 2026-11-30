import PageHead from '../components/PageHead';
import { asset } from '../lib/asset';
import { site } from '../content/site';
import { useContent } from '../content';
import { useT } from '../lib/i18n';

export default function ContactsPage() {
  const t = useT();
  const { location } = useContent();
  return (
    <>
      <PageHead
        title={t('Contactos', 'Contact')}
        lede={t('Escreva-nos ou visite-nos no Loureiro, a cerca de 12 km de Coimbra.', 'Write to us or visit us in Loureiro, about 12 km from Coimbra.')}
      />
      <section className="section">
        <div className="wrap split">
          <div className="prose">
            <h2 style={{ marginTop: 0 }}>{t('Onde estamos', 'Where we are')}</h2>
            <address style={{ fontStyle: 'normal', marginBottom: '1rem' }}>
              <strong>{site.name}</strong>
              {site.address.map((l) => (
                <div key={l}>{l}</div>
              ))}
            </address>
            <p>{location}</p>
            <p>
              <a className="btn btn-line" href={site.map.url} target="_blank" rel="noopener">
                {t('Abrir no Google Maps', 'Open in Google Maps')}
              </a>
            </p>
            <figure className="figure">
              <img
                src={asset('/img/location.webp')}
                alt={t('Vista aérea do Loureiro com a localização da sede e do parque desportivo', 'Aerial view of Loureiro showing the headquarters and the sports park')}
                loading="lazy"
              />
              <figcaption>{t('O Loureiro visto de cima.', 'Loureiro from above.')}</figcaption>
            </figure>
          </div>
          <div>
            <h2 style={{ marginTop: 0, fontSize: 'var(--t-lg)' }}>{t('Fale connosco', 'Get in touch')}</h2>
            <dl className="facts">
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
              <dt>Facebook</dt>
              <dd>
                <a href={site.facebook} target="_blank" rel="noopener">
                  {site.facebook.replace(/^https?:\/\/(www\.)?/, '')}
                </a>
              </dd>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
