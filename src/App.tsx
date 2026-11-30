import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/Inicio';
import NewsPage, { NewsPostPage } from './pages/Noticias';
import AssociationPage from './pages/Associacao';
import SectionsPage, { SectionPage } from './pages/Seccoes';
import CortelhasPage from './pages/RotaDasCortelhas';
import MemoriesPage, { MemoryPage } from './pages/Memorias';
import ToysPage from './pages/Brinquedos';
import ContactsPage from './pages/Contactos';
import NotFoundPage from './pages/PaginaNaoEncontrada';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="noticias" element={<NewsPage />} />
        <Route path="noticias/:slug" element={<NewsPostPage />} />
        {/* earlier addresses of the news and events pages */}
        <Route path="blog" element={<Navigate to="/noticias" replace />} />
        <Route path="blog/:slug" element={<OldAddress to={(p) => `/noticias/${p.slug}`} />} />
        <Route path="eventos" element={<Navigate to={{ pathname: '/noticias', hash: '#eventos' }} replace />} />
        <Route path="associacao" element={<AssociationPage />} />
        <Route path="seccoes" element={<SectionsPage />} />
        <Route path="seccoes/:slug" element={<SectionPage />} />
        <Route path="rota-das-cortelhas" element={<Navigate to="/memorias/rota-das-cortelhas" replace />} />
        <Route path="memorias" element={<MemoriesPage />} />
        <Route path="memorias/rota-das-cortelhas" element={<CortelhasPage />} />
        <Route path="memorias/:slug" element={<MemoryPage />} />
        {/* earlier addresses of past events */}
        <Route path="rota-das-cortelhas/3h-resistencia" element={<Navigate to="/memorias/3h-resistencia" replace />} />
        <Route path="rota-das-cortelhas/:year" element={<OldAddress to={(p) => `/memorias/rota-das-cortelhas-${p.year}`} />} />
        <Route path="atividades" element={<Navigate to="/memorias" replace />} />
        <Route path="atividades/:slug" element={<OldAddress to={(p) => `/memorias/${p.slug}`} />} />
        <Route path="brinquedos" element={<ToysPage />} />
        <Route path="galeria" element={<Navigate to="/memorias" replace />} />
        <Route path="contactos" element={<ContactsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

/** Redirects an earlier address, built from its parameters, to the current one. */
function OldAddress({ to }: { to: (params: Readonly<Record<string, string | undefined>>) => string }) {
  return <Navigate to={to(useParams())} replace />;
}
