import { useEffect, useState } from 'react';
import { byId, CATEGORIES, defaultSize, METALS, money, PRODUCTS, sizeTitle, STONES, type MetalKey } from '../data';
import { hrefFor, navigate, useOverlay, useStore } from '../store';
import { CloseIcon, HeartIcon, MinusIcon, PlusIcon, SearchIcon, StarIcon } from './Icons';
import { Pills, Swatches } from './Options';
import { ProductPhoto } from './Photo';

/* ---------- Printed-style receipt, used in the bag and on order confirmation ---------- */

export interface ReceiptLine { qty: number; name: string; meta: string; price: string }

export function Receipt({ title, lines, rows, total, footer }: {
  title: string;
  lines: ReceiptLine[];
  rows: [string, string][];
  total: [string, string];
  footer?: string;
}) {
  return (
    <div className="w-full">
      <div className="rounded-t-card bg-paper px-6 pt-7 pb-5 shadow-float [font-variant-numeric:tabular-nums]">
        <div className="flex flex-col items-center gap-1 text-center">
          <img src="./brand/noir-one-mark.png" alt="" className="h-9 w-auto" />
          <img src="./brand/noir-one-wordmark.png" alt="NOIR-ONE" className="h-3.5 w-auto" />
          <span className="mt-1.5 text-[13px] text-muted">{title}</span>
        </div>
        <div className="my-4 border-t border-dashed border-line" />
        {lines.map((l, i) => (
          <div key={i} className="flex justify-between gap-3 py-1 text-sm">
            <span>
              {l.qty} × {l.name}
              <span className="block text-[13px] text-muted">{l.meta}</span>
            </span>
            <span>{l.price}</span>
          </div>
        ))}
        <div className="my-3 border-t border-dashed border-line" />
        {rows.map(([a, b]) => (
          <div key={a} className="flex justify-between py-0.5 text-sm"><span>{a}</span><span>{b}</span></div>
        ))}
        <div className="flex justify-between pt-2 font-bold"><span>{total[0]}</span><span>{total[1]}</span></div>
        {footer && (
          <>
            <div className="my-3 border-t border-dashed border-line" />
            <p className="m-0 text-[13px] whitespace-pre-line text-muted">{footer}</p>
          </>
        )}
      </div>
      <div className="receipt-edge" aria-hidden="true" />
    </div>
  );
}

export function useCartLines() {
  const { cart } = useStore();
  return cart.flatMap((l) => {
    const p = byId(l.id);
    if (!p) return [];
    return [{ line: l, product: p, meta: `${METALS[l.metal].name} · ${l.size}`, price: money(p.price * l.qty) }];
  });
}

/* ---------- Cart drawer ---------- */

export function CartDrawer() {
  const { drawerOpen, setDrawerOpen, setQty, cartCount, subtotal, inBag } = useStore();
  const [asReceipt, setAsReceipt] = useState(false);
  const lines = useCartLines();
  const close = () => setDrawerOpen(false);
  useOverlay(drawerOpen, close);
  useEffect(() => { if (!drawerOpen) setAsReceipt(false); }, [drawerOpen]);
  if (!drawerOpen) return null;
  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <div className="fixed inset-0 z-[100]">
      <button type="button" aria-label="Close bag" className="absolute inset-0 cursor-default bg-ink/50" onClick={close} />
      <aside role="dialog" aria-modal="true" aria-label="Your bag" className="absolute inset-y-0 right-0 flex w-[min(440px,100%)] animate-[slide_.28s_ease-out] flex-col rounded-l-card bg-canvas">
        <style>{'@keyframes slide{from{transform:translateX(100%)}to{transform:none}}'}</style>
        <div className="flex items-center justify-between border-b border-hair px-6 py-5">
          <h2 className="h-section">
            Your bag <span className="text-sm font-normal text-muted">{cartCount} {cartCount === 1 ? 'item' : 'items'}</span>
          </h2>
          <button type="button" autoFocus className="btn-icon bg-strong" aria-label="Close bag" onClick={close}><CloseIcon /></button>
        </div>
        <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-6 py-4">
          {cartCount === 0 && (
            <div className="flex flex-col items-center gap-3 py-12 text-center">
              <p className="m-0 font-semibold">Your bag is empty</p>
              <a href="#/shop?list=best" onClick={close} className="btn-primary no-underline">Shop bestsellers</a>
            </div>
          )}
          {cartCount > 0 && !asReceipt && lines.map(({ line, product, meta, price }) => (
            <div key={line.key} className="flex gap-3.5 border-b border-hair-soft pb-4">
              <a href={hrefFor({ name: 'product', id: product.id })} onClick={close} className="size-22 shrink-0 overflow-hidden rounded-card bg-strong" aria-label={product.name}>
                <ProductPhoto product={product} />
              </a>
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <div className="flex justify-between gap-2"><span className="leading-tight font-semibold">{product.name}</span><span className="font-semibold">{price}</span></div>
                <span className="-mt-1 text-sm text-muted">{meta}</span>
                {inBag(product.id) >= product.stock && <span className="-mt-1 text-xs font-semibold text-accent-ink">Only {product.stock} in stock</span>}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    <button type="button" className="flex size-9 items-center justify-center rounded-full bg-strong" aria-label={`Decrease quantity of ${product.name}`} onClick={() => setQty(line.key, -1)}><MinusIcon /></button>
                    <span aria-live="polite" className="min-w-7 text-center font-semibold">{line.qty}</span>
                    <button type="button" disabled={inBag(product.id) >= product.stock} className="flex size-9 items-center justify-center rounded-full bg-strong disabled:opacity-40" aria-label={`Increase quantity of ${product.name}`} onClick={() => setQty(line.key, 1)}><PlusIcon /></button>
                  </div>
                  <button type="button" className="py-2 text-sm text-body hover:underline" onClick={() => setQty(line.key, -line.qty)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
          {cartCount > 0 && asReceipt && (
            <Receipt
              title={`Order summary · ${today}`}
              lines={lines.map((l) => ({ qty: l.line.qty, name: l.product.name, meta: l.meta, price: l.price }))}
              rows={[['Items', String(cartCount)], ['Standard shipping', 'Free']]}
              total={['Subtotal', money(subtotal)]}
            />
          )}
        </div>
        {cartCount > 0 && (
          <div className="flex flex-col gap-2.5 border-t border-hair px-6 pt-4 pb-6">
            <div className="flex justify-between font-semibold"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <span className="-mt-1.5 text-sm text-muted">Standard shipping is free. Express options at checkout.</span>
            <a href="#/checkout" onClick={close} className="btn-primary w-full no-underline">Checkout</a>
            <button type="button" aria-pressed={asReceipt} onClick={() => setAsReceipt((v) => !v)} className="h-10 text-sm font-semibold hover:underline">
              {asReceipt ? 'Back to bag' : 'View order summary as receipt'}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

/* ---------- Quick view (opened from the revolving gallery) ---------- */

export function QuickViewModal() {
  const { quick, setQuick, add, isWished, toggleWish, inBag } = useStore();
  const p = quick ? byId(quick.id) : undefined;
  const [metal, setMetal] = useState<MetalKey>('gold');
  const [size, setSize] = useState('');
  const close = () => setQuick(null);
  useOverlay(!!p, close);
  useEffect(() => {
    if (p && quick) { setMetal(quick.metal); setSize(defaultSize(p)); }
  }, [quick, p]);
  if (!p) return null;
  const saved = isWished(p.id);

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 tab:p-6">
      <button type="button" aria-label="Close" className="absolute inset-0 cursor-default bg-ink/50" onClick={close} />
      <div role="dialog" aria-modal="true" aria-label={p.name} className="relative grid max-h-[calc(100%-16px)] w-[min(880px,100%)] grid-cols-1 gap-8 overflow-y-auto rounded-card bg-canvas p-6 tab:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-card bg-strong">
          <ProductPhoto product={p} eager />
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <span className="pt-2.5 text-sm text-muted">{CATEGORIES[p.category]}</span>
            <button type="button" autoFocus className="btn-icon shrink-0 bg-strong" aria-label="Close" onClick={close}><CloseIcon /></button>
          </div>
          <h2 className="-mt-3 mb-0 text-[22px] leading-[1.16] font-medium tracking-[-0.44px]">{p.name}</h2>
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold">{money(p.price)}</span>
            <span className="flex items-center gap-1 text-sm"><StarIcon />{p.rating.toFixed(2)} · {p.reviews} reviews</span>
          </div>
          <p className="m-0 text-sm leading-[1.43] text-body">{p.description}</p>
          <Swatches product={p} value={metal} onChange={setMetal} />
          <Pills label={sizeTitle(p)} options={p.sizes} value={size} onChange={setSize} />
          <div className="mt-1 flex gap-2">
            <button type="button" className="btn-primary flex-1" disabled={p.stock === 0 || inBag(p.id) >= p.stock} onClick={() => add(p, metal, size)}>
              {p.stock === 0 ? 'Sold out' : inBag(p.id) >= p.stock ? `All ${p.stock} are in your bag` : 'Add to bag'}
            </button>
            <button type="button" className="btn-secondary w-12 px-0" aria-pressed={saved} aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'} onClick={() => toggleWish(p.id)}>
              <HeartIcon size={20} filled={saved} />
            </button>
          </div>
          <a href={hrefFor({ name: 'product', id: p.id })} onClick={close} className="self-start py-1 text-sm font-semibold text-ink underline">View full details</a>
        </div>
      </div>
    </div>
  );
}

/* ---------- Search ---------- */

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [q, setQ] = useState('');
  const close = () => setSearchOpen(false);
  useOverlay(searchOpen, close);
  useEffect(() => { if (searchOpen) setQ(''); }, [searchOpen]);
  if (!searchOpen) return null;
  const qq = q.trim().toLowerCase();
  const matches = PRODUCTS.filter((p) =>
    !qq || qq.split(/\s+/).every((w) =>
      [p.name, CATEGORIES[p.category], ...p.metals.map((m) => METALS[m].name), STONES[p.stone].name, p.includes, p.description].join(' ').toLowerCase().includes(w)),
  );
  const results = matches.slice(0, 6);

  return (
    <div className="fixed inset-0 z-[90]">
      <button type="button" aria-label="Close search" className="absolute inset-0 cursor-default bg-ink/50" onClick={close} />
      <div role="dialog" aria-modal="true" aria-label="Search" className="relative rounded-b-card bg-canvas px-6 pt-5 pb-6">
        <form className="mx-auto flex max-w-[720px] flex-col gap-3" onSubmit={(e) => { e.preventDefault(); if (results[0]) { navigate({ name: 'product', id: results[0].id }); close(); } }}>
          <div className="flex h-14 items-center gap-2 rounded-full border border-hair pr-2 pl-5 shadow-float">
            <SearchIcon size={20} />
            <label htmlFor="search" className="sr-only">Search jewelry</label>
            <input id="search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search earrings, bangles, pearl, bridal" className="h-12 flex-1 border-0 bg-transparent text-base outline-none" />
            <button type="button" className="btn-icon bg-strong" aria-label="Close search" onClick={close}><CloseIcon /></button>
          </div>
          {results.map((p) => (
            <a key={p.id} href={hrefFor({ name: 'product', id: p.id })} onClick={close} className="flex items-center gap-3 rounded-lg p-2 text-ink no-underline hover:bg-soft">
              <span className="size-12 shrink-0 overflow-hidden rounded-lg bg-strong"><ProductPhoto product={p} /></span>
              <span className="flex-1">
                <span className="block font-semibold">{p.name}</span>
                <span className="block text-sm text-muted">{CATEGORIES[p.category]} · {METALS[p.hero].name}</span>
              </span>
              <span className="font-semibold">{money(p.price)}</span>
            </a>
          ))}
          {results.length === 0 && <p className="m-2 text-sm text-muted">No pieces match “{q}”.</p>}
          {matches.length > results.length && <p className="m-2 text-sm text-muted">{matches.length - results.length} more {matches.length - results.length === 1 ? 'piece matches' : 'pieces match'}. Add another word to narrow it down.</p>}
        </form>
      </div>
    </div>
  );
}
