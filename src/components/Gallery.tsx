import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import galleries from '../data/galleries.json';
import { asset } from '../lib/asset';

type Photo = { src: string; thumb: string; width: number; height: number };
type GalleryData = { title: string; photos: Photo[] };

export const allGalleries = galleries as Record<string, GalleryData>;

type Props = { id: string; title?: string; limit?: number; headingLevel?: 2 | 3 };

export default function Gallery({ id, title, limit = 12, headingLevel = 3 }: Props) {
  const g = allGalleries[id];
  const [index, setIndex] = useState(-1);
  const [expanded, setExpanded] = useState(false);
  if (!g || g.photos.length === 0) return null;

  const name = title ?? g.title;
  const shown = expanded ? g.photos : g.photos.slice(0, limit);
  const H = `h${headingLevel}` as const;

  return (
    <section className="gallery" aria-label={`Fotografias: ${name}`}>
      <H>
        {name} <span>{g.photos.length} fotografias</span>
      </H>
      <div className="gallery-grid">
        {shown.map((p, i) => (
          <button key={p.src} type="button" onClick={() => setIndex(i)} aria-label={`Abrir fotografia ${i + 1} de ${g.photos.length}`}>
            <img src={asset(p.thumb)} alt="" loading="lazy" decoding="async" width={p.width} height={p.height} />
          </button>
        ))}
      </div>
      {g.photos.length > limit && !expanded && (
        <button type="button" className="gallery-more" onClick={() => setExpanded(true)}>
          Mostrar as {g.photos.length} fotografias
        </button>
      )}
      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={g.photos.map((p) => ({ src: asset(p.src), width: p.width, height: p.height, alt: name }))}
        labels={{ Previous: 'Anterior', Next: 'Seguinte', Close: 'Fechar', Lightbox: name, Carousel: 'Fotografias' }}
      />
    </section>
  );
}
