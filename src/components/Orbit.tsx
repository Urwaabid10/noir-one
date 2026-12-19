import { useCallback, useEffect, useRef, useState } from 'react';
import { byId, CATEGORIES, METALS, type MetalKey } from '../data';
import { usePrefersReducedMotion, useStore } from '../store';
import { ChevronLeft, ChevronRight, PauseIcon, PlayIcon } from './Icons';
import { ProductPhoto } from './Photo';

const ITEMS: [string, MetalKey][] = (
  [
    'laurel-vine-set', 'rani-pearl-bridal-set', 'midnight-drop-set', 'blossom-drape-choker',
    'bow-tassel-earrings', 'frost-vine-set', 'ribbon-bow-suite', 'velvet-jhumka-bangles',
    'fleur-chain', 'heritage-kundan-set', 'lilac-hair-vine', 'petite-bow-necklace',
  ]
).map((id) => [id, byId(id)!.hero]);
const N = ITEMS.length;
const STEP = (Math.PI * 2) / N;

const frontOf = (rot: number) => {
  let best = 0, bc = -2;
  for (let i = 0; i < N; i++) { const c = Math.cos(rot + i * STEP); if (c > bc) { bc = c; best = i; } }
  return best;
};

/**
 * Signature hero: pieces on pedestals revolving on an elliptical shelf.
 * The animation writes transforms straight to the DOM each frame (no React re-render),
 * so it stays at 60fps; React state only changes when the front piece changes.
 */
export function Orbit() {
  const { setQuick, quick, drawerOpen, searchOpen } = useStore();
  const reduced = usePrefersReducedMotion();
  const rot = useRef(0);
  const target = useRef<number | null>(null);
  const drag = useRef<{ x: number; start: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);
  const els = useRef<(HTMLButtonElement | null)[]>([]);
  const [front, setFront] = useState(0);
  const frontRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const idle = !paused && !hover && !quick && !drawerOpen && !searchOpen && !reduced;
  const idleRef = useRef(idle);
  idleRef.current = idle;

  const paint = useCallback(() => {
    for (let i = 0; i < N; i++) {
      const el = els.current[i];
      if (!el) continue;
      const th = rot.current + i * STEP;
      const c = Math.cos(th), s = Math.sin(th);
      const depth = (c + 1) / 2;
      el.style.left = `${50 + s * 40}%`;
      el.style.top = `${40 + c * 16}%`;
      el.style.transform = `translate(-50%, -50%) scale(${0.46 + 0.54 * depth})`;
      el.style.zIndex = String(Math.round(depth * 100));
      el.style.opacity = String(0.4 + 0.6 * depth);
      el.style.filter = `blur(${((1 - depth) * 1.6).toFixed(2)}px)`;
    }
    const f = frontOf(rot.current);
    if (f !== frontRef.current) { frontRef.current = f; setFront(f); }
  }, []);

  useEffect(() => {
    let raf = 0, last = 0;
    const tick = (t: number) => {
      const dt = last ? Math.min(50, t - last) : 16;
      last = t;
      if (!drag.current) {
        if (target.current !== null) {
          const d = target.current - rot.current;
          if (Math.abs(d) < 0.003) { rot.current = target.current; target.current = null; }
          else rot.current += d * Math.min(1, dt / 110);
        } else if (idleRef.current) {
          rot.current -= dt * 0.00016;
        }
      }
      paint();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paint]);

  const bring = (i: number) => {
    const th = rot.current + i * STEP;
    target.current = rot.current - Math.atan2(Math.sin(th), Math.cos(th));
    if (reduced) { rot.current = target.current; target.current = null; paint(); }
  };
  const open = (i: number) => setQuick({ id: ITEMS[i][0], metal: ITEMS[i][1] });

  const fp = byId(ITEMS[front][0])!;

  return (
    <>
      {/* Desktop and tablet: the revolving shelf */}
      <div
        className="relative isolate mt-8 hidden h-[540px] touch-pan-y overflow-hidden rounded-strip bg-stage select-none tab:block"
        style={{ cursor: drag.current ? 'grabbing' : 'grab' }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onPointerDown={(e) => { drag.current = { x: e.clientX, start: rot.current, moved: false }; target.current = null; }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 5) d.moved = true;
          rot.current = d.start + dx * 0.005;
        }}
        onPointerUp={() => {
          const d = drag.current;
          drag.current = null;
          if (d?.moved) {
            justDragged.current = true;
            setTimeout(() => { justDragged.current = false; }, 0);
            bring(frontOf(rot.current));
          }
        }}
        onPointerLeave={() => { if (drag.current) { drag.current = null; bring(frontOf(rot.current)); } }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') { e.preventDefault(); bring((frontRef.current + 1) % N); }
          if (e.key === 'ArrowRight') { e.preventDefault(); bring((frontRef.current + N - 1) % N); }
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured pieces"
      >
        <img
          src="./brand/boutique.jpg"
          srcSet="./brand/boutique-1000.jpg 1000w, ./brand/boutique.jpg 2000w"
          sizes="(min-width: 1128px) 1080px, 100vw"
          alt=""
          aria-hidden="true"
          draggable={false}
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 size-full object-cover object-[50%_60%]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-canvas/10 via-transparent to-canvas/85" />
        <div className="pointer-events-none absolute inset-x-[8%] top-[22%] h-[52%] rounded-[50%] border border-paper/70" />
        {ITEMS.map(([id], i) => {
          const p = byId(id)!;
          return (
            <button
              key={id}
              ref={(el) => { els.current[i] = el; }}
              type="button"
              aria-label={i === front ? `Explore ${p.name}` : `Bring ${p.name} forward`}
              onClick={() => { if (justDragged.current) return; if (i === frontRef.current) open(i); else bring(i); }}
              className="absolute size-[170px] desk:size-[210px] rounded-card will-change-transform"
              style={{ left: '50%', top: '40%' }}
            >
              <span className="absolute inset-x-[6%] bottom-1 h-7 rounded-[50%] border border-hair bg-canvas" />
              <span className="absolute inset-x-[14%] top-0 bottom-[18px] block overflow-hidden rounded-card bg-strong shadow-float">
                <ProductPhoto product={p} eager />
              </span>
            </button>
          );
        })}
        <div className="pointer-events-none absolute bottom-[22px] left-1/2 z-[200] flex -translate-x-1/2 flex-col items-center gap-0.5 text-center" aria-live="polite">
          <span className="leading-tight font-semibold">{fp.name}</span>
          <span className="text-sm text-muted">{CATEGORIES[fp.category]} · {METALS[ITEMS[front][1]].name}</span>
          <button type="button" onClick={() => open(front)} className="pointer-events-auto mt-2 h-9 rounded-full border border-ink bg-canvas px-4 text-sm font-medium hover:shadow-float">
            Tap to explore
          </button>
        </div>
        <div className="absolute right-6 bottom-6 z-[200] flex gap-2">
          {[
            { label: paused ? 'Play rotation' : 'Pause rotation', icon: paused ? <PlayIcon /> : <PauseIcon />, on: () => setPaused((v) => !v) },
            { label: 'Previous piece', icon: <ChevronLeft />, on: () => bring((frontRef.current + 1) % N) },
            { label: 'Next piece', icon: <ChevronRight />, on: () => bring((frontRef.current + N - 1) % N) },
          ].map((b) => (
            <button key={b.label} type="button" aria-label={b.label} onClick={b.on} className="flex size-11 items-center justify-center rounded-full border border-hair bg-canvas hover:shadow-float">
              {b.icon}
            </button>
          ))}
        </div>
      </div>

      {/* Phones: a swipe carousel with the active piece centred */}
      <div className="no-scrollbar -mx-6 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[12%] pb-2 tab:hidden" aria-label="Featured pieces">
        {ITEMS.map(([id], i) => {
          const p = byId(id)!;
          return (
            <button key={id} type="button" onClick={() => open(i)} className="flex shrink-0 basis-[76%] snap-center flex-col gap-2 text-center">
              <span className="block aspect-square w-full overflow-hidden rounded-card bg-strong"><ProductPhoto product={p} /></span>
              <span className="font-semibold">{p.name}</span>
              <span className="-mt-2 text-sm text-muted">{CATEGORIES[p.category]} · Tap to explore</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
