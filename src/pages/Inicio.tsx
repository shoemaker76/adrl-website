import { Link } from 'react-router-dom';
import StoneCourse from '../components/StoneCourse';
import { EventItem, PostCard } from '../components/BlogParts';
import { asset } from '../lib/asset';
import { FACEBOOK_URL, posts, upcomingEvents } from '../lib/blog';
import { useTitle } from '../lib/useTitle';
import { sections } from '../content/sections';
import { about, timeline } from '../content/site';

export default function HomePage() {
  useTitle();
  const events = upcomingEvents().slice(0, 3);
  const latest = posts.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div>
            <p className="hero-founded">Fundada a 13 de Outubro de 1980</p>
            <h1>Associação Desportiva e Recreativa do Loureiro</h1>
            <p className="hero-lede">
              Cerca de 300 sócios no extremo serrano da freguesia de Cernache, a 12 km de Coimbra. Desporto, cultura e convívio para toda a comunidade.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/noticias">
                Ver notícias e eventos
              </Link>
              <a className="btn btn-ghost" href="#a-associacao">
                Conhecer a Associação
              </a>
            </div>
          </div>
          <div className="hero-collage">
            <img src={asset('/galleries/walk-2010/002.webp')} alt="Participantes da 1ª Caminhada da Invêbora reunidos numa rua do Loureiro" />
            <img src={asset('/galleries/river-descent/003.webp')} alt="Participantes da descida do rio Mondego, de remo na mão, junto às canoas" />
            <img src={asset('/img/cernache-food-fair-1.webp')} alt="Equipa da ADR Loureiro na Feira de Gastronomia de Cernache" />
          </div>
        </div>
        <StoneCourse seed={11} courses={3} />
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Notícias e Eventos</h2>
            <Link to="/noticias">Ver todas as notícias e eventos</Link>
          </div>
          {events.length > 0 && (
            <ul className="event-list">
              {events.map((e) => (
                <EventItem key={e.id} e={e} />
              ))}
            </ul>
          )}
          {latest.length > 0 && (
            <div className="posts" style={events.length ? { marginTop: '2.5rem' } : undefined}>
              {latest.map((p) => (
                <PostCard key={p.slug} p={p} />
              ))}
            </div>
          )}
          {!events.length && !latest.length && (
            <div className="empty">
              <p>Ainda não há notícias nem eventos publicados aqui.</p>
              <p>
                Veja as últimas novidades na{' '}
                <a href={FACEBOOK_URL} target="_blank" rel="noopener">
                  página da ADR Loureiro no Facebook
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="section" id="a-associacao">
        <div className="wrap split">
          <div className="prose">
            <h2 style={{ marginTop: 0 }}>A Associação</h2>
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>
              Conheça os <Link to="/orgaos-sociais">Órgãos Sociais</Link> e o <Link to="/patrimonio">Património</Link> da Associação.
            </p>
          </div>
          <figure className="figure" style={{ margin: 0 }}>
            <img
              src={asset('/img/official-gazette-1980.webp')}
              alt="Publicação da constituição da Associação no Diário da República, III Série, nº 263, de 13-11-1980"
              loading="lazy"
            />
            <figcaption>Publicação em Diário da República, III Série, nº 263, de 13 de Novembro de 1980.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>O que fazemos</h2>
            <Link to="/seccoes">Todas as secções</Link>
          </div>
          <div className="index-cols">
            <ul className="index-list">
              {sections.map((s) => (
                <li key={s.slug}>
                  <Link to={`/seccoes/${s.slug}`}>
                    <span className={`thumb ${s.cover ? '' : 'blank'}`}>
                      <img src={asset(s.cover ?? '/logo.webp')} alt="" loading="lazy" />
                    </span>
                    <span>
                      <h3>{s.title}</h3>
                      <p>{s.summary}</p>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <h2>A nossa história</h2>
            <Link to="/memorias">Todas as memórias</Link>
          </div>
          <ol className="timeline">
            {timeline.map((t) => (
              <li key={t.year}>
                <span className="y">{t.year}</span>
                <p>{t.to ? <Link to={t.to}>{t.text}</Link> : t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
