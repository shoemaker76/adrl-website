import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/Inicio';
import NewsPage, { NewsPostPage } from './pages/Noticias';
import BoardPage from './pages/OrgaosSociais';
import HeritagePage from './pages/Patrimonio';
import SectionsPage, { SectionPage } from './pages/Seccoes';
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
        <Route path="orgaos-sociais" element={<BoardPage />} />
        <Route path="patrimonio" element={<HeritagePage />} />
        <Route path="seccoes" element={<SectionsPage />} />
        <Route path="seccoes/:slug" element={<SectionPage />} />
        <Route path="memorias" element={<MemoriesPage />} />
        <Route path="memorias/:slug" element={<MemoryPage />} />
        <Route path="brinquedos" element={<ToysPage />} />
        <Route path="contactos" element={<ContactsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
