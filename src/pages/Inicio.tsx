import { Link } from 'react-router-dom';
import StoneCourse from '../components/StoneCourse';
import { EventItem, NoEvents, NoPosts, PostCard } from '../components/BlogParts';
import { asset } from '../lib/asset';
import { posts, upcomingEvents } from '../lib/blog';
import { useTitle } from '../lib/useTitle';
import { sections } from '../content/sections';
import { editions, intro } from '../content/btt';
import { timeline } from '../content/site';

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
              <Link className="btn btn-ghost" to="/associacao">
                Conhecer a Associação
              </Link>
            </div>
          </div>
          <div className="hero-collage">
            <img src={asset('/galleries/walk-2010/002.webp')} alt="Participantes da 1ª Caminhada da Invêbora reunidos numa rua do Loureiro" />
            <img src={asset('/img/btt/2015.webp')} alt="Partida da Rota das Cortelhas 2015" />
            <img src={asset('/img/cernache-food-fair-1.webp')} alt="Equipa da ADR Loureiro na Feira de Gastronomia de Cernache" />
          </div>
        </div>
        <StoneCourse seed={11} courses={3} />
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Próximos eventos</h2>
            <Link to="/noticias#eventos">Todos os eventos</Link>
          </div>
          {events.length ? (
            <ul className="event-list">
              {events.map((e) => (
                <EventItem key={e.id} e={e} />
              ))}
            </ul>
          ) : (
            <NoEvents />
          )}

          <div className="section-head" style={{ marginTop: '3.5rem' }}>
            <h2>Últimas notícias</h2>
            <Link to="/noticias#publicacoes">Todas as notícias</Link>
          </div>
          {latest.length ? (
            <div className="posts">
              {latest.map((p) => (
                <PostCard key={p.slug} p={p} />
              ))}
            </div>
          ) : (
            <NoPosts />
          )}
        </div>
      </section>

      <section className="rota-band" aria-labelledby="rota-title">
        <div className="wrap">
          <div>
            <h2 id="rota-title">Rota das Cortelhas</h2>
            <p>{intro}</p>
            <ul className="years" aria-label="Edições">
              {[...editions].reverse().map((e) => (
                <li key={e.year}>
                  <Link to={`/memorias/rota-das-cortelhas-${e.year}`}>{e.year}</Link>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: '1.5rem' }}>
              <Link className="btn btn-primary" to="/memorias/rota-das-cortelhas">
                Conhecer a prova
              </Link>
            </p>
          </div>
          <img src={asset('/img/btt/2014.webp')} alt="Betetistas à partida da Rota das Cortelhas 2014" loading="lazy" />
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
