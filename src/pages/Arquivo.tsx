import PageHead from '../components/PageHead';
import { DocList } from '../components/Blocks';
import { edicoesEspeciais, jornal, outros, planos, relatorios } from '../content/arquivo';

export default function Arquivo() {
  return (
    <>
      <PageHead title="Arquivo" lede="Planos e relatórios de actividades, e o jornal da Associação." />
      <section className="section">
        <div className="wrap prose">
          <h2 style={{ marginTop: 0 }}>Planos de actividades</h2>
          <DocList items={planos} />
          <h2>Relatórios de actividades</h2>
          <DocList items={relatorios} />
          <h2>Jornal da ADRL</h2>
          <DocList items={jornal} />
          <h3>Edições especiais</h3>
          <DocList items={edicoesEspeciais} />
          <h2>Outros documentos</h2>
          <DocList items={outros} />
        </div>
      </section>
    </>
  );
}
