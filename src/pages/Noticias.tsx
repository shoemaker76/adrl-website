import PageHead from '../components/PageHead';
import { EventItem, NoEvents, NoPosts, PostItem } from '../components/Facebook';
import { facebook, pastEvents, upcomingEvents } from '../lib/facebook';
import { formatDate } from '../lib/asset';

export default function Noticias() {
  const upcoming = upcomingEvents();
  const past = pastEvents().slice(0, 6);
  return (
    <>
      <PageHead title="Notícias e Eventos" lede="O que se passa na Associação, actualizado a partir da nossa página no Facebook." />
      <section className="section">
        <div className="wrap">
          <h2>Próximos eventos</h2>
          {upcoming.length ? (
            <ul className="event-list">
              {upcoming.map((e) => (
                <EventItem key={e.id} e={e} />
              ))}
            </ul>
          ) : (
            <NoEvents />
          )}

          <h2 style={{ marginTop: '3.5rem' }}>Notícias</h2>
          {facebook.posts.length ? (
            <div className="posts">
              {facebook.posts.map((p) => (
                <PostItem key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <NoPosts />
          )}

          {past.length > 0 && (
            <>
              <h2 style={{ marginTop: '3.5rem' }}>Eventos anteriores</h2>
              <ul className="event-list">
                {past.map((e) => (
                  <EventItem key={e.id} e={e} />
                ))}
              </ul>
            </>
          )}

          {facebook.updated && (
            <p style={{ marginTop: '2.5rem', color: 'var(--tinta-suave)' }}>Actualizado a {formatDate(facebook.updated, true)}.</p>
          )}
        </div>
      </section>
    </>
  );
}
