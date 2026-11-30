import { Link, useParams } from 'react-router-dom';
import PageHead from '../components/PageHead';
import Blocks from '../components/Blocks';
import NotFoundPage from './PaginaNaoEncontrada';
import { asset } from '../lib/asset';
import { useContent } from '../content';
import { useT } from '../lib/i18n';
import type { Page } from '../content/types';

export function IndexList({ items, base }: { items: Page[]; base: string }) {
  return (
    <ul className="index-list">
      {items.map((s) => (
        <li key={s.slug}>
          <Link to={`${base}/${s.slug}`}>
            <span className={`thumb ${s.cover ? '' : 'blank'}`}>
              <img src={asset(s.cover ?? '/logo.webp')} alt="" loading="lazy" />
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

export default function SectionsPage() {
  const t = useT();
  const { sections } = useContent();
  return (
    <>
      <PageHead
        title={t('Secções', 'Sections')}
        lede={t('As áreas em que a Associação trabalha, ao serviço dos sócios e de toda a comunidade.', 'The areas the Association works in, for its members and the whole community.')}
      />
      <section className="section">
        <div className="wrap">
          <IndexList items={sections} base="/seccoes" />
        </div>
      </section>
    </>
  );
}

export function SectionPage() {
  const { slug } = useParams();
  const t = useT();
  const { sections } = useContent();
  const s = sections.find((x) => x.slug === slug);
  if (!s) return <NotFoundPage />;
  return <ContentPage page={s} crumb={{ label: t('Secções', 'Sections'), to: '/seccoes' }} />;
}
