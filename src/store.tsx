import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { byId, type MetalKey, type Product } from './data';

/* ---------- Routing (hash based, so the static build works on any host) ---------- */

export type Route =
  | { name: 'home'; anchor?: string }
  | { name: 'shop'; cat: string; list: string }
  | { name: 'product'; id: string; tab?: string }
  | { name: 'wishlist' }
  | { name: 'checkout' };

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
    const cart = Array.isArray(d.cart) ? d.cart.filter((l: CartLine) => byId(l.id)) : [];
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
    setCart((c) => c.map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l)).filter((l) => l.qty > 0));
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
