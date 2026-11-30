import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import galleries from '../data/galleries.json';
import { asset } from '../lib/asset';

export type Photo = { src: string; thumb: string; width: number; height: number };
type GalleryData = { title: string; photos: Photo[] };

export const allGalleries = galleries as Record<string, GalleryData>;

/** Thumbnail grid that opens a full-screen viewer. */
export function PhotoGrid({ photos, name, limit = 12 }: { photos: Photo[]; name: string; limit?: number }) {
  const [index, setIndex] = useState(-1);
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? photos : photos.slice(0, limit);
  return (
    <>
      <div className="gallery-grid">
        {shown.map((p, i) => (
          <button key={p.src} type="button" onClick={() => setIndex(i)} aria-label={`Abrir fotografia ${i + 1} de ${photos.length}`}>
            <img src={asset(p.thumb)} alt="" loading="lazy" decoding="async" width={p.width} height={p.height} />
          </button>
        ))}
      </div>
      {photos.length > limit && !expanded && (
        <button type="button" className="gallery-more" onClick={() => setExpanded(true)}>
          Mostrar as {photos.length} fotografias
        </button>
      )}
      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={photos.map((p) => ({ src: asset(p.src), width: p.width, height: p.height, alt: name }))}
        labels={{ Previous: 'Anterior', Next: 'Seguinte', Close: 'Fechar', Lightbox: name, Carousel: 'Fotografias' }}
      />
    </>
  );
}

type Props = { id: string; title?: string; limit?: number; headingLevel?: 2 | 3 };

export default function Gallery({ id, title, limit = 12, headingLevel = 3 }: Props) {
  const g = allGalleries[id];
  if (!g || g.photos.length === 0) return null;
  const name = title ?? g.title;
  const H = `h${headingLevel}` as const;
  return (
    <section className="gallery" aria-label={`Fotografias: ${name}`}>
      <H>
        {name} <span>{g.photos.length} fotografias</span>
      </H>
      <PhotoGrid photos={g.photos} name={name} limit={limit} />
    </section>
  );
}
