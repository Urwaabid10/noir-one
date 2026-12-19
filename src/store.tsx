import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { byId, type MetalKey, type Product } from './data';

/* ---------- Routing (hash based, so the static build works on any host) ---------- */

export type Route =
  | { name: 'home'; anchor?: string }
  | { name: 'shop'; cat: string; list: string }
  | { name: 'product'; id: string; tab?: string }
  | { name: 'wishlist' }
  | { name: 'checkout' }
  | { name: 'account' }
  | { name: 'info'; slug: string };

function parseHash(hash: string): Route {
  const [path, query = ''] = hash.replace(/^#\/?/, '').split('?');
  const q = new URLSearchParams(query);
  const parts = path.split('/').filter(Boolean);
  switch (parts[0]) {
    case 'shop':
      return { name: 'shop', cat: q.get('cat') ?? 'all', list: q.get('list') ?? 'all' };
    case 'product':
      return { name: 'product', id: parts[1] ?? '', tab: q.get('tab') ?? undefined };
    case 'wishlist':
      return { name: 'wishlist' };
    case 'checkout':
      return { name: 'checkout' };
    case 'account':
      return { name: 'account' };
    case 'info':
      return { name: 'info', slug: parts[1] ?? '' };
    default:
      return { name: 'home', anchor: q.get('to') ?? undefined };
  }
}

export function hrefFor(r: Route): string {
  switch (r.name) {
    case 'shop': {
      const q = new URLSearchParams();
      if (r.cat !== 'all') q.set('cat', r.cat);
      if (r.list !== 'all') q.set('list', r.list);
      const s = q.toString();
      return '#/shop' + (s ? '?' + s : '');
    }
    case 'product':
      return `#/product/${r.id}${r.tab ? '?tab=' + r.tab : ''}`;
    case 'wishlist':
      return '#/wishlist';
    case 'checkout':
      return '#/checkout';
    case 'account':
      return '#/account';
    case 'info':
      return `#/info/${r.slug}`;
    default:
      return r.anchor ? `#/?to=${r.anchor}` : '#/';
  }
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  useEffect(() => {
    const on = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export const navigate = (r: Route) => {
  window.location.hash = hrefFor(r);
};

/** A key that changes when the visitor moves to a different page (not when only a tab or anchor changes). */
export const pageKey = (r: Route) =>
  r.name === 'shop' ? `shop:${r.cat}:${r.list}` : r.name === 'product' ? `product:${r.id}` : r.name === 'info' ? `info:${r.slug}` : r.name;

/** Jump to the top without the smooth-scroll animation used for in-page anchors. */
export const scrollTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

/* ---------- Past orders, kept on this device for the account page ---------- */

export interface SavedOrder {
  no: string; date: string; email: string; total: string; method: string;
  lines: { qty: number; name: string; meta: string; price: string }[];
  rows: [string, string][]; address: string; pay: string;
}
const ORDERS_KEY = 'noir-one-orders-v1';
export function loadOrders(): SavedOrder[] {
  try { const d = JSON.parse(localStorage.getItem(ORDERS_KEY) ?? '[]'); return Array.isArray(d) ? d : []; } catch { return []; }
}
export function saveOrder(o: SavedOrder) {
  try { localStorage.setItem(ORDERS_KEY, JSON.stringify([o, ...loadOrders()].slice(0, 10))); } catch { /* storage unavailable */ }
}

/* ---------- Store: cart, wishlist and overlays ---------- */

export interface CartLine {
  key: string;
  id: string;
  metal: MetalKey;
  size: string;
  qty: number;
}

interface QuickView {
  id: string;
  metal: MetalKey;
}

interface Store {
  cart: CartLine[];
  wishlist: string[];
  cartCount: number;
  subtotal: number;
  add: (p: Product, metal: MetalKey, size: string) => void;
  /** How many of a piece are in the bag, across metals and sizes. */
  inBag: (id: string) => number;
  setQty: (key: string, delta: number) => void;
  clearCart: () => void;
  isWished: (id: string) => boolean;
  toggleWish: (id: string) => void;
  removeWish: (id: string) => void;
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  quick: QuickView | null;
  setQuick: (v: QuickView | null) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
}

const StoreContext = createContext<Store | null>(null);
const STORAGE_KEY = 'noir-one-store-v1';

function load(): { cart: CartLine[]; wishlist: string[] } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { cart: [], wishlist: [] };
    const d = JSON.parse(raw);
    const cart = Array.isArray(d.cart)
      ? d.cart.filter((l: CartLine) => byId(l.id) && l.qty > 0).map((l: CartLine) => ({ ...l, qty: Math.min(l.qty, byId(l.id)!.stock) })).filter((l: CartLine) => l.qty > 0)
      : [];
    const wishlist = Array.isArray(d.wishlist) ? d.wishlist.filter((id: string) => byId(id)) : [];
    return { cart, wishlist };
  } catch {
    return { cart: [], wishlist: [] };
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(load);
  const [cart, setCart] = useState<CartLine[]>(initial.cart);
  const [wishlist, setWishlist] = useState<string[]>(initial.wishlist);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quick, setQuick] = useState<QuickView | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist }));
    } catch {
      /* storage unavailable: keep state in memory only */
    }
  }, [cart, wishlist]);

  const add = useCallback((p: Product, metal: MetalKey, size: string) => {
    if (p.stock === 0) return;
    const key = `${p.id}|${metal}|${size}`;
    setCart((c) => {
      // Never put more of a piece in the bag than we have in stock.
      if (c.filter((l) => l.id === p.id).reduce((a, l) => a + l.qty, 0) >= p.stock) return c;
      const i = c.findIndex((l) => l.key === key);
      if (i < 0) return [...c, { key, id: p.id, metal, size, qty: 1 }];
      const next = c.slice();
      next[i] = { ...next[i], qty: next[i].qty + 1 };
      return next;
    });
    setQuick(null);
    setSearchOpen(false);
    setDrawerOpen(true);
  }, []);

  const setQty = useCallback((key: string, delta: number) => {
    setCart((c) => {
      const line = c.find((l) => l.key === key);
      if (!line) return c;
      const stock = byId(line.id)?.stock ?? 0;
      const others = c.filter((l) => l.id === line.id && l.key !== key).reduce((a, l) => a + l.qty, 0);
      const qty = Math.min(line.qty + delta, stock - others);
      return c.map((l) => (l.key === key ? { ...l, qty } : l)).filter((l) => l.qty > 0);
    });
  }, []);

  const toggleWish = useCallback((id: string) => {
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  }, []);
  const removeWish = useCallback((id: string) => setWishlist((w) => w.filter((x) => x !== id)), []);

  const value = useMemo<Store>(() => {
    const cartCount = cart.reduce((a, l) => a + l.qty, 0);
    const subtotal = cart.reduce((a, l) => a + (byId(l.id)?.price ?? 0) * l.qty, 0);
    return {
      cart, wishlist, cartCount, subtotal, add, setQty,
      inBag: (id) => cart.filter((l) => l.id === id).reduce((a, l) => a + l.qty, 0),
      clearCart: () => setCart([]),
      isWished: (id) => wishlist.includes(id),
      toggleWish, removeWish,
      drawerOpen, setDrawerOpen, quick, setQuick, searchOpen, setSearchOpen,
    };
  }, [cart, wishlist, add, setQty, toggleWish, removeWish, drawerOpen, quick, searchOpen]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const s = useContext(StoreContext);
  if (!s) throw new Error('useStore must be used inside StoreProvider');
  return s;
}

/* ---------- Small shared hooks ---------- */

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const on = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

/** Closes on Escape, locks page scroll and returns focus when an overlay closes. */
export function useOverlay(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [open, onClose]);
}
