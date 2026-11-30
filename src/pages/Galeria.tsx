import PageHead from '../components/PageHead';
import Gallery, { allGalleries } from '../components/Gallery';

const order = [
  'btt-2010-partida',
  'btt-2010-percurso',
  'btt-2010-percurso-2',
  'btt-caminhos',
  'caminhada-2010',
  'caminhada-2010-2',
  'natal',
  'dia-crianca',
  'aniversario-adrl',
  'teatro',
  'feira-medieval',
  'exposicoes',
  'futebol-5',
  'descida-rio',
  'paintball',
  'passeio-pedestre',
  'excursao-obidos',
  'loureiro-activo',
  'tensao-arterial',
  'rvcc',
  'protocolo-idp',
];

export default function Galeria() {
  const total = order.reduce((n, id) => n + (allGalleries[id]?.photos.length ?? 0), 0);
  return (
    <>
      <PageHead title="Galeria" lede={`${total} fotografias de mais de uma década de vida da Associação.`} />
      <section className="section">
        <div className="wrap">
          {order.map((id) => (
            <Gallery key={id} id={id} limit={8} headingLevel={2} />
          ))}
        </div>
      </section>
    </>
  );
}
