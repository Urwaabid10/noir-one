import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, LISTS, PRODUCTS, type CategoryKey } from '../data';
import { hrefFor, useOverlay, useStore, type Route } from '../store';
import { BagIcon, ChevronDown, CloseIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from './Icons';

const SHOP_LINKS: { href: string; label: string; count: string }[] = [
  ...(Object.keys(CATEGORIES) as CategoryKey[]).map((c) => ({
    href: hrefFor({ name: 'shop', cat: c, list: 'all' }),
    label: CATEGORIES[c],
    count: String(PRODUCTS.filter((p) => p.category === c).length),
  })),
  { href: hrefFor({ name: 'shop', cat: 'all', list: 'gifts' }), label: 'Gifts under $150', count: String(PRODUCTS.filter(LISTS.gifts.match).length) },
  { href: hrefFor({ name: 'shop', cat: 'all', list: 'all' }), label: 'All jewelry', count: String(PRODUCTS.length) },
];

const TABS: { id: string; label: string; route: Route }[] = [
  { id: 'new', label: 'New in', route: { name: 'shop', cat: 'all', list: 'new' } },
  { id: 'best', label: 'Bestsellers', route: { name: 'shop', cat: 'all', list: 'best' } },
  { id: 'collections', label: 'Collections', route: { name: 'home', anchor: 'collection' } },
  { id: 'story', label: 'Our story', route: { name: 'home', anchor: 'story' } },
];

function activeTab(route: Route) {
  if (route.name === 'shop') return route.list === 'new' ? 'new' : route.list === 'best' ? 'best' : route.list === 'bow' ? 'collections' : 'shop';
  if (route.name === 'home' && route.anchor) return route.anchor === 'collection' ? 'collections' : route.anchor === 'story' ? 'story' : null;
  return null;
}

export function Nav({ route }: { route: Route }) {
  const { cartCount, wishlist, setDrawerOpen, setSearchOpen } = useStore();
  const [shopOpen, setShopOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const shopRef = useRef<HTMLDivElement>(null);
  const active = activeTab(route);

  useEffect(() => { setShopOpen(false); setMenuOpen(false); }, [route]);
  useEffect(() => {
    if (!shopOpen) return;
    const onDown = (e: MouseEvent) => { if (!shopRef.current?.contains(e.target as Node)) setShopOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setShopOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [shopOpen]);
  useOverlay(menuOpen, () => setMenuOpen(false));

  const tabClass = (on: boolean) =>
    `flex h-20 items-center gap-1.5 border-b-2 px-3.5 text-base font-semibold no-underline transition-colors ${
      on ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-hair bg-canvas">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center gap-2 px-4 min-[420px]:gap-4 min-[420px]:px-6">
        <a href="#/" aria-label="NOIR-ONE home" className="flex shrink-0 items-center gap-2.5">
          <img src="./brand/noir-one-mark.png" alt="" className="block h-10 w-auto" />
          <img src="./brand/noir-one-wordmark.png" alt="NOIR-ONE" className="hidden h-[18px] w-auto min-[360px]:block" />
        </a>

        <nav aria-label="Main" className="hidden flex-1 justify-center desk:flex">
          <div
            ref={shopRef}
            className="relative"
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => setShopOpen(false)}
          >
            <button
              type="button"
              className={tabClass(active === 'shop')}
              aria-expanded={shopOpen}
              aria-haspopup="true"
              aria-controls="shop-menu"
              onClick={(e) => (e.detail === 0 ? setShopOpen((v) => !v) : setShopOpen(true))}
            >
              Shop <ChevronDown />
            </button>
            {shopOpen && (
              <ul id="shop-menu" className="absolute top-[72px] left-0 m-0 flex min-w-60 list-none flex-col rounded-card bg-canvas p-2 shadow-float">
                {SHOP_LINKS.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="flex h-11 items-center justify-between rounded-lg px-3.5 text-[15px] font-medium text-ink no-underline hover:bg-soft"
                    >
                      <span>{l.label}</span>
                      <span className="text-[13px] text-muted">{l.count}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {TABS.map((t) => (
            <a key={t.id} href={hrefFor(t.route)} className={tabClass(active === t.id)} aria-current={active === t.id ? 'page' : undefined}>
              {t.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-0.5 min-[420px]:gap-1">
          <button type="button" className="btn-icon" aria-label="Search" onClick={() => setSearchOpen(true)}>
            <SearchIcon />
          </button>
          <a href="#/account" className="btn-icon hidden text-ink min-[420px]:inline-flex" aria-label="Account">
            <UserIcon />
          </a>
          <a href="#/wishlist" className="btn-icon relative text-ink" aria-label={`Wishlist, ${wishlist.length} saved`}>
            <HeartIcon />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1 h-[18px] min-w-[18px] rounded-full bg-primary px-[5px] text-center text-[11px] leading-[18px] font-semibold text-white">
                {wishlist.length}
              </span>
            )}
          </a>
          <button type="button" className="btn-icon relative" aria-label={`Bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`} onClick={() => setDrawerOpen(true)}>
            <BagIcon />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1 h-[18px] min-w-[18px] rounded-full bg-primary px-[5px] text-center text-[11px] leading-[18px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </button>
          <button type="button" className="btn-icon desk:hidden" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
            <MenuIcon />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-[90] desk:hidden">
          <button type="button" aria-label="Close menu" className="absolute inset-0 cursor-default bg-ink/50" onClick={() => setMenuOpen(false)} />
          <nav aria-label="Mobile" className="absolute inset-y-0 right-0 flex w-[min(340px,88%)] flex-col gap-1 overflow-y-auto bg-canvas p-6">
            <button type="button" autoFocus className="btn-icon self-end bg-strong" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <CloseIcon />
            </button>
            <span className="mt-2 text-sm text-muted">Shop</span>
            {SHOP_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="flex h-12 items-center rounded-lg px-2 font-semibold text-ink no-underline hover:bg-soft">
                {l.label}
              </a>
            ))}
            <span className="my-2 border-t border-hair" />
            {TABS.map((t) => (
              <a key={t.id} href={hrefFor(t.route)} className="flex h-12 items-center rounded-lg px-2 font-semibold text-ink no-underline hover:bg-soft">
                {t.label}
              </a>
            ))}
            <a href="#/wishlist" className="flex h-12 items-center rounded-lg px-2 font-semibold text-ink no-underline hover:bg-soft">Wishlist</a>
            <a href="#/account" className="flex h-12 items-center rounded-lg px-2 font-semibold text-ink no-underline hover:bg-soft">Account</a>
          </nav>
        </div>
      )}
    </header>
  );
}
