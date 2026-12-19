import { useEffect, useRef } from 'react';
import { Footer } from './components/Footer';
import { Nav } from './components/Nav';
import { CartDrawer, QuickViewModal, SearchOverlay } from './components/Overlays';
import { Account } from './pages/Account';
import { Checkout } from './pages/Checkout';
import { Home } from './pages/Home';
import { Info } from './pages/Info';
import { ProductPage } from './pages/Product';
import { Shop } from './pages/Shop';
import { Wishlist } from './pages/Wishlist';
import { pageKey, scrollTop, useRoute } from './store';

export default function App() {
  const route = useRoute();
  const key = pageKey(route);
  const first = useRef(true);

  // A new page always opens at the top. In-page anchors (home ?to=...) and product tabs scroll themselves.
  useEffect(() => {
    if (first.current) { first.current = false; if (!(route.name === 'home' && route.anchor)) scrollTop(); return; }
    if (route.name === 'home' && route.anchor) return;
    if (route.name === 'product' && route.tab) return;
    scrollTop();
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  // Clicking a link to the page you are already on scrolls back to its section (or the top),
  // since the URL does not change and the browser would otherwise do nothing.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest('a');
      const href = a?.getAttribute('href');
      if (!href || !href.startsWith('#/')) return;
      const here = window.location.hash || '#/';
      if (href !== here) return;
      const to = new URLSearchParams(href.split('?')[1] ?? '').get('to');
      const el = to ? document.getElementById(to) : null;
      if (el) el.scrollIntoView({ block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      <a
        href="#main"
        onClick={(e) => {
          // The site routes on the URL hash, so a plain #main link would change page. Move focus instead.
          e.preventDefault();
          const main = document.getElementById('main');
          main?.focus();
          main?.scrollIntoView({ block: 'start' });
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas"
      >
        Skip to content
      </a>
      <Nav route={route} />
      <div id="main" tabIndex={-1} className="outline-none">
        {route.name === 'home' && <Home anchor={route.anchor} />}
        {route.name === 'shop' && <Shop cat={route.cat} list={route.list} />}
        {route.name === 'product' && <ProductPage id={route.id} tab={route.tab} />}
        {route.name === 'wishlist' && <Wishlist />}
        {route.name === 'checkout' && <Checkout />}
        {route.name === 'account' && <Account />}
        {route.name === 'info' && <Info slug={route.slug} />}
      </div>
      <Footer />
      <QuickViewModal />
      <SearchOverlay />
      <CartDrawer />
    </>
  );
}
