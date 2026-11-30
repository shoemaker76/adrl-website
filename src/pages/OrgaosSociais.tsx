import PageHead from '../components/PageHead';
import { asset } from '../lib/asset';
import type { BoardBody } from '../content/association';
import { useContent } from '../content';
import { useT } from '../lib/i18n';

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
  const t = useT();
  const { board, previousBoard } = useContent();
  return (
    <>
      <PageHead
        title={t('Órgãos Sociais', 'Board')}
        lede={t('A Direcção, a Assembleia Geral e o Conselho Fiscal da Associação.', 'The Board of Directors, the General Assembly and the Audit Committee of the Association.')}
      />
      <section className="section">
        <div className="wrap">
          <BoardList list={board} />
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <figure className="figure" style={{ margin: 0 }}>
            <img src={asset('/img/org-chart.webp')} alt={t('Organograma dos órgãos sociais 2014/2015', 'Organisation chart of the 2014/2015 board')} loading="lazy" style={{ maxWidth: '44rem' }} />
            <figcaption>{t('Organograma — órgãos sociais 2014/2015.', 'Organisation chart — 2014/2015 board (in Portuguese).')}</figcaption>
          </figure>
          <details style={{ marginTop: '2.5rem' }}>
            <summary style={{ cursor: 'pointer', fontWeight: 700 }}>{t('Órgãos sociais anteriores', 'Previous board')}</summary>
            <div style={{ marginTop: '1.5rem' }}>
              <BoardList list={previousBoard} />
            </div>
          </details>
        </div>
      </section>
    </>
  );
}
