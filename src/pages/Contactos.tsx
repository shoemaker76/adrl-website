import PageHead from '../components/PageHead';
import ContactForm from '../components/ContactForm';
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
        lede={t('Envie-nos uma mensagem ou visite-nos no Loureiro, a cerca de 12 km de Coimbra.', 'Send us a message or visit us in Loureiro, about 12 km from Coimbra.')}
      />
      <section className="section">
        <div className="wrap split">
          <div>
            <h2 style={{ marginTop: 0, fontSize: 'var(--t-lg)' }}>{t('Envie-nos uma mensagem', 'Send us a message')}</h2>
            <ContactForm />
          </div>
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
              <img src={asset('/img/location.webp')} alt={t('Vista aérea do Loureiro com a localização da sede e do parque desportivo', 'Aerial view of Loureiro showing the headquarters and the sports park')} loading="lazy" />
              <figcaption>{t('O Loureiro visto de cima.', 'Loureiro from above.')}</figcaption>
            </figure>
            <p>
              {t('Também estamos no', 'We’re also on')}{' '}
              <a href={site.facebook} target="_blank" rel="noopener">
                Facebook
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
