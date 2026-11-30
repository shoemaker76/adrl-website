import { asset, dayMonth, formatDate } from '../lib/asset';
import { facebook, postTitle, type FbEvent, type FbPost } from '../lib/facebook';

export function EventItem({ e }: { e: FbEvent }) {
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

export function PostItem({ p }: { p: FbPost }) {
  const title = postTitle(p.message);
  const rest = p.message.slice(p.message.indexOf(title) + title.length).trim();
  return (
    <article className="post">
      {p.image ? (
        <img src={asset(p.image)} alt="" loading="lazy" />
      ) : (
        <div className="post-noimg" aria-hidden="true">
          <img src={asset('/img/logo.webp')} alt="" loading="lazy" />
        </div>
      )}
      <time dateTime={p.created}>{formatDate(p.created)}</time>
      <h3>
        <a href={p.url} target="_blank" rel="noopener">
          {title || 'Publicação no Facebook'}
        </a>
      </h3>
      {rest && <p>{rest}</p>}
    </article>
  );
}

export function NoEvents() {
  return (
    <div className="empty">
      <p>Não há eventos marcados de momento.</p>
      <p>
        Os eventos da Associação são anunciados primeiro na{' '}
        <a href={facebook.pageUrl} target="_blank" rel="noopener">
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
        Veja as últimas publicações na{' '}
        <a href={facebook.pageUrl} target="_blank" rel="noopener">
          página da ADR Loureiro no Facebook
        </a>
        .
      </p>
    </div>
  );
}
