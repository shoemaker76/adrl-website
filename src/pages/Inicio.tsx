import { Link } from 'react-router-dom';
import { EventItem, PostCard } from '../components/BlogParts';
import { asset } from '../lib/asset';
import { FACEBOOK_URL, posts, upcomingEvents } from '../lib/blog';
import { useTitle } from '../lib/useTitle';
import { useT } from '../lib/i18n';
import { useContent } from '../content';

export default function HomePage() {
  useTitle();
  const t = useT();
  const { sections, timeline } = useContent();
  const events = upcomingEvents().slice(0, 3);
  const latest = posts.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div>
            <p className="hero-founded">{t('Fundada a 13 de Outubro de 1980', 'Founded on 13 October 1980')}</p>
            <h1>Associação Desportiva e Recreativa do Loureiro</h1>
            <p className="hero-lede">
              {t(
                'Cerca de 300 sócios no extremo serrano da freguesia de Cernache, a 12 km de Coimbra. Desporto, cultura e convívio para toda a comunidade.',
                'About 300 members in the hills of the parish of Cernache, 12 km from Coimbra. Sport, culture and good company for the whole community.',
              )}
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/noticias">
                {t('Ver notícias e eventos', 'See news and events')}
              </Link>
              <Link className="btn btn-ghost" to="/memorias">
                {t('Ver as memórias', 'See our memories')}
              </Link>
            </div>
          </div>
          <div className="hero-collage">
            <img src={asset('/galleries/walk-2010/002.webp')} alt={t('Participantes da 1ª Caminhada da Invêbora reunidos numa rua do Loureiro', 'Walkers of the 1st Invêbora Walk gathered in a Loureiro street')} />
            <img src={asset('/galleries/river-descent/003.webp')} alt={t('Participantes da descida do rio Mondego, de remo na mão, junto às canoas', 'Mondego river descent participants with their paddles by the canoes')} />
            <img src={asset('/img/cernache-food-fair-1.webp')} alt={t('Equipa da ADR Loureiro na Feira de Gastronomia de Cernache', 'The ADR Loureiro team at the Cernache Food Fair')} />
            <img src={asset('/galleries/childrens-day/003.webp')} alt={t('Criança no Dia da Criança na ADR Loureiro', 'A child at Children’s Day at ADR Loureiro')} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>{t('Notícias e Eventos', 'News and Events')}</h2>
            <Link to="/noticias">{t('Ver todas as notícias e eventos', 'See all news and events')}</Link>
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
              <p>{t('Ainda não há notícias nem eventos publicados aqui.', 'No news or events have been published here yet.')}</p>
              <p>
                {t('Veja as últimas novidades na', 'See the latest on the')}{' '}
                <a href={FACEBOOK_URL} target="_blank" rel="noopener">
                  {t('página da ADR Loureiro no Facebook', 'ADR Loureiro Facebook page')}
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>{t('O que fazemos', 'What we do')}</h2>
            <Link to="/seccoes">{t('Todas as secções', 'All sections')}</Link>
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
            <h2>{t('A nossa história', 'Our history')}</h2>
            <Link to="/memorias">{t('Todas as memórias', 'All memories')}</Link>
          </div>
          <ol className="timeline">
            {timeline.map((m) => (
              <li key={m.year}>
                <span className="y">{m.year}</span>
                <p>{m.to ? <Link to={m.to}>{m.text}</Link> : m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
