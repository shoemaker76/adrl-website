import { useEffect, useRef, useState } from 'react';
import Lightbox, { type Slide } from 'yet-another-react-lightbox';
import Inline from 'yet-another-react-lightbox/plugins/inline';
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails';
import Counter from 'yet-another-react-lightbox/plugins/counter';
import Autoplay from 'yet-another-react-lightbox/plugins/slideshow';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/thumbnails.css';
import 'yet-another-react-lightbox/plugins/counter.css';
import 'yet-another-react-lightbox/plugins/captions.css';
import { asset } from '../lib/asset';
import { useLang, useT } from '../lib/i18n';

export type SlidePhoto = {
  src: string;
  /** smaller copy used for thumbnails */
  thumb?: string;
  width?: number;
  height?: number;
  alt: string;
  caption?: string;
};

const THUMB_EDGE = 520; // size of the generated thumbnails (scripts/build-assets.mjs)

function toSlide(p: SlidePhoto): Slide {
  const slide: Slide = { src: asset(p.src), alt: p.alt, description: p.caption, width: p.width, height: p.height };
  if (p.thumb && p.width && p.height) {
    const k = Math.min(1, THUMB_EDGE / Math.max(p.width, p.height));
    // lets the browser pick the small file where the photo is shown small
    slide.srcSet = [
      { src: asset(p.thumb), width: Math.round(p.width * k), height: Math.round(p.height * k) },
      { src: asset(p.src), width: p.width, height: p.height },
    ];
  }
  return slide;
}

const LABELS = {
  pt: {
    Previous: 'Fotografia anterior',
    Next: 'Fotografia seguinte',
    Close: 'Fechar',
    Play: 'Reproduzir',
    Pause: 'Pausa',
    'Zoom in': 'Aproximar',
    'Zoom out': 'Afastar',
    Carousel: 'Fotografias',
    Slide: 'Fotografia',
    'Photo gallery': 'Galeria de fotografias',
    'Show thumbnails': 'Mostrar miniaturas',
    'Hide thumbnails': 'Esconder miniaturas',
    Thumbnails: 'Miniaturas',
    Selected: 'Seleccionada',
    'Show captions': 'Mostrar legendas',
    'Hide captions': 'Esconder legendas',
  },
  en: {
    Previous: 'Previous photo',
    Next: 'Next photo',
    Close: 'Close',
    Play: 'Play',
    Pause: 'Pause',
    'Zoom in': 'Zoom in',
    'Zoom out': 'Zoom out',
    Carousel: 'Photos',
    Slide: 'Photo',
    'Photo gallery': 'Photo gallery',
    'Show thumbnails': 'Show thumbnails',
    'Hide thumbnails': 'Hide thumbnails',
    Thumbnails: 'Thumbnails',
    Selected: 'Selected',
    'Show captions': 'Show captions',
    'Hide captions': 'Hide captions',
  },
};

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Photo viewer for an event: a large slideshow (arrows, swipe, keyboard, play
 * button) with every photo in a thumbnail strip underneath to jump to. Clicking
 * the photo opens it full screen, with zoom.
 */
export default function Slideshow({ photos, title }: { photos: SlidePhoto[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const strip = useRef<HTMLOListElement>(null);
  const { lang } = useLang();
  const t = useT();
  const labels = LABELS[lang];
  const single = photos.length === 1;

  // keep the current thumbnail in view, scrolling only the strip
  useEffect(() => {
    const el = strip.current;
    const btn = el?.children[index] as HTMLElement | undefined;
    if (!el || !btn) return;
    el.scrollTo({ left: btn.offsetLeft - el.clientWidth / 2 + btn.clientWidth / 2, behavior: reducedMotion() ? 'auto' : 'smooth' });
  }, [index]);

  if (!photos.length) return null;
  const slides = photos.map(toSlide);

  return (
    <section className="slideshow" aria-label={t(`Fotografias: ${title}`, `Photos: ${title}`)}>
      <Lightbox
        index={index}
        slides={slides}
        plugins={single ? [Inline] : [Inline, Counter, Autoplay]}
        on={{ view: ({ index: i }) => setIndex(i), click: () => setOpen(true) }}
        carousel={{ padding: 0, spacing: 0, imageFit: 'contain', finite: single }}
        inline={{ className: 'slideshow-stage' }}
        slideshow={{ delay: 4000 }}
        render={single ? { buttonPrev: () => null, buttonNext: () => null } : undefined}
        labels={labels}
      />

      {!single && (
        <ol className="thumb-strip" ref={strip} aria-label={t('Escolher fotografia', 'Choose a photo')}>
          {photos.map((p, i) => (
            <li key={p.src + i}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={t(`Fotografia ${i + 1} de ${photos.length}`, `Photo ${i + 1} of ${photos.length}`)}
                aria-current={i === index ? 'true' : undefined}
              >
                <img src={asset(p.thumb ?? p.src)} alt="" loading="lazy" decoding="async" />
              </button>
            </li>
          ))}
        </ol>
      )}

      <p className="slideshow-hint">
        {single
          ? t('Clique na imagem para a ver em ecrã inteiro.', 'Click the image to see it full screen.')
          : t(
              `${photos.length} fotografias. Escolha uma miniatura, use as setas ou carregue em ▶ para ver em sequência. Clique na imagem para a ver em ecrã inteiro.`,
              `${photos.length} photos. Pick a thumbnail, use the arrows or press ▶ to play them in turn. Click the image to see it full screen.`,
            )}
      </p>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={slides}
        plugins={single ? [Zoom, Captions] : [Zoom, Thumbnails, Counter, Captions]}
        on={{ view: ({ index: i }) => setIndex(i) }}
        captions={{ descriptionTextAlign: 'center' }}
        labels={{ ...labels, Lightbox: title }}
      />
    </section>
  );
}
