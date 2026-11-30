import { Link, useParams } from 'react-router-dom';
import PageHead from '../components/PageHead';
import Blocks from '../components/Blocks';
import NotFound from './NotFound';
import { asset } from '../lib/asset';
import { seccoes } from '../content/seccoes';
import type { Page } from '../content/types';

export function IndexList({ items, base }: { items: Page[]; base: string }) {
  return (
    <ul className="index-list">
      {items.map((s) => (
        <li key={s.slug}>
          <Link to={`${base}/${s.slug}`}>
            <span className={`thumb ${s.cover ? '' : 'blank'}`}>
              <img src={asset(s.cover ?? '/img/logo.webp')} alt="" loading="lazy" />
            </span>
            <span>
              {s.date && <span className="year">{s.date}</span>}
              <h3>{s.title}</h3>
              <p>{s.summary}</p>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ContentPage({ page, crumb }: { page: Page; crumb: { label: string; to: string } }) {
  return (
    <>
      <PageHead title={page.title} lede={page.summary} crumbs={[crumb]} />
      <section className="section">
        <div className="wrap">
          <div className="prose">
            <Blocks blocks={page.body.filter((b) => b.type !== 'gallery')} />
          </div>
          <Blocks blocks={page.body.filter((b) => b.type === 'gallery')} />
        </div>
      </section>
    </>
  );
}

export default function Seccoes() {
  return (
    <>
      <PageHead title="Secções" lede="Cada secção tem um responsável e uma equipa de voluntários." />
      <section className="section">
        <div className="wrap">
          <IndexList items={seccoes} base="/seccoes" />
        </div>
      </section>
    </>
  );
}

export function SeccaoPage() {
  const { slug } = useParams();
  const s = seccoes.find((x) => x.slug === slug);
  if (!s) return <NotFound />;
  return <ContentPage page={s} crumb={{ label: 'Secções', to: '/seccoes' }} />;
}
