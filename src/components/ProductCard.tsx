import { useRef, useState } from 'react';
import { defaultSize, metaLine, money, type Product } from '../data';
import { hrefFor, useStore } from '../store';
import { PhotoHeart, StarIcon } from './Icons';
import { Piece, VIEWS } from './Piece';

export function ProductCard({ product: p }: { product: Product }) {
  const { isWished, toggleWish, add } = useStore();
  const [view, setView] = useState(0);
  const swipeX = useRef<number | null>(null);
  const swiped = useRef(false);
  const saved = isWished(p.id);
  const badge = p.stock === 0 ? 'Sold out' : p.badge;
  const v = VIEWS[view];

  return (
    <article className="group flex w-full flex-col gap-2.5">
      <div
        className="relative aspect-square w-full overflow-hidden rounded-card transition-[background,box-shadow] duration-300 group-hover:shadow-float"
        style={{ background: v.bg }}
        onPointerDown={(e) => { swipeX.current = e.clientX; swiped.current = false; }}
        onPointerUp={(e) => {
          if (swipeX.current === null) return;
          const dx = e.clientX - swipeX.current;
          swipeX.current = null;
          if (Math.abs(dx) > 30) {
            swiped.current = true;
            setView((i) => (i + (dx < 0 ? 1 : 2)) % 3);
          }
        }}
      >
        <a
          href={hrefFor({ name: 'product', id: p.id })}
          aria-label={`View ${p.name}, ${money(p.price)}`}
          className="absolute inset-0 rounded-card"
          onClick={(e) => { if (swiped.current) e.preventDefault(); }}
          draggable={false}
        >
          <span className="absolute inset-[12%] block transition-transform duration-500 ease-out" style={{ transform: v.tf }}>
            <Piece product={p} />
          </span>
        </a>
        {badge && (
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-canvas px-2.5 py-1.5 text-[11px] leading-[1.18] font-semibold shadow-float">
            {badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWish(p.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
          className="absolute top-1 right-1 flex size-11 items-center justify-center rounded-full"
        >
          <PhotoHeart saved={saved} />
        </button>
        <div className="absolute inset-x-0 bottom-1.5 flex justify-center">
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => setView(i)}
              aria-label={`Photo ${i + 1} of 3`}
              aria-current={i === view}
              className="flex size-[22px] items-center justify-center"
            >
              <span className={`size-1.5 rounded-full ${i === view ? 'bg-ink' : 'bg-ink/30'}`} />
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="m-0 text-base leading-tight font-semibold">
          <a href={hrefFor({ name: 'product', id: p.id })} className="text-ink no-underline hover:underline">{p.name}</a>
        </h3>
        <span className="flex items-center gap-1 text-sm whitespace-nowrap" aria-label={`Rated ${p.rating.toFixed(2)} out of 5`}>
          <StarIcon />
          {p.rating.toFixed(2)}
        </span>
      </div>
      <p className="-mt-1.5 mb-0 text-sm leading-[1.43] text-muted">{metaLine(p)}</p>
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold">{money(p.price)}</span>
        {p.stock > 0 ? (
          <button
            type="button"
            onClick={() => add(p, p.hero, defaultSize(p))}
            className="h-9 rounded-full border border-ink px-3.5 text-sm font-medium transition-colors hover:bg-soft"
          >
            Quick add
          </button>
        ) : (
          <span className="text-sm text-muted">Back soon</span>
        )}
      </div>
    </article>
  );
}
