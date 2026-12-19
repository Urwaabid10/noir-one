import { useEffect } from 'react';
import { byId, defaultSize } from '../data';
import { useStore } from '../store';
import { HeartIcon } from '../components/Icons';
import { ProductCard } from '../components/ProductCard';

export function Wishlist() {
  const { wishlist, removeWish, add } = useStore();
  const items = wishlist.map(byId).filter((p) => p !== undefined);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main className="mx-auto max-w-[1280px] px-6 pt-8">
      <div className="flex items-baseline gap-3">
        <h1 className="h-page">Wishlist</h1>
        <span className="text-sm text-muted">{items.length} {items.length === 1 ? 'piece' : 'pieces'}</span>
      </div>
      {items.length === 0 ? (
        <div className="mt-6 flex flex-col items-center gap-3 rounded-card border border-hair px-6 py-16 text-center">
          <HeartIcon size={32} stroke="#ff385c" />
          <p className="m-0 font-semibold">Nothing saved yet</p>
          <p className="m-0 text-sm text-muted">Tap the heart on any piece to keep it here.</p>
          <a href="#/shop?list=best" className="btn-primary mt-2 no-underline">Browse bestsellers</a>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-8 min-[421px]:grid-cols-2 desk:grid-cols-4">
          {items.map((p) => (
            <div key={p.id} className="flex flex-col gap-3">
              <ProductCard product={p} />
              <div className="flex gap-2">
                <button
                  type="button"
                  className="btn-primary h-11 flex-1 text-sm"
                  disabled={p.stock === 0}
                  onClick={() => { removeWish(p.id); add(p, p.hero, defaultSize(p)); }}
                >
                  {p.stock === 0 ? 'Sold out' : 'Move to bag'}
                </button>
                <button type="button" className="h-11 rounded-lg border border-hair px-4 text-sm font-medium hover:bg-soft" onClick={() => removeWish(p.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
