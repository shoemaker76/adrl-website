import PageHead from '../components/PageHead';
import { DocList } from '../components/Blocks';
import { activityPlans, activityReports, newspaper, otherDocuments, specialEditions } from '../content/archive';

export default function ArchivePage() {
  return (
    <>
      <PageHead title="Arquivo" lede="Planos e relatórios de actividades, e o jornal da Associação." />
      <section className="section">
        <div className="wrap prose">
          <h2 style={{ marginTop: 0 }}>Planos de actividades</h2>
          <DocList items={activityPlans} />
          <h2>Relatórios de actividades</h2>
          <DocList items={activityReports} />
          <h2>Jornal da ADRL</h2>
          <DocList items={newspaper} />
          <h3>Edições especiais</h3>
          <DocList items={specialEditions} />
          <h2>Outros documentos</h2>
          <DocList items={otherDocuments} />
        </div>
      </section>
    </>
  );
}
