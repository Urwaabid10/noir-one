import { useEffect } from 'react';
import { byId, CATEGORIES, PRODUCTS, REVIEWS, type CategoryKey, type MetalKey } from '../data';
import { hrefFor } from '../store';
import { Sparkle, StarIcon } from '../components/Icons';
import { Orbit } from '../components/Orbit';
import { Piece } from '../components/Piece';
import { ProductCard } from '../components/ProductCard';

const CAT_ART: Record<CategoryKey, [string, MetalKey]> = {
  rings: ['monolith-signet', 'gold'],
  necklaces: ['drop-pendant', 'silver'],
  earrings: ['facet-hoops', 'gold'],
  bracelets: ['bar-cuff', 'steel'],
  sets: ['meridian-set', 'gold'],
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
    else window.scrollTo(0, 0);
  }, [anchor]);

  const bestsellers = [...PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 8);
  const newIn = [...PRODUCTS.filter((p) => p.badge === 'New'), byId('onyx-dome')!, byId('meridian-set')!];
  const reviewTotal = PRODUCTS.reduce((a, p) => a + p.reviews, 0).toLocaleString('en-US');

  return (
    <main>
      <section className="mx-auto max-w-[1440px] px-6 pt-12 pb-4">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="m-0 mb-2 text-sm font-medium text-muted">Since 2026</p>
          <h1 className="h-page">Quiet pieces, made to be worn by anyone.</h1>
          <p className="mt-2 mb-0 text-body">Rings, chains, earrings and cuffs in recycled metals. Drag the shelf, or pick a piece to bring it forward.</p>
        </div>
        <Orbit />
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pt-12">
        <SectionHead title="Shop by category" />
        <div className="grid grid-cols-2 gap-4 tab:grid-cols-3 desk:grid-cols-5">
          {(Object.keys(CAT_ART) as CategoryKey[]).map((c) => {
            const count = PRODUCTS.filter((p) => p.category === c).length;
            return (
              <a key={c} href={hrefFor({ name: 'shop', cat: c, list: 'all' })} className="flex flex-col gap-2.5 rounded-card text-ink no-underline hover:shadow-float">
                <span className="block aspect-[4/5] w-full rounded-card bg-strong p-[16%]"><Piece product={byId(CAT_ART[c][0])!} metal={CAT_ART[c][1]} /></span>
                <span className="px-1 pb-2">
                  <span className="block leading-tight font-semibold">{c === 'sets' ? 'Sets' : CATEGORIES[c]}</span>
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
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card bg-strong">
            <div className="absolute bottom-0 left-1/2 h-[86%] w-[56%] -translate-x-1/2 rounded-t-full bg-stage" />
            <div className="absolute inset-[12%_22%_8%]"><Piece product={byId('monolith-signet')!} metal="steel" /></div>
          </div>
          <div className="flex max-w-[480px] flex-col items-start gap-4">
            <span className="text-sm font-medium text-accent-ink">The capsule</span>
            <h2 className="h-page">Monolith: steel and vermeil</h2>
            <p className="m-0 text-body">Flat planes, softened edges and a weight you notice. Monolith pairs brushed steel with 18k gold vermeil, so one piece can sit beside the other on any hand.</p>
            <p className="m-0 text-sm text-muted">Signets, chains and cuffs · Sizes 5 to 12 · 45 to 55 cm</p>
            <a href="#/shop?cat=sets" className="btn-secondary mt-2 text-ink no-underline">Shop the collection</a>
          </div>
        </div>
      </section>

      <section id="story" className="mx-auto max-w-[1280px] px-6 pt-16">
        <h2 className="h-section mb-2">Our story</h2>
        <p className="mt-0 mb-8 max-w-[640px] text-body">NOIR-ONE started in 2026 with one idea: jewelry described by its form, metal and stone, never by who should wear it.</p>
        <div className="grid grid-cols-1 gap-8 tab:grid-cols-3">
          {[
            ['Recycled metals', 'Sterling silver, 18k gold vermeil, titanium and steel, cast from recycled stock.'],
            ['Sized by fit', 'Rings from size 5 to 12 and chains from 45 to 55 cm, so every piece fits every hand and neck.'],
            ['Made to last', 'We resize for free within 60 days and polish any piece for life.'],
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
            <span className="text-[64px] leading-[1.08] font-bold tracking-[-1px]">4.92</span>
            <Sparkle />
          </div>
          <h2 className="h-section">Loved by the people who wear them</h2>
          <p className="m-0 text-sm text-muted">Average across {reviewTotal} verified reviews</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-x-16 gap-y-10 tab:grid-cols-2">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="m-0 flex flex-col gap-2">
              <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((i) => <StarIcon key={i} />)}</div>
              <blockquote className="m-0 text-body">{r.text}</blockquote>
              <figcaption className="text-sm text-muted"><strong className="font-semibold text-ink">{r.name}</strong> · {r.piece} · {r.date}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a href={hrefFor({ name: 'product', id: 'monolith-signet', tab: 'reviews' })} className="btn-secondary text-ink no-underline">Read all reviews</a>
        </div>
      </section>
    </main>
  );
}
