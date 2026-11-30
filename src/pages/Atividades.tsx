import { useParams } from 'react-router-dom';
import PageHead from '../components/PageHead';
import NotFound from './NotFound';
import { ContentPage, IndexList } from './Seccoes';
import { atividades } from '../content/atividades';

export default function Atividades() {
  return (
    <>
      <PageHead title="Atividades" lede="Festas, torneios, caminhadas e projectos que a Associação organizou ao longo dos anos." />
      <section className="section">
        <div className="wrap">
          <IndexList items={atividades} base="/atividades" />
        </div>
      </section>
    </>
  );
}

export function AtividadePage() {
  const { slug } = useParams();
  const a = atividades.find((x) => x.slug === slug);
  if (!a) return <NotFound />;
  return <ContentPage page={a} crumb={{ label: 'Atividades', to: '/atividades' }} />;
}
