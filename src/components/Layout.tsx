import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { asset } from '../lib/asset';
import ThemeToggle from './ThemeToggle';
import LangToggle from './LangToggle';
import { site } from '../content/site';
import { useContent } from '../content';
import { useT } from '../lib/i18n';

const nav = [
  { to: '/noticias', pt: 'Notícias e Eventos', en: 'News and Events' },
  { to: '/orgaos-sociais', pt: 'Órgãos Sociais', en: 'Board' },
  { to: '/patrimonio', pt: 'Património', en: 'Heritage' },
  { to: '/seccoes', pt: 'Secções', en: 'Sections' },
  { to: '/memorias', pt: 'Memórias', en: 'Memories' },
  { to: '/brinquedos', pt: 'Brinquedos Populares', en: 'Traditional Toys' },
  { to: '/contactos', pt: 'Contactos', en: 'Contact' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const t = useT();
  const { links } = useContent();

  useEffect(() => {
    setOpen(false);
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#content">
        {t('Saltar para o conteúdo', 'Skip to content')}
      </a>
      <header className="site-header">
        <div className="wrap">
          <Link to="/" className="brand" aria-label={t('A.D.R. Loureiro — página inicial', 'A.D.R. Loureiro — home page')}>
            <img src={asset('/logo.webp')} alt="" width="203" height="246" />
            <span>
              <strong>A.D.R. Loureiro</strong>
              <small>{t('desde 1980', 'since 1980')}</small>
            </span>
          </Link>
          <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
            <span className="visually-hidden">{open ? t('Fechar menu', 'Close menu') : 'Menu'}</span>
          </button>
          <nav id="menu" className={`site-nav ${open ? 'open' : ''}`} aria-label={t('Menu principal', 'Main menu')}>
            <ul>
              {nav.map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to}>{t(n.pt, n.en)}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <LangToggle />
        </div>
      </header>

      <main id="content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-brand">
            <img src={asset('/logo.webp')} alt="" width="203" height="246" loading="lazy" />
            <div>
              <h2>{site.name}</h2>
              <address>
                {site.address.map((l) => (
                  <div key={l}>{l}</div>
                ))}
                <div>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </div>
              </address>
            </div>
          </div>
          <div>
            <h2>{t('Siga-nos', 'Follow us')}</h2>
            <ul>
              <li>
                <a href={site.facebook} target="_blank" rel="noopener">
                  Facebook — ADR Loureiro
                </a>
              </li>
              <li>
                <Link to="/noticias">{t('Notícias e eventos', 'News and events')}</Link>
              </li>
              <li>
                <Link to="/contactos">{t('Contactos', 'Contact')}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>{t('Ligações', 'Links')}</h2>
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wrap footer-bottom">© 1980–{new Date().getFullYear()} Associação Desportiva e Recreativa do Loureiro</div>
      </footer>
    </>
  );
}
