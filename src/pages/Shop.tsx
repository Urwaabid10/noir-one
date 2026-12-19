import { useEffect, useState } from 'react';
import { CATEGORIES, LISTS, METALS, PRODUCTS, STONES, type CategoryKey, type MetalKey, type Product, type StoneKey } from '../data';
import { hrefFor, navigate } from '../store';
import { ChevronDown, CloseIcon } from '../components/Icons';
import { Chip } from '../components/Options';
import { ProductCard } from '../components/ProductCard';

type PriceKey = 'any' | 'u150' | 'mid' | 'o300';
const PRICES: Record<PriceKey, [string, (p: Product) => boolean]> = {
  any: ['Any price', () => true],
  u150: ['Under $150', (p) => p.price < 150],
  mid: ['$150 to $300', (p) => p.price >= 150 && p.price <= 300],
  o300: ['Over $300', (p) => p.price > 300],
};
type Sort = 'featured' | 'price-asc' | 'price-desc' | 'rating';
interface Filters { price: PriceKey; metals: MetalKey[]; stones: StoneKey[]; inStock: boolean; sort: Sort }
const EMPTY: Filters = { price: 'any', metals: [], stones: [], inStock: false, sort: 'featured' };
const KEY = 'noir-one-filters-v2';

function useFilters() {
  const [f, setF] = useState<Filters>(() => {
    try {
      const d = { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
      // Drop any saved metal or stone that is no longer in the catalogue.
      return { ...d, metals: d.metals.filter((m: string) => m in METALS), stones: d.stones.filter((s: string) => s in STONES) };
    } catch { return EMPTY; }
  });
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(f)); } catch { /* ignore */ } }, [f]);
  return [f, setF] as const;
}
const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

export function Shop({ cat, list }: { cat: string; list: string }) {
  const [f, setF] = useFilters();
  const [open, setOpen] = useState<null | 'price' | 'metal' | 'stone' | 'stock'>(null);
  useEffect(() => { setOpen(null); }, [cat, list]);

  let results = PRODUCTS.filter((p) =>
    (cat === 'all' || p.category === cat) &&
    (!LISTS[list] || LISTS[list].match(p)) &&
    (!f.metals.length || p.metals.some((m) => f.metals.includes(m))) &&
    (!f.stones.length || f.stones.includes(p.stone)) &&
    PRICES[f.price][1](p) &&
    (!f.inStock || p.stock > 0),
  );
  if (f.sort === 'price-asc') results = [...results].sort((a, b) => a.price - b.price);
  if (f.sort === 'price-desc') results = [...results].sort((a, b) => b.price - a.price);
  if (f.sort === 'rating') results = [...results].sort((a, b) => b.rating - a.rating);

  const catName = CATEGORIES[cat as CategoryKey];
  const title = LISTS[list] ? (catName ? `${LISTS[list].title}: ${catName}` : LISTS[list].title) : catName ?? 'All jewelry';
  const pills = [
    { k: 'price' as const, label: f.price === 'any' ? 'Price' : PRICES[f.price][0] },
    { k: 'metal' as const, label: f.metals.length ? `Metal · ${f.metals.length}` : 'Metal / finish' },
    { k: 'stone' as const, label: f.stones.length ? `Stone · ${f.stones.length}` : 'Stone' },
    { k: 'stock' as const, label: f.inStock ? 'In stock' : 'Availability' },
  ];
  const active = [
    ...(f.price !== 'any' ? [{ label: PRICES[f.price][0], remove: () => setF({ ...f, price: 'any' }) }] : []),
    ...f.metals.map((m) => ({ label: METALS[m].name, remove: () => setF({ ...f, metals: f.metals.filter((x) => x !== m) }) })),
    ...f.stones.map((s) => ({ label: STONES[s].name, remove: () => setF({ ...f, stones: f.stones.filter((x) => x !== s) }) })),
    ...(f.inStock ? [{ label: 'In stock only', remove: () => setF({ ...f, inStock: false }) }] : []),
  ];
  // Clears the filters but keeps the category or list you are browsing.
  const clearAll = () => { setF({ ...EMPTY, sort: f.sort }); setOpen(null); };
  const leaveList = () => navigate({ name: 'shop', cat, list: 'all' });

  return (
    <main className="mx-auto max-w-[1440px] px-6 pt-8">
      <div className="flex flex-wrap items-baseline gap-3">
        <h1 className="h-page">{title}</h1>
        <span className="text-sm text-muted" aria-live="polite">{results.length} {results.length === 1 ? 'piece' : 'pieces'}</span>
      </div>

      <nav aria-label="Categories" className="mt-4 flex flex-wrap gap-2">
        {[['all', 'All'] as const, ...(Object.keys(CATEGORIES) as CategoryKey[]).map((c) => [c, CATEGORIES[c]] as const)].map(([c, label]) => (
          <a
            key={c}
            href={hrefFor({ name: 'shop', cat: c, list })}
            aria-current={cat === c ? 'page' : undefined}
            className={`inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium no-underline transition-colors ${cat === c ? 'border-ink bg-ink text-canvas' : 'border-line text-ink hover:bg-soft'}`}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="mt-5 flex flex-wrap items-center gap-1 rounded-strip bg-canvas p-1.5 shadow-float">
        {pills.map((p) => (
          <button
            key={p.k}
            type="button"
            aria-expanded={open === p.k}
            aria-controls="filter-panel"
            onClick={() => setOpen(open === p.k ? null : p.k)}
            className={`flex h-11 items-center gap-1.5 rounded-full px-4.5 text-sm font-medium hover:bg-soft ${open === p.k ? 'bg-soft' : ''}`}
          >
            {p.label} <ChevronDown size={12} />
          </button>
        ))}
        <label className="ml-auto flex items-center gap-2 px-3 text-sm text-muted">
          Sort
          <select value={f.sort} onChange={(e) => setF({ ...f, sort: e.target.value as Sort })} className="h-10 rounded-full border border-hair bg-canvas px-3 text-sm text-ink">
            <option value="featured">Featured</option>
            <option value="price-asc">Price, low to high</option>
            <option value="price-desc">Price, high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </label>
      </div>

      {open && (
        <div id="filter-panel" className="mt-3 flex flex-col gap-3 rounded-card border border-hair px-6 py-5">
          <span className="text-sm font-medium">
            {{ price: 'Price range', metal: 'Metal and finish', stone: 'Stone', stock: 'Availability' }[open]}
          </span>
          <div className="flex flex-wrap gap-2">
            {open === 'price' && (Object.keys(PRICES) as PriceKey[]).map((k) => (
              <Chip key={k} on={f.price === k} onClick={() => setF({ ...f, price: k })}>{PRICES[k][0]}</Chip>
            ))}
            {open === 'metal' && (Object.keys(METALS) as MetalKey[]).map((m) => (
              <Chip key={m} on={f.metals.includes(m)} onClick={() => setF({ ...f, metals: toggle(f.metals, m) })}>{METALS[m].name}</Chip>
            ))}
            {open === 'stone' && (Object.keys(STONES) as StoneKey[]).map((s) => (
              <Chip key={s} on={f.stones.includes(s)} onClick={() => setF({ ...f, stones: toggle(f.stones, s) })}>{STONES[s].name}</Chip>
            ))}
            {open === 'stock' && (
              <>
                <Chip on={!f.inStock} onClick={() => setF({ ...f, inStock: false })}>All pieces</Chip>
                <Chip on={f.inStock} onClick={() => setF({ ...f, inStock: true })}>In stock only</Chip>
              </>
            )}
          </div>
        </div>
      )}

      {active.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {active.map((a) => (
            <button key={a.label} type="button" onClick={a.remove} aria-label={`Remove filter ${a.label}`} className="flex h-9 items-center gap-1.5 rounded-full bg-soft pr-2.5 pl-3.5 text-sm hover:bg-strong">
              {a.label} <CloseIcon size={14} />
            </button>
          ))}
          <button type="button" onClick={clearAll} className="h-9 px-2 text-sm font-semibold hover:underline">Clear all</button>
        </div>
      )}

      {results.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-x-4 gap-y-8 min-[421px]:grid-cols-2 desk:grid-cols-4">
          {results.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <p className="m-0 font-semibold">{active.length ? 'Nothing matches those filters' : 'Nothing here yet'}</p>
          {active.length > 0
            ? <button type="button" onClick={clearAll} className="btn-secondary">Clear all filters</button>
            : <button type="button" onClick={leaveList} className="btn-secondary">See all {catName ?? 'jewelry'}</button>}
        </div>
      )}
    </main>
  );
}
