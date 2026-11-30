import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead';
import Blocks from '../components/Blocks';
import { asset } from '../lib/asset';
import { about, location } from '../content/site';
import { infraestruturas, orgaos, orgaosAnteriores, type Orgao } from '../content/associacao';

function Orgaos({ list }: { list: Orgao[] }) {
  return (
    <div className="orgaos">
      {list.map((o) => (
        <div key={o.name}>
          <h3>{o.name}</h3>
          <dl>
            {o.members.map(([role, name]) => (
              <div key={role + name}>
                <dt>{role}</dt>
                <dd>{name}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

export default function Associacao() {
  return (
    <>
      <PageHead title="A Associação" lede="Desde 1980, ao serviço dos sócios e de toda a comunidade do Loureiro." />
      <section className="section">
        <div className="wrap split">
          <div className="prose">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>{location}</p>
            <p>
              <Link to="/contactos">Ver morada e como chegar</Link>
            </p>
          </div>
          <figure className="figure" style={{ margin: 0 }}>
            <img
              src={asset('/img/publicacao-diario-republica.webp')}
              alt="Publicação da constituição da Associação no Diário da República, III Série, nº 263, de 13-11-1980"
              loading="lazy"
            />
            <figcaption>Publicação em Diário da República, III Série, nº 263, de 13 de Novembro de 1980.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-alt" id="orgaos-sociais">
        <div className="wrap">
          <h2>Órgãos sociais</h2>
          <Orgaos list={orgaos} />
          <figure className="figure" style={{ marginTop: '2.5rem' }}>
            <img src={asset('/img/organograma.webp')} alt="Organograma dos órgãos sociais 2014/2015" loading="lazy" style={{ maxWidth: '44rem' }} />
            <figcaption>Organograma — órgãos sociais 2014/2015.</figcaption>
          </figure>
          <details style={{ marginTop: '2rem' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 700 }}>Órgãos sociais anteriores</summary>
            <div style={{ marginTop: '1.5rem' }}>
              <Orgaos list={orgaosAnteriores} />
            </div>
          </details>
        </div>
      </section>

      {infraestruturas.map((p) => (
        <section className="section" key={p.slug} id={p.slug}>
          <div className="wrap prose">
            <h2 style={{ marginTop: 0 }}>{p.title}</h2>
            <Blocks blocks={p.body} />
          </div>
        </section>
      ))}
    </>
  );
}
