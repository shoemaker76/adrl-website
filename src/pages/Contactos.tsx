import PageHead from '../components/PageHead';
import { asset } from '../lib/asset';
import { location, site } from '../content/site';

export default function Contactos() {
  return (
    <>
      <PageHead title="Contactos" lede="Visite-nos no Loureiro, a cerca de 12 km de Coimbra." />
      <section className="section">
        <div className="wrap split">
          <div className="prose">
            <h2 style={{ marginTop: 0 }}>{site.name}</h2>
            <address style={{ fontStyle: 'normal', marginBottom: '1.5rem' }}>
              {site.address.map((l) => (
                <div key={l}>{l}</div>
              ))}
            </address>
            <dl className="facts">
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
              <dt>Telefone</dt>
              <dd>
                <a href={`tel:+351${site.phone.replaceAll(' ', '')}`}>{site.phone}</a>
              </dd>
              <dt>Facebook</dt>
              <dd>
                <a href={site.facebook} target="_blank" rel="noopener">
                  facebook.com/adrloureiro
                </a>
              </dd>
            </dl>
            <h2>Como chegar</h2>
            <p>{location}</p>
            <p>
              <a className="btn btn-line" href={site.map.url} target="_blank" rel="noopener">
                Abrir no Google Maps
              </a>
            </p>
          </div>
          <figure className="figure" style={{ margin: 0 }}>
            <img src={asset('/img/localizacao.webp')} alt="Vista aérea do Loureiro com a localização da sede e do parque desportivo" loading="lazy" />
            <figcaption>O Loureiro visto de cima.</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
