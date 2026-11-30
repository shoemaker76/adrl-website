import { useMemo } from 'react';

// A band of dry-stone courses, like the "cortelhas" (stone shelters and walls)
// that line the paths around Loureiro. Drawn once, deterministically.

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const SHADES = ['#d8d4ca', '#cdc8bb', '#e1ded6', '#c4bfb1', '#d3cfc3'];

type Props = { seed?: number; courses?: number; className?: string; bottom?: string };

export default function StoneCourse({ seed = 7, courses = 3, className = '', bottom = 'var(--papel)' }: Props) {
  const stones = useMemo(() => {
    const r = rng(seed);
    const W = 1200;
    const H = 16;
    const out: { points: string; fill: string }[] = [];
    for (let c = 0; c < courses; c++) {
      // upper courses are sparser, so the wall seems to rise out of the page
      const y0 = 8 + c * H;
      const sparse = c === 0 ? 0.45 : c === 1 ? 0.12 : 0;
      let x = -20 + r() * 30;
      while (x < W) {
        const w = 34 + r() * 70;
        const j = () => (r() - 0.5) * 4;
        if (r() >= sparse) {
          const top = y0 + 1.5 + j();
          const bot = y0 + H - 1 + j();
          const pts = [
            [x + 2 + j(), top],
            [x + w * (0.3 + r() * 0.4), top - 1 - r() * 2],
            [x + w - 2 + j(), top + j()],
            [x + w + j(), (top + bot) / 2],
            [x + w - 3 + j(), bot],
            [x + w * (0.3 + r() * 0.4), bot + 1],
            [x + 1 + j(), bot + j()],
            [x - 1 + j(), (top + bot) / 2],
          ];
          out.push({ points: pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' '), fill: SHADES[Math.floor(r() * SHADES.length)] });
        }
        x += w + 2 + r() * 3;
      }
    }
    return out;
  }, [seed, courses]);

  const h = 8 + courses * 16 + 6;
  return (
    <svg className={`stone-course ${className}`} viewBox={`0 0 1200 ${h}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <rect x="0" y={h - 9} width="1200" height="9" fill={bottom} />
      {stones.map((s, i) => (
        <polygon key={i} points={s.points} fill={s.fill} />
      ))}
    </svg>
  );
}
