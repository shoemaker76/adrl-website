import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { asset } from '../lib/asset';
import { links, site } from '../content/site';

const nav = [
  { to: '/blog', label: 'Blog' },
  { to: '/eventos', label: 'Eventos' },
  { to: '/associacao', label: 'A Associação' },
  { to: '/seccoes', label: 'Secções' },
  { to: '/rota-das-cortelhas', label: 'Rota das Cortelhas' },
  { to: '/atividades', label: 'Atividades' },
  { to: '/brinquedos', label: 'Brinquedos Populares' },
  { to: '/galeria', label: 'Galeria' },
  { to: '/arquivo', label: 'Arquivo' },
  { to: '/contactos', label: 'Contactos' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setOpen(false);
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#conteudo">
        Saltar para o conteúdo
      </a>
      <header className="site-header">
        <div className="wrap">
          <Link to="/" className="brand" aria-label="A.D.R. Loureiro — página inicial">
            <img src={asset('/img/logo.webp')} alt="" width="203" height="246" />
            <span>
              <strong>A.D.R. Loureiro</strong>
              <small>desde 1980</small>
            </span>
          </Link>
          <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? 'Fechar' : 'Menu'}
          </button>
          <nav id="menu" className={`site-nav ${open ? 'open' : ''}`} aria-label="Menu principal">
            <ul>
              {nav.map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to}>{n.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-brand">
            <img src={asset('/img/logo.webp')} alt="" width="203" height="246" loading="lazy" />
            <div>
              <h2>{site.name}</h2>
              <address>
                {site.address.map((l) => (
                  <div key={l}>{l}</div>
                ))}
                <div>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </div>
                <div>
                  Tel. <a href={`tel:+351${site.phone.replaceAll(' ', '')}`}>{site.phone}</a>
                </div>
              </address>
            </div>
          </div>
          <div>
            <h2>Siga-nos</h2>
            <ul>
              <li>
                <a href={site.facebook} target="_blank" rel="noopener">
                  Facebook — ADR Loureiro
                </a>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
              <li>
                <Link to="/eventos">Eventos</Link>
              </li>
              <li>
                <Link to="/contactos">Como chegar</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Ligações</h2>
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
