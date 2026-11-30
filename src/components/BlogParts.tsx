import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { asset, dayMonth, formatDate } from '../lib/asset';
import { excerpt, FACEBOOK_URL, type CalendarEvent, type Post } from '../lib/blog';

export function PostCard({ p }: { p: Post }) {
  const img = p.images[0];
  return (
    <article className="post">
      <Link to={`/noticias/${p.slug}`} tabIndex={-1} aria-hidden="true">
        {img ? (
          <img src={asset(img.thumb)} alt="" loading="lazy" />
        ) : (
          <div className="post-no-image">
            <img src={asset('/logo.webp')} alt="" loading="lazy" />
          </div>
        )}
      </Link>
      <time dateTime={p.date}>{formatDate(p.date)}</time>
      <h3>
        <Link to={`/noticias/${p.slug}`}>{p.title}</Link>
      </h3>
      {p.body && <p>{excerpt(p)}</p>}
    </article>
  );
}

export function EventItem({ e }: { e: CalendarEvent }) {
  const d = dayMonth(e.start);
  return (
    <li className="event">
      <div className="event-date" aria-hidden="true">
        <strong>{d.day}</strong>
        <span>{d.month}</span>
      </div>
      <div>
        <h3>
          <a href={e.url} target="_blank" rel="noopener">
            {e.name}
          </a>
        </h3>
        <p className="event-meta">
          <time dateTime={e.start}>{formatDate(e.start, true)}</time>
          {e.place && <> — {e.place}</>}
        </p>
        {e.description && <p className="event-desc">{e.description}</p>}
      </div>
      {e.image && <img src={asset(e.image)} alt="" loading="lazy" />}
    </li>
  );
}

export function NoEvents() {
  return (
    <div className="empty">
      <p>Não há eventos marcados de momento.</p>
      <p>
        Os eventos da Associação são anunciados primeiro na{' '}
        <a href={FACEBOOK_URL} target="_blank" rel="noopener">
          página da ADR Loureiro no Facebook
        </a>
        .
      </p>
    </div>
  );
}

export function NoPosts() {
  return (
    <div className="empty">
      <p>Ainda não há notícias publicadas aqui.</p>
      <p>
        Veja as últimas notícias na{' '}
        <a href={FACEBOOK_URL} target="_blank" rel="noopener">
          página da ADR Loureiro no Facebook
        </a>
        .
      </p>
    </div>
  );
}

const URL_RE = /(https?:\/\/[^\s]+[^\s.,;:!?)"'»])/g;

/** Turns plain post text into paragraphs, keeping line breaks and making links clickable. */
export function PostText({ text }: { text: string }) {
  const paras = text.split(/\n\s*\n/).filter((p) => p.trim());
  return (
    <>
      {paras.map((para, i) => (
        <p key={i}>
          {para.split('\n').map((line, j) => (
            <Fragment key={j}>
              {j > 0 && <br />}
              {line.split(URL_RE).map((part, k) =>
                k % 2 === 1 ? (
                  <a key={k} href={part} target="_blank" rel="noopener">
                    {part.replace(/^https?:\/\/(www\.)?/, '')}
                  </a>
                ) : (
                  part
                ),
              )}
            </Fragment>
          ))}
        </p>
      ))}
    </>
  );
}
