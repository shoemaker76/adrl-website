import PageHead from '../components/PageHead';
import ContactForm from '../components/ContactForm';
import { asset } from '../lib/asset';
import { location, site } from '../content/site';

export default function ContactsPage() {
  return (
    <>
      <PageHead title="Contactos" lede="Envie-nos uma mensagem ou visite-nos no Loureiro, a cerca de 12 km de Coimbra." />
      <section className="section">
        <div className="wrap split">
          <div>
            <h2 style={{ marginTop: 0, fontSize: 'var(--t-lg)' }}>Envie-nos uma mensagem</h2>
            <ContactForm />
          </div>
          <div className="prose">
            <h2 style={{ marginTop: 0 }}>Onde estamos</h2>
            <address style={{ fontStyle: 'normal', marginBottom: '1rem' }}>
              <strong>{site.name}</strong>
              {site.address.map((l) => (
                <div key={l}>{l}</div>
              ))}
            </address>
            <p>{location}</p>
            <p>
              <a className="btn btn-line" href={site.map.url} target="_blank" rel="noopener">
                Abrir no Google Maps
              </a>
            </p>
            <figure className="figure">
              <img src={asset('/img/location.webp')} alt="Vista aérea do Loureiro com a localização da sede e do parque desportivo" loading="lazy" />
              <figcaption>O Loureiro visto de cima.</figcaption>
            </figure>
            <p>
              Também estamos no{' '}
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
