import { Link } from 'react-router-dom';
import type { Block, Doc } from '../content/types';
import { asset, isExternal } from '../lib/asset';
import Gallery from './Gallery';

export function DocIcon() {
  return (
    <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true" focusable="false">
      <path d="M2 1h8l4 4v12H2z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M10 1v4h4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function SmartLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  if (isExternal(href)) {
    const file = !/^(https?:|mailto:|tel:)/.test(href);
    return (
      <a href={file ? asset(href) : href} className={className} {...(file || href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  );
}

export function DocList({ items, icon = true }: { items: Doc[]; icon?: boolean }) {
  return (
    <ul className="doc-list">
      {items.map((d) => (
        <li key={d.href + d.label}>
          <SmartLink href={d.href}>
            {icon && /\.pdf$/i.test(d.href) && <DocIcon />}
            {d.label}
            {/\.pdf$/i.test(d.href) && <span className="visually-hidden"> (PDF)</span>}
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return <p key={i}>{b.text}</p>;
          case 'h':
            return <h2 key={i}>{b.text}</h2>;
          case 'list':
            return (
              <ul key={i}>
                {b.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            );
          case 'img':
            return (
              <figure key={i} className={`figure ${b.wide ? '' : 'narrow'}`}>
                <img src={asset(b.src)} alt={b.alt} loading="lazy" decoding="async" />
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case 'gallery':
            return <Gallery key={i} id={b.id} title={b.title} />;
          case 'docs':
          case 'links':
            return (
              <div key={i}>
                {b.title && <h3>{b.title}</h3>}
                <DocList items={b.items} icon={b.type === 'docs'} />
              </div>
            );
          case 'facts':
            return (
              <dl key={i} className="facts">
                {b.items.map(([k, v]) => (
                  <div key={k} style={{ display: 'contents' }}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            );
          case 'team':
            return (
              <div key={i} className="team">
                {b.lead && (
                  <p>
                    <strong>Responsável:</strong> {b.lead}
                  </p>
                )}
                {b.members && (
                  <p>
                    <strong>Equipa:</strong> {b.members}
                  </p>
                )}
              </div>
            );
        }
      })}
    </>
  );
}
