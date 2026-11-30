import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHead from '../components/PageHead';
import { PhotoGrid } from '../components/Gallery';
import { NoPosts, PostCard, PostText } from '../components/BlogParts';
import NotFoundPage from './PaginaNaoEncontrada';
import { asset, formatDate } from '../lib/asset';
import { excerpt, FACEBOOK_URL, findPost, posts } from '../lib/blog';

const PAGE = 12;

export default function BlogPage() {
  const [count, setCount] = useState(PAGE + 1);
  const [first, ...rest] = posts;
  return (
    <>
      <PageHead title="Blog" lede="Notícias e crónicas da Associação, publicadas também na nossa página do Facebook." />
      <section className="section">
        <div className="wrap">
          {!first && <NoPosts />}
          {first && (
            <article className="post-featured">
              <Link to={`/blog/${first.slug}`} tabIndex={-1} aria-hidden="true">
                <img src={asset(first.images[0]?.src ?? '/img/anniversary-35-years.webp')} alt="" />
              </Link>
              <div>
                <time dateTime={first.date}>{formatDate(first.date)}</time>
                <h2>
                  <Link to={`/blog/${first.slug}`}>{first.title}</Link>
                </h2>
                {first.body && <p>{excerpt(first, 320)}</p>}
                <Link className="btn btn-line" to={`/blog/${first.slug}`}>
                  Ler a publicação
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
              Mostrar mais publicações
            </button>
          )}
        </div>
      </section>
    </>
  );
}

export function BlogPostPage() {
  const { slug } = useParams();
  const i = findPost(slug);
  if (i < 0) return <NotFoundPage />;
  const p = posts[i];
  const newer = posts[i - 1];
  const older = posts[i + 1];
  const [cover, ...more] = p.images;

  return (
    <>
      <PageHead title={p.title} crumbs={[{ label: 'Blog', to: '/blog' }]}>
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
              <h2>Fotografias <span>{p.images.length}</span></h2>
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
          <nav className="post-nav" aria-label="Outras publicações">
            {older ? (
              <Link to={`/blog/${older.slug}`} rel="prev">
                <small>Publicação anterior</small>
                {older.title}
              </Link>
            ) : (
              <span />
            )}
            {newer && (
              <Link to={`/blog/${newer.slug}`} rel="next" className="next">
                <small>Publicação seguinte</small>
                {newer.title}
              </Link>
            )}
          </nav>
        </article>
      </section>
    </>
  );
}
