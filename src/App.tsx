import { Footer } from './components/Footer';
import { Nav } from './components/Nav';
import { CartDrawer, QuickViewModal, SearchOverlay } from './components/Overlays';
import { Checkout } from './pages/Checkout';
import { Home } from './pages/Home';
import { ProductPage } from './pages/Product';
import { Shop } from './pages/Shop';
import { Wishlist } from './pages/Wishlist';
import { useRoute } from './store';

export default function App() {
  const route = useRoute();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas">
        Skip to content
      </a>
      <Nav route={route} />
      <div id="main">
        {route.name === 'home' && <Home anchor={route.anchor} />}
        {route.name === 'shop' && <Shop cat={route.cat} list={route.list} />}
        {route.name === 'product' && <ProductPage id={route.id} tab={route.tab} />}
        {route.name === 'wishlist' && <Wishlist />}
        {route.name === 'checkout' && <Checkout />}
      </div>
      <Footer />
      <QuickViewModal />
      <SearchOverlay />
      <CartDrawer />
    </>
  );
}
