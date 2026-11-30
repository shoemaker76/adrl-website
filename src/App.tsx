import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Noticias from './pages/Noticias';
import Associacao from './pages/Associacao';
import Seccoes, { SeccaoPage } from './pages/Seccoes';
import Rota, { EdicaoPage, ResistenciaPage } from './pages/Rota';
import Atividades, { AtividadePage } from './pages/Atividades';
import Brinquedos from './pages/Brinquedos';
import Galeria from './pages/Galeria';
import Arquivo from './pages/Arquivo';
import Contactos from './pages/Contactos';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="noticias" element={<Noticias />} />
        <Route path="associacao" element={<Associacao />} />
        <Route path="seccoes" element={<Seccoes />} />
        <Route path="seccoes/:slug" element={<SeccaoPage />} />
        <Route path="rota-das-cortelhas" element={<Rota />} />
        <Route path="rota-das-cortelhas/3h-resistencia" element={<ResistenciaPage />} />
        <Route path="rota-das-cortelhas/:year" element={<EdicaoPage />} />
        <Route path="atividades" element={<Atividades />} />
        <Route path="atividades/:slug" element={<AtividadePage />} />
        <Route path="brinquedos" element={<Brinquedos />} />
        <Route path="galeria" element={<Galeria />} />
        <Route path="arquivo" element={<Arquivo />} />
        <Route path="contactos" element={<Contactos />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
