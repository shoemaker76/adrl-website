import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/Inicio';
import BlogPage, { BlogPostPage } from './pages/Blog';
import EventsPage from './pages/Eventos';
import AssociationPage from './pages/Associacao';
import SectionsPage, { SectionPage } from './pages/Seccoes';
import CortelhasPage, { EditionPage, EndurancePage } from './pages/RotaDasCortelhas';
import ActivitiesPage, { ActivityPage } from './pages/Atividades';
import ToysPage from './pages/Brinquedos';
import GalleryPage from './pages/Galeria';
import ArchivePage from './pages/Arquivo';
import ContactsPage from './pages/Contactos';
import NotFoundPage from './pages/PaginaNaoEncontrada';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:slug" element={<BlogPostPage />} />
        <Route path="eventos" element={<EventsPage />} />
        <Route path="noticias" element={<Navigate to="/blog" replace />} />
        <Route path="associacao" element={<AssociationPage />} />
        <Route path="seccoes" element={<SectionsPage />} />
        <Route path="seccoes/:slug" element={<SectionPage />} />
        <Route path="rota-das-cortelhas" element={<CortelhasPage />} />
        <Route path="rota-das-cortelhas/3h-resistencia" element={<EndurancePage />} />
        <Route path="rota-das-cortelhas/:year" element={<EditionPage />} />
        <Route path="atividades" element={<ActivitiesPage />} />
        <Route path="atividades/:slug" element={<ActivityPage />} />
        <Route path="brinquedos" element={<ToysPage />} />
        <Route path="galeria" element={<GalleryPage />} />
        <Route path="arquivo" element={<ArchivePage />} />
        <Route path="contactos" element={<ContactsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
