import { Link } from 'react-router-dom';
import StoneCourse from '../components/StoneCourse';
import { EventItem, NoEvents, NoPosts, PostItem } from '../components/Facebook';
import { asset } from '../lib/asset';
import { facebook, upcomingEvents } from '../lib/facebook';
import { useTitle } from '../lib/useTitle';
import { seccoes } from '../content/seccoes';
import { edicoes, intro } from '../content/btt';
import { site, timeline } from '../content/site';

export default function Home() {
  useTitle();
  const events = upcomingEvents().slice(0, 3);
  const posts = facebook.posts.slice(0, 3);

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
            <img src={asset('/galerias/caminhada-2010/002.webp')} alt="Participantes da 1ª Caminhada da Invêbora reunidos numa rua do Loureiro" />
            <img src={asset('/img/btt/2015.webp')} alt="Partida da Rota das Cortelhas 2015" />
            <img src={asset('/img/feira-cernache-1.webp')} alt="Equipa da ADR Loureiro na Feira de Gastronomia de Cernache" />
          </div>
        </div>
        <StoneCourse seed={11} courses={3} />
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Próximos eventos</h2>
            <Link to="/noticias">Todas as notícias e eventos</Link>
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
            <a href={site.facebook} target="_blank" rel="noopener">
              Seguir no Facebook
            </a>
          </div>
          {posts.length ? (
            <div className="posts">
              {posts.map((p) => (
                <PostItem key={p.id} p={p} />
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
              {[...edicoes].reverse().map((e) => (
                <li key={e.year}>
                  <Link to={`/rota-das-cortelhas/${e.year}`}>{e.year}</Link>
                </li>
              ))}
            </ul>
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
              {seccoes.map((s) => (
                <li key={s.slug}>
                  <Link to={`/seccoes/${s.slug}`}>
                    <span className={`thumb ${s.cover ? '' : 'blank'}`}>
                      <img src={asset(s.cover ?? '/img/logo.webp')} alt="" loading="lazy" />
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
            <Link to="/atividades">Arquivo de atividades</Link>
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
