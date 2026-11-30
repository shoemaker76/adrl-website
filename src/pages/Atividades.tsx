import { useParams } from 'react-router-dom';
import PageHead from '../components/PageHead';
import NotFoundPage from './PaginaNaoEncontrada';
import { ContentPage, IndexList } from './Seccoes';
import { activities } from '../content/activities';

export default function ActivitiesPage() {
  return (
    <>
      <PageHead title="Atividades" lede="Festas, torneios, caminhadas e projectos que a Associação organizou ao longo dos anos." />
      <section className="section">
        <div className="wrap">
          <IndexList items={activities} base="/atividades" />
        </div>
      </section>
    </>
  );
}

export function ActivityPage() {
  const { slug } = useParams();
  const a = activities.find((x) => x.slug === slug);
  if (!a) return <NotFoundPage />;
  return <ContentPage page={a} crumb={{ label: 'Atividades', to: '/atividades' }} />;
}
