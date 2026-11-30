import { Link } from 'react-router-dom';
import { useTitle } from '../lib/useTitle';
import { useT } from '../lib/i18n';

type Crumb = { label: string; to: string };

type Props = {
  title: string;
  lede?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
};

export default function PageHead({ title, lede, crumbs = [], children }: Props) {
  useTitle(title);
  const t = useT();
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          {crumbs.length > 0 && (
            <nav className="crumbs" aria-label={t('Localização na página', 'You are here')}>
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
    </>
  );
}
