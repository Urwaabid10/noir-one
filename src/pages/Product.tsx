import { useEffect, useState } from 'react';
import { byId, CATEGORIES, defaultSize, METALS, money, PRODUCTS, reviewsFor, sizeTitle, STONES, type MetalKey, type Product } from '../data';
import { hrefFor, useStore } from '../store';
import { ChevronLeft, HeartIcon, StarIcon } from '../components/Icons';
import { Pills, Swatches } from '../components/Options';
import { ProductPhoto, VIEWS } from '../components/Photo';
import { ProductCard } from '../components/ProductCard';

const TABS = [
  ['details', 'Details'],
  ['care', 'Materials & care'],
  ['shipping', 'Shipping & returns'],
  ['reviews', 'Reviews'],
] as const;
type TabKey = (typeof TABS)[number][0];

/** Materials and care copy written from the piece's own metal, stone and category. */
function careFor(p: Product): string[] {
  const metal = {
    silver: 'Sterling silver, cast from recycled stock and hallmarked.',
    gold: '18k gold vermeil: a thick layer of 18k gold over recycled sterling silver.',
    antique: 'Antique gold: a warm, darkened gold finish over recycled metal.',
  }[p.hero];
  const stone = {
    crystal: 'Set with hand-placed clear crystals.',
    pearl: 'Set with pearls and crystal accents.',
    sapphire: 'Set with a sapphire-blue crystal ringed in clear crystal.',
    pink: 'Set with pink crystal blossoms.',
    kundan: p.id === 'heritage-kundan-set' ? 'Hand-set kundan with glass jade beads.' : 'Hand-set kundan stones with pearl clusters.',
    emerald: 'Set with an emerald-green crystal framed in clear crystal.',
    ruby: 'Set with ruby-red crystals and small green crystal leaves.',
    lilac: 'Lilac and pink crystal flowers on a bendable wire.',
  }[p.stone];
  const care = {
    necklaces: 'Fasten the clasp before you put the necklace away, and store it flat so the chain does not tangle.',
    chokers: 'Fasten the clasp before you put the choker away, and store it flat so the strands do not tangle.',
    sets: 'Store each piece of the set in its own pouch so stones do not rub against each other.',
    earrings: 'Wipe the posts with a little alcohol now and then, and store the pair together on its card.',
    bracelets: p.id === 'velvet-jhumka-bangles' ? 'Keep the velvet dry and brush it gently to lift the pile. Hang the jhumkas free when you store them.' : 'Close the clasp before you store it so the links do not catch.',
    hair: 'Bend the wire gently between the flowers, never at a flower, and store it flat.',
  }[p.category];
  return [`${metal} ${stone}`, `Put it on after perfume and lotion, and take it off to swim or shower. ${care}`];
}

export function ProductPage({ id, tab }: { id: string; tab?: string }) {
  const p = byId(id);
  const { add, isWished, toggleWish, inBag } = useStore();
  const [metal, setMetal] = useState<MetalKey>(p?.hero ?? 'silver');
  const [size, setSize] = useState(p ? defaultSize(p) : '');
  const [view, setView] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');
  const [activeTab, setActiveTab] = useState<TabKey>((TABS.find((t) => t[0] === tab)?.[0] as TabKey) ?? 'details');

  useEffect(() => {
    if (!p) return;
    setMetal(p.hero); setSize(defaultSize(p)); setView(0); setZoom(false);
    const t = (TABS.find((x) => x[0] === tab)?.[0] as TabKey) ?? 'details';
    setActiveTab(t);
    if (t === 'reviews') setTimeout(() => document.getElementById('info')?.scrollIntoView({ block: 'start' }), 0);
  }, [id, tab]); // eslint-disable-line react-hooks/exhaustive-deps

  // Phones show a fixed purchase bar; pad the page so it never covers the footer.
  useEffect(() => {
    document.body.classList.add('has-buy-bar');
    return () => document.body.classList.remove('has-buy-bar');
  }, []);

  if (!p) {
    return (
      <main className="mx-auto max-w-[1280px] px-6 py-24 text-center">
        <h1 className="h-page">We couldn’t find that piece</h1>
        <a href="#/shop" className="btn-primary mt-6 no-underline">Browse all jewelry</a>
      </main>
    );
  }

  const saved = isWished(p.id);
  const related = [...PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id), ...PRODUCTS.filter((x) => x.category !== p.category)].slice(0, 4);
  const soldOut = p.stock === 0;
  const allInBag = !soldOut && inBag(p.id) >= p.stock;
  const buyLabel = soldOut ? 'Sold out' : allInBag ? `All ${p.stock} are in your bag` : 'Add to bag';
  const reviews = reviewsFor(p.id);

  return (
    <main className="mx-auto max-w-[1440px] px-6 pt-6">
      <a href={hrefFor({ name: 'shop', cat: p.category, list: 'all' })} className="inline-flex items-center gap-1 py-2 text-sm text-muted no-underline hover:underline">
        <ChevronLeft size={14} /> {CATEGORIES[p.category]}
      </a>

      <div className="mt-3 grid grid-cols-1 items-start gap-8 tab:grid-cols-[minmax(0,1fr)_340px] desk:grid-cols-[64fr_32fr] desk:gap-[4%]">
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setZoom((z) => !z)}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
            }}
            aria-label={zoom ? 'Zoom out' : `Zoom in on ${p.name}`}
            className={`relative aspect-square max-h-[760px] w-full overflow-hidden rounded-card bg-strong ${zoom ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
          >
            <span className="absolute inset-0 block transition-transform duration-500 ease-out" style={{ transform: zoom ? 'scale(2)' : 'none', transformOrigin: origin }}>
              <ProductPhoto product={p} view={view} eager />
            </span>
          </button>
          <div className="flex gap-3">
            {VIEWS.map((_view, i) => (
              <button
                key={i}
                type="button"
                onClick={() => { setView(i); setZoom(false); }}
                aria-label={`Photo ${i + 1}`}
                aria-pressed={i === view}
                className={`size-[88px] overflow-hidden rounded-card border-2 bg-strong p-0.5 ${i === view ? 'border-ink' : 'border-transparent'}`}
              >
                <span className="block size-full overflow-hidden rounded-[10px]"><ProductPhoto product={p} view={i} /></span>
              </button>
            ))}
          </div>
        </div>

        <aside className="flex flex-col gap-4 rounded-card border border-hair bg-canvas p-6 shadow-float tab:sticky tab:top-[104px]">
          <div className="flex flex-col gap-1.5">
            {p.badge && <span className="self-start rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-semibold text-accent-ink">{p.badge}</span>}
            <h1 className="m-0 text-[22px] leading-[1.16] font-medium tracking-[-0.44px]">{p.name}</h1>
            <div className="flex items-center gap-1.5 text-sm">
              <StarIcon />
              <strong className="font-semibold">{p.rating.toFixed(2)}</strong>
              <span className="text-muted">·</span>
              <a href={hrefFor({ name: 'product', id: p.id, tab: 'reviews' })} className="text-ink underline">{p.reviews} reviews</a>
            </div>
            <span className="text-[22px] font-semibold">{money(p.price)}</span>
          </div>
          <p className="m-0 text-sm leading-[1.43] text-body">{p.description}</p>
          <Swatches product={p} value={metal} onChange={setMetal} />
          <Pills label={sizeTitle(p)} options={p.sizes} value={size} onChange={setSize} />
          {p.stock > 0 && p.stock <= 3 && <span className="text-xs font-bold">Only {p.stock} left</span>}
          <button type="button" className="btn-primary w-full" disabled={soldOut || allInBag} onClick={() => add(p, metal, size)}>
            {buyLabel}
          </button>
          <button type="button" className="btn-secondary w-full gap-2" aria-pressed={saved} onClick={() => toggleWish(p.id)}>
            <HeartIcon size={18} filled={saved} /> {saved ? 'Saved to wishlist' : 'Save to wishlist'}
          </button>
          <ul className="m-0 flex list-none flex-col gap-1.5 border-t border-hair p-0 pt-3 text-sm leading-[1.43] text-body">
            <li>{p.category === 'earrings' || p.category === 'hair' ? 'Returns within 30 days, unworn.' : 'Free size adjustments within 60 days.'}</li>
            <li>Insured shipping, free on standard delivery.</li>
            <li>Gift boxed, with a polishing cloth.</li>
          </ul>
        </aside>
      </div>

      <section id="info" className="mt-12 max-w-[900px]">
        <div role="tablist" aria-label="Product information" className="no-scrollbar flex gap-2 overflow-x-auto border-b border-hair">
          {TABS.map(([k, label]) => (
            <button
              key={k}
              id={`tab-${k}`}
              type="button"
              role="tab"
              aria-selected={activeTab === k}
              aria-controls={`panel-${k}`}
              tabIndex={activeTab === k ? 0 : -1}
              onClick={() => setActiveTab(k)}
              onKeyDown={(e) => {
                const i = TABS.findIndex((t) => t[0] === k);
                const next = e.key === 'ArrowRight' ? TABS[(i + 1) % TABS.length] : e.key === 'ArrowLeft' ? TABS[(i + TABS.length - 1) % TABS.length] : null;
                if (next) { setActiveTab(next[0]); document.getElementById(`tab-${next[0]}`)?.focus(); }
              }}
              className={`h-12 border-b-2 px-3 font-semibold whitespace-nowrap ${activeTab === k ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink'}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div id={`panel-${activeTab}`} role="tabpanel" aria-labelledby={`tab-${activeTab}`} className="py-6 text-body">
          {activeTab === 'details' && (
            <div className="flex flex-col gap-4">
              <p className="m-0">{p.description}</p>
              <dl className="m-0 grid grid-cols-[140px_1fr] gap-x-4 gap-y-2 text-sm">
                <dt className="text-muted">Includes</dt><dd className="m-0">{p.includes}</dd>
                <dt className="text-muted">Metals</dt><dd className="m-0">{p.metals.map((m) => METALS[m].name).join(', ')}</dd>
                <dt className="text-muted">Stone</dt><dd className="m-0">{STONES[p.stone].name}</dd>
                <dt className="text-muted">Sizes</dt><dd className="m-0">{p.sizes.join(', ')}</dd>
                <dt className="text-muted">Category</dt><dd className="m-0">{CATEGORIES[p.category]}</dd>
              </dl>
            </div>
          )}
          {activeTab === 'care' && (
            <div className="flex flex-col gap-3">
              {careFor(p).map((t) => <p key={t} className="m-0">{t}</p>)}
              <a href="#/info/care" className="text-sm font-semibold text-ink underline">Materials and care guide</a>
            </div>
          )}
          {activeTab === 'shipping' && (
            <div className="flex flex-col gap-3">
              <p className="m-0">Standard delivery is free and arrives in 5 to 7 business days. Express and insured priority are available at checkout.</p>
              <p className="m-0">Return unworn pieces within 30 days. {p.category === 'earrings' ? 'Earrings must be unworn with their seal intact.' : 'We adjust sizes for free within 60 days of delivery.'}</p>
              <a href="#/info/size-guide" className="text-sm font-semibold text-ink underline">Size guide</a>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <span className="text-[64px] leading-[1.08] font-bold tracking-[-1px] text-ink">{p.rating.toFixed(2)}</span>
                <span className="text-sm text-muted">from {p.reviews} ratings</span>
              </div>
              {reviews.map((r) => (
                <div key={r.name} className="border-t border-hair-soft pt-4">
                  <div className="mb-1.5 flex gap-0.5" role="img" aria-label={`${r.rating} out of 5 stars`}>{Array.from({ length: r.rating }, (_, i) => <StarIcon key={i} />)}</div>
                  <p className="m-0 mb-1.5">{r.text}</p>
                  <span className="text-sm text-muted"><strong className="font-semibold text-ink">{r.name}</strong> · {r.date}</span>
                </div>
              ))}
              {reviews.length === 0 && <p className="m-0 text-sm text-muted">No written reviews for this piece yet.</p>}
            </div>
          )}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="h-section mb-6">You may also like</h2>
        <div className="grid grid-cols-1 gap-x-4 gap-y-8 min-[421px]:grid-cols-2 desk:grid-cols-4">
          {related.map((x) => <ProductCard key={x.id} product={x} />)}
        </div>
      </section>

      {/* Phones: sticky purchase bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-hair bg-canvas px-4 py-3 tab:hidden">
        <div className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold">{p.name}</span>
          <span className="block text-sm text-muted">{money(p.price)} · {size}</span>
        </div>
        <button type="button" className="btn-primary shrink-0" disabled={soldOut || allInBag} onClick={() => add(p, metal, size)}>{soldOut ? 'Sold out' : allInBag ? 'In your bag' : 'Add to bag'}</button>
      </div>
    </main>
  );
}
