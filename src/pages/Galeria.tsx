import PageHead from '../components/PageHead';
import Gallery, { allGalleries } from '../components/Gallery';

const order = [
  'btt-2010-start',
  'btt-2010-course',
  'btt-2010-course-2',
  'btt-trails',
  'walk-2010',
  'walk-2010-2',
  'christmas',
  'childrens-day',
  'adrl-anniversary',
  'theatre',
  'medieval-fair',
  'exhibitions',
  'five-a-side',
  'river-descent',
  'paintball',
  'hike',
  'obidos-trip',
  'loureiro-activo',
  'blood-pressure',
  'rvcc',
  'idp-contract',
];

export default function GalleryPage() {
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
