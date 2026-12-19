import { useEffect } from 'react';
import { byId, CATEGORIES, FEATURED_REVIEWS, PRODUCTS, type CategoryKey } from '../data';
import { hrefFor, scrollTop } from '../store';
import { Sparkle, StarIcon } from '../components/Icons';
import { Orbit } from '../components/Orbit';
import { ProductPhoto } from '../components/Photo';
import { ProductCard } from '../components/ProductCard';

const CAT_ART: Record<CategoryKey, string> = {
  necklaces: 'fleur-chain',
  chokers: 'blossom-drape-choker',
  sets: 'laurel-vine-set',
  earrings: 'bow-tassel-earrings',
  bracelets: 'velvet-jhumka-bangles',
  hair: 'lilac-hair-vine',
};

function SectionHead({ title, href }: { title: string; href?: string }) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-4">
      <h2 className="h-section">{title}</h2>
      {href && <a href={href} className="py-2 font-semibold text-ink no-underline hover:underline">Show all</a>}
    </div>
  );
}

export function Home({ anchor }: { anchor?: string }) {
  useEffect(() => {
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ block: 'start' });
    else scrollTop();
  }, [anchor]);

  // Pieces marked Bestseller first, then the most reviewed of the rest.
  const bestsellers = [...PRODUCTS].sort((a, b) => Number(b.badge === 'Bestseller') - Number(a.badge === 'Bestseller') || b.reviews - a.reviews).slice(0, 8);
  const newIn = [...PRODUCTS.filter((p) => p.badge === 'New'), ...PRODUCTS.filter((p) => p.badge !== 'New')].slice(0, 8);
  const reviewCount = PRODUCTS.reduce((a, p) => a + p.reviews, 0);
  const reviewTotal = reviewCount.toLocaleString('en-US');
  const avg = (PRODUCTS.reduce((a, p) => a + p.rating * p.reviews, 0) / reviewCount).toFixed(2);

  return (
    <main>
      <section className="mx-auto max-w-[1440px] px-6 pt-12 pb-4">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="m-0 mb-2 text-sm font-medium text-muted">Since 2026</p>
          <h1 className="h-page">Quiet pieces, made to be worn by anyone.</h1>
          <p className="mt-2 mb-0 text-body">Necklaces, earrings, bangles and bridal sets in gold, silver, pearl and crystal. Drag the shelf, or pick a piece to bring it forward.</p>
        </div>
        <Orbit />
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pt-12">
        <SectionHead title="Shop by category" />
        <div className="grid grid-cols-2 gap-4 tab:grid-cols-3 desk:grid-cols-6">
          {(Object.keys(CAT_ART) as CategoryKey[]).map((c) => {
            const count = PRODUCTS.filter((p) => p.category === c).length;
            return (
              <a key={c} href={hrefFor({ name: 'shop', cat: c, list: 'all' })} className="flex flex-col gap-2.5 rounded-card text-ink no-underline hover:shadow-float">
                <span className="block aspect-[4/5] w-full overflow-hidden rounded-card bg-strong"><ProductPhoto product={byId(CAT_ART[c])!} /></span>
                <span className="px-1 pb-2">
                  <span className="block leading-tight font-semibold">{CATEGORIES[c]}</span>
                  <span className="block text-sm text-muted">{count} {count === 1 ? 'piece' : 'pieces'}</span>
                </span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pt-16">
        <SectionHead title="Bestsellers" href="#/shop?list=best" />
        <div className="grid grid-cols-1 gap-x-4 gap-y-8 min-[421px]:grid-cols-2 desk:grid-cols-4">
          {bestsellers.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pt-16">
        <SectionHead title="New in" href="#/shop?list=new" />
        <div className="no-scrollbar flex snap-x snap-proximity gap-4 overflow-x-auto pb-3">
          {newIn.map((p) => (
            <div key={p.id} className="w-[260px] shrink-0 snap-start"><ProductCard product={p} /></div>
          ))}
        </div>
      </section>

      <section id="collection" className="mx-auto max-w-[1280px] px-6 pt-16">
        <div className="grid grid-cols-1 items-center gap-12 border-t border-hair-soft pt-16 tab:grid-cols-2">
          <div className="relative aspect-[4/5] max-h-[620px] w-full overflow-hidden rounded-card bg-strong">
            <ProductPhoto product={byId('ribbon-bow-suite')!} />
          </div>
          <div className="flex max-w-[480px] flex-col items-start gap-4">
            <span className="text-sm font-medium text-accent-ink">The capsule</span>
            <h2 className="h-page">The bow edit</h2>
            <p className="m-0 text-body">A crystal bow, tied the same way on every piece: the four-piece Ribbon bow suite, a petite bow necklace and three pairs of bow earrings.</p>
            <p className="m-0 text-sm text-muted">18k gold vermeil · Clear crystal · Gift boxed</p>
            <a href={hrefFor({ name: 'shop', cat: 'all', list: 'bow' })} className="btn-secondary mt-2 text-ink no-underline">Shop the bow edit</a>
          </div>
        </div>
      </section>

      <section id="story" className="mx-auto max-w-[1280px] px-6 pt-16">
        <h2 className="h-section mb-2">Our story</h2>
        <p className="mt-0 mb-8 max-w-[640px] text-body">NOIR-ONE started in 2026 with one idea: jewelry described by its form, metal and stone, never by who should wear it.</p>
        <div className="grid grid-cols-1 gap-8 tab:grid-cols-3">
          {[
            ['Recycled metals', 'Sterling silver, 18k gold vermeil and antique gold, cast from recycled stock.'],
            ['Sized by fit', 'Chains from 40 to 50 cm, adjustable chokers, and bracelets and bangles in three sizes each.'],
            ['Made to last', 'We adjust lengths for free within 60 days and polish any piece for life.'],
          ].map(([t, d]) => (
            <div key={t} className="border-t border-hair pt-4">
              <h3 className="m-0 mb-1.5 text-base font-semibold">{t}</h3>
              <p className="m-0 text-sm leading-[1.43] text-body">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pt-16">
        <div className="flex flex-col items-center gap-2 border-t border-hair-soft pt-16 text-center">
          <div className="flex items-center gap-4">
            <Sparkle />
            <span className="text-[64px] leading-[1.08] font-bold tracking-[-1px]">{avg}</span>
            <Sparkle />
          </div>
          <h2 className="h-section">Loved by the people who wear them</h2>
          <p className="m-0 text-sm text-muted">Average across {reviewTotal} verified reviews</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-x-16 gap-y-10 tab:grid-cols-2">
          {FEATURED_REVIEWS.map((r) => (
            <figure key={r.name} className="m-0 flex flex-col gap-2">
              <div className="flex gap-0.5" role="img" aria-label={`${r.rating} out of 5 stars`}>{Array.from({ length: r.rating }, (_, i) => <StarIcon key={i} />)}</div>
              <blockquote className="m-0 text-body">{r.text}</blockquote>
              <figcaption className="text-sm text-muted"><strong className="font-semibold text-ink">{r.name}</strong> · <a href={hrefFor({ name: 'product', id: r.id, tab: 'reviews' })} className="text-muted underline hover:text-ink">{byId(r.id)!.name}</a> · {r.date}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a href={hrefFor({ name: 'shop', cat: 'all', list: 'all' })} className="btn-secondary text-ink no-underline">Shop all {PRODUCTS.length} pieces</a>
        </div>
      </section>
    </main>
  );
}
