import { Link } from 'react-router-dom';
import StoneCourse from './StoneCourse';
import { useTitle } from '../lib/useTitle';

type Crumb = { label: string; to: string };

export default function PageHead({ title, lede, crumbs = [], children }: { title: string; lede?: string; crumbs?: Crumb[]; children?: React.ReactNode }) {
  useTitle(title);
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          {crumbs.length > 0 && (
            <nav className="crumbs" aria-label="Localização na página">
              {crumbs.map((c, i) => (
                <span key={c.to}>
                  {i > 0 && ' / '}
                  <Link to={c.to}>{c.label}</Link>
                </span>
              ))}
            </nav>
          )}
          <h1>{title}</h1>
          {lede && <p>{lede}</p>}
          {children}
        </div>
      </header>
      <div style={{ background: 'var(--pinho)' }}>
        <StoneCourse seed={title.length * 31 + 3} courses={2} />
      </div>
    </>
  );
}
