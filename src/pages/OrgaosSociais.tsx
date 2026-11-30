import PageHead from '../components/PageHead';
import { asset } from '../lib/asset';
import { board, previousBoard, type BoardBody } from '../content/association';

function BoardList({ list }: { list: BoardBody[] }) {
  return (
    <div className="board">
      {list.map((o) => (
        <div key={o.name}>
          <h2>{o.name}</h2>
          <dl>
            {o.members.map(([role, name]) => (
              <div key={role + name}>
                <dt>{role}</dt>
                <dd>{name}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

export default function BoardPage() {
  return (
    <>
      <PageHead title="Órgãos Sociais" lede="A Direcção, a Assembleia Geral e o Conselho Fiscal da Associação." />
      <section className="section">
        <div className="wrap">
          <BoardList list={board} />
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <figure className="figure" style={{ margin: 0 }}>
            <img src={asset('/img/org-chart.webp')} alt="Organograma dos órgãos sociais 2014/2015" loading="lazy" style={{ maxWidth: '44rem' }} />
            <figcaption>Organograma — órgãos sociais 2014/2015.</figcaption>
          </figure>
          <details style={{ marginTop: '2.5rem' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 700 }}>Órgãos sociais anteriores</summary>
            <div style={{ marginTop: '1.5rem' }}>
              <BoardList list={previousBoard} />
            </div>
          </details>
        </div>
      </section>
    </>
  );
}
