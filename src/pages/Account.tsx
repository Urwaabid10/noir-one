import { useState } from 'react';
import { STORE } from '../data';
import { loadOrders, useStore } from '../store';
import { Receipt } from '../components/Overlays';

/** Account page: what this device remembers (wishlist, bag and past orders). */
export function Account() {
  const { wishlist, cartCount, setDrawerOpen } = useStore();
  const [orders] = useState(loadOrders);
  const [openNo, setOpenNo] = useState<string | null>(null);

  return (
    <main className="mx-auto max-w-[1128px] px-6 pt-8">
      <h1 className="h-page">Your account</h1>
      <p className="mt-1 mb-0 text-body">Your bag, wishlist and orders are saved on this device.</p>

      <div className="mt-8 grid grid-cols-1 gap-4 min-[560px]:grid-cols-2">
        <a href="#/wishlist" className="flex flex-col gap-1 rounded-card border border-hair p-6 text-ink no-underline hover:shadow-float">
          <span className="font-semibold">Wishlist</span>
          <span className="text-sm text-muted">{wishlist.length} {wishlist.length === 1 ? 'piece' : 'pieces'} saved</span>
        </a>
        <button type="button" onClick={() => setDrawerOpen(true)} className="flex flex-col items-start gap-1 rounded-card border border-hair p-6 text-left hover:shadow-float">
          <span className="font-semibold">Bag</span>
          <span className="text-sm text-muted">{cartCount} {cartCount === 1 ? 'item' : 'items'}</span>
        </button>
      </div>

      <section className="mt-12" aria-labelledby="orders-title">
        <h2 id="orders-title" className="h-section">Orders</h2>
        {orders.length === 0 ? (
          <div className="mt-4 flex flex-col items-start gap-3 rounded-card border border-hair p-6">
            <p className="m-0 text-body">No orders on this device yet.</p>
            <a href="#/shop?list=best" className="btn-primary no-underline">Shop bestsellers</a>
          </div>
        ) : (
          <ul className="mt-4 flex list-none flex-col gap-3 p-0">
            {orders.map((o) => (
              <li key={o.no} className="rounded-card border border-hair">
                <button
                  type="button"
                  aria-expanded={openNo === o.no}
                  onClick={() => setOpenNo(openNo === o.no ? null : o.no)}
                  className="flex w-full flex-wrap items-center justify-between gap-3 p-5 text-left"
                >
                  <span>
                    <span className="block font-semibold">Order {o.no}</span>
                    <span className="block text-sm text-muted">{o.date} · {o.lines.reduce((a, l) => a + l.qty, 0)} items · {o.method}</span>
                  </span>
                  <span className="flex items-center gap-4">
                    <span className="font-semibold">{o.total}</span>
                    <span className="text-sm font-semibold underline">{openNo === o.no ? 'Hide receipt' : 'View receipt'}</span>
                  </span>
                </button>
                {openNo === o.no && (
                  <div className="mx-auto max-w-[420px] px-5 pb-6">
                    <Receipt title={`Order ${o.no} · ${o.date}`} lines={o.lines} rows={o.rows} total={['Total', o.total]} footer={`${o.address}\n\nPaid with ${o.pay}`} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6 text-sm text-muted">
          Questions about an order? Email <a className="text-ink underline" href={`mailto:${STORE.email}`}>{STORE.email}</a> or see <a className="text-ink underline" href="#/info/track-order">tracking</a>.
        </p>
      </section>
    </main>
  );
}
