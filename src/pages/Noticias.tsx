import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHead from '../components/PageHead';
import { PhotoGrid } from '../components/Gallery';
import { EventItem, PostCard, PostText } from '../components/BlogParts';
import NotFoundPage from './PaginaNaoEncontrada';
import { asset, formatDate } from '../lib/asset';
import { excerpt, FACEBOOK_URL, findPost, pastEvents, posts, upcomingEvents } from '../lib/blog';

const PAGE = 12;

const facebookLink = (
  <a href={FACEBOOK_URL} target="_blank" rel="noopener">
    página da ADR Loureiro no Facebook
  </a>
);

/** News posts and events from the Facebook page, on one page. */
export default function NewsPage() {
  const [count, setCount] = useState(PAGE + 1);
  const upcoming = upcomingEvents();
  const past = pastEvents().slice(0, 8);
  const [first, ...rest] = posts;

  return (
    <>
      <PageHead title="Notícias e Eventos" lede="O que se passa na Associação: as publicações e os eventos da nossa página do Facebook." />

      {!first && !upcoming.length && !past.length ? (
        <section className="section">
          <div className="wrap">
            <div className="empty">
              <p>Ainda não há notícias nem eventos publicados aqui.</p>
              <p>Veja as últimas novidades na {facebookLink}.</p>
            </div>
          </div>
        </section>
      ) : (
        <>
          <section className="section" id="eventos">
            <div className="wrap">
              <h2>Próximos eventos</h2>
              {upcoming.length ? (
                <ul className="event-list">
                  {upcoming.map((e) => (
                    <EventItem key={e.id} e={e} />
                  ))}
                </ul>
              ) : (
                <div className="empty">
                  <p>Não há eventos marcados de momento. Os eventos são anunciados primeiro na {facebookLink}.</p>
                </div>
              )}
            </div>
          </section>

          <section className="section section-alt" id="publicacoes">
            <div className="wrap">
              <h2>Notícias</h2>
              {!first && (
                <div className="empty">
                  <p>Ainda não há notícias publicadas aqui. Veja as últimas na {facebookLink}.</p>
                </div>
              )}
              {first && (
                <article className="post-featured">
                  <Link to={`/noticias/${first.slug}`} tabIndex={-1} aria-hidden="true">
                    <img src={asset(first.images[0]?.src ?? '/img/anniversary-35-years.webp')} alt="" />
                  </Link>
                  <div>
                    <time dateTime={first.date}>{formatDate(first.date)}</time>
                    <h3>
                      <Link to={`/noticias/${first.slug}`}>{first.title}</Link>
                    </h3>
                    {first.body && <p>{excerpt(first, 320)}</p>}
                    <Link className="btn btn-line" to={`/noticias/${first.slug}`}>
                      Ler a notícia
                    </Link>
                  </div>
                </article>
              )}
              {rest.length > 0 && (
                <div className="posts" style={{ marginTop: '3rem' }}>
                  {rest.slice(0, count - 1).map((p) => (
                    <PostCard key={p.slug} p={p} />
                  ))}
                </div>
              )}
              {posts.length > count && (
                <button type="button" className="gallery-more" style={{ marginTop: '2rem' }} onClick={() => setCount(count + PAGE)}>
                  Mostrar mais notícias
                </button>
              )}
            </div>
          </section>

          {past.length > 0 && (
            <section className="section">
              <div className="wrap">
                <h2>Eventos anteriores</h2>
                <ul className="event-list">
                  {past.map((e) => (
                    <EventItem key={e.id} e={e} />
                  ))}
                </ul>
              </div>
            </section>
          )}
        </>
      )}
    </>
  );
}

export function NewsPostPage() {
  const { slug } = useParams();
  const i = findPost(slug);
  if (i < 0) return <NotFoundPage />;
  const p = posts[i];
  const newer = posts[i - 1];
  const older = posts[i + 1];
  const [cover, ...more] = p.images;

  return (
    <>
      <PageHead title={p.title} crumbs={[{ label: 'Notícias e Eventos', to: '/noticias' }]}>
        <p className="post-date">
          <time dateTime={p.date}>{formatDate(p.date)}</time>
        </p>
      </PageHead>
      <section className="section">
        <article className="wrap">
          <div className="prose">
            {cover && (
              <figure className="figure" style={{ marginTop: 0 }}>
                <img src={asset(cover.src)} alt="" width={cover.width} height={cover.height} />
              </figure>
            )}
            {p.body && <PostText text={p.body} />}
            {p.link && (
              <a className="link-card" href={p.link.url} target="_blank" rel="noopener">
                <strong>{p.link.title || p.link.url}</strong>
                {p.link.description && <span>{p.link.description}</span>}
                <small>{new URL(p.link.url).hostname.replace(/^www\./, '')}</small>
              </a>
            )}
            {p.video && (
              <p>
                <a href={p.facebookUrl ?? FACEBOOK_URL} target="_blank" rel="noopener">
                  Ver o vídeo no Facebook
                </a>
              </p>
            )}
          </div>
          {more.length > 0 && (
            <section className="gallery" aria-label="Fotografias">
              <h2>
                Fotografias <span>{p.images.length}</span>
              </h2>
              <PhotoGrid photos={p.images} name={p.title} limit={24} />
            </section>
          )}
          {p.facebookUrl && (
            <p style={{ marginTop: '2rem' }}>
              <a href={p.facebookUrl} target="_blank" rel="noopener">
                Ver e comentar no Facebook
              </a>
            </p>
          )}
          <nav className="post-nav" aria-label="Outras notícias">
            {older ? (
              <Link to={`/noticias/${older.slug}`} rel="prev">
                <small>Notícia anterior</small>
                {older.title}
              </Link>
            ) : (
              <span />
            )}
            {newer && (
              <Link to={`/noticias/${newer.slug}`} rel="next" className="next">
                <small>Notícia seguinte</small>
                {newer.title}
              </Link>
            )}
          </nav>
        </article>
      </section>
    </>
  );
}
