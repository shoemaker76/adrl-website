import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHead from '../components/PageHead';
import { PhotoGrid } from '../components/Gallery';
import { EventItem, PostCard, PostText } from '../components/BlogParts';
import NotFoundPage from './PaginaNaoEncontrada';
import { asset, formatDate } from '../lib/asset';
import { excerpt, FACEBOOK_URL, findPost, pastEvents, posts, upcomingEvents } from '../lib/blog';
import { useLang, useT } from '../lib/i18n';

const PAGE = 12;

function FacebookLink() {
  const t = useT();
  return (
    <a href={FACEBOOK_URL} target="_blank" rel="noopener">
      {t('página da ADR Loureiro no Facebook', 'ADR Loureiro Facebook page')}
    </a>
  );
}

/** News posts and events from the Facebook page, on one page. */
export default function NewsPage() {
  const [count, setCount] = useState(PAGE + 1);
  const upcoming = upcomingEvents();
  const past = pastEvents().slice(0, 8);
  const [first, ...rest] = posts;
  const t = useT();
  const { lang } = useLang();

  return (
    <>
      <PageHead
        title={t('Notícias e Eventos', 'News and Events')}
        lede={t(
          'O que se passa na Associação: as publicações e os eventos da nossa página do Facebook.',
          'What’s happening at the Association: posts and events from our Facebook page, which are written in Portuguese.',
        )}
      />

      {!first && !upcoming.length && !past.length ? (
        <section className="section">
          <div className="wrap">
            <div className="empty">
              <p>{t('Ainda não há notícias nem eventos publicados aqui.', 'No news or events have been published here yet.')}</p>
              <p>
                {t('Veja as últimas novidades na', 'See the latest on the')} <FacebookLink />.
              </p>
            </div>
          </div>
        </section>
      ) : (
        <>
          <section className="section" id="eventos">
            <div className="wrap">
              <h2>{t('Próximos eventos', 'Upcoming events')}</h2>
              {upcoming.length ? (
                <ul className="event-list">
                  {upcoming.map((e) => (
                    <EventItem key={e.id} e={e} />
                  ))}
                </ul>
              ) : (
                <div className="empty">
                  <p>
                    {t('Não há eventos marcados de momento. Os eventos são anunciados primeiro na', 'There are no events planned right now. Events are announced first on the')} <FacebookLink />.
                  </p>
                </div>
              )}
            </div>
          </section>

          <section className="section section-alt" id="publicacoes">
            <div className="wrap">
              <h2>{t('Notícias', 'News')}</h2>
              {!first && (
                <div className="empty">
                  <p>
                    {t('Ainda não há notícias publicadas aqui. Veja as últimas na', 'No news has been published here yet. See the latest on the')} <FacebookLink />.
                  </p>
                </div>
              )}
              {first && (
                <article className="post-featured">
                  <Link to={`/noticias/${first.slug}`} tabIndex={-1} aria-hidden="true">
                    <img src={asset(first.images[0]?.src ?? '/img/anniversary-35-years.webp')} alt="" />
                  </Link>
                  <div>
                    <time dateTime={first.date}>{formatDate(first.date, false, lang)}</time>
                    <h3>
                      <Link to={`/noticias/${first.slug}`}>{first.title}</Link>
                    </h3>
                    {first.body && <p>{excerpt(first, 320)}</p>}
                    <Link className="btn btn-line" to={`/noticias/${first.slug}`}>
                      {t('Ler a notícia', 'Read more')}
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
                  {t('Mostrar mais notícias', 'Show more news')}
                </button>
              )}
            </div>
          </section>

          {past.length > 0 && (
            <section className="section">
              <div className="wrap">
                <h2>{t('Eventos anteriores', 'Past events')}</h2>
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
  const t = useT();
  const { lang } = useLang();
  const i = findPost(slug);
  if (i < 0) return <NotFoundPage />;
  const p = posts[i];
  const newer = posts[i - 1];
  const older = posts[i + 1];
  const [cover, ...more] = p.images;

  return (
    <>
      <PageHead title={p.title} crumbs={[{ label: t('Notícias e Eventos', 'News and Events'), to: '/noticias' }]}>
        <p className="post-date">
          <time dateTime={p.date}>{formatDate(p.date, false, lang)}</time>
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
                  {t('Ver o vídeo no Facebook', 'Watch the video on Facebook')}
                </a>
              </p>
            )}
          </div>
          {more.length > 0 && (
            <section className="gallery" aria-label={t('Fotografias', 'Photos')}>
              <h2>
                {t('Fotografias', 'Photos')} <span>{p.images.length}</span>
              </h2>
              <PhotoGrid photos={p.images} name={p.title} limit={24} />
            </section>
          )}
          {p.facebookUrl && (
            <p style={{ marginTop: '2rem' }}>
              <a href={p.facebookUrl} target="_blank" rel="noopener">
                {t('Ver e comentar no Facebook', 'View and comment on Facebook')}
              </a>
            </p>
          )}
          <nav className="post-nav" aria-label={t('Outras notícias', 'More news')}>
            {older ? (
              <Link to={`/noticias/${older.slug}`} rel="prev">
                <small>{t('Notícia anterior', 'Previous')}</small>
                {older.title}
              </Link>
            ) : (
              <span />
            )}
            {newer && (
              <Link to={`/noticias/${newer.slug}`} rel="next" className="next">
                <small>{t('Notícia seguinte', 'Next')}</small>
                {newer.title}
              </Link>
            )}
          </nav>
        </article>
      </section>
    </>
  );
}
