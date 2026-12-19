import { useEffect, useState } from 'react';
import { DELIVERY, money, type DeliveryId } from '../data';
import { saveOrder, scrollTop, useStore } from '../store';
import { ProductPhoto } from '../components/Photo';
import { Receipt, useCartLines, type ReceiptLine } from '../components/Overlays';

type Pay = 'card' | 'apple' | 'google';
const PAY_NAMES: Record<Pay, string> = { card: 'Card', apple: 'Apple Pay', google: 'Google Pay' };
const STEPS = ['Contact & shipping', 'Delivery', 'Payment', 'Review', 'Confirmation'];
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const ADDRESS_FIELDS = [
  { id: 'email', label: 'Email', type: 'email', auto: 'email', wide: true },
  { id: 'first', label: 'First name', auto: 'given-name' },
  { id: 'last', label: 'Last name', auto: 'family-name' },
  { id: 'address', label: 'Street address', auto: 'street-address', wide: true },
  { id: 'city', label: 'City', auto: 'address-level2' },
  { id: 'zip', label: 'Postal code', auto: 'postal-code' },
  { id: 'country', label: 'Country or region', auto: 'country-name', wide: true },
] as const;
const CARD_FIELDS = [
  { id: 'card', label: 'Card number', auto: 'cc-number', ph: '1234 5678 9012 3456', wide: true },
  { id: 'exp', label: 'Expiry', auto: 'cc-exp', ph: 'MM / YY' },
  { id: 'cvc', label: 'Security code', auto: 'cc-csc', ph: '123' },
] as const;

type AddressKey = (typeof ADDRESS_FIELDS)[number]['id'];
type CardKey = (typeof CARD_FIELDS)[number]['id'];
interface Saved { step: number; form: Record<AddressKey, string>; ship: DeliveryId; pay: Pay }
interface Order { no: string; date: string; first: string; email: string; lines: ReceiptLine[]; sub: string; ship: string; total: string; method: string; address: string; pay: string }

const KEY = 'noir-one-checkout-v1';
const BLANK: Saved = { step: 1, form: { email: '', first: '', last: '', address: '', city: '', zip: '', country: 'United States' }, ship: 'standard', pay: 'card' };

function Field({ id, label, type = 'text', auto, ph, wide, value, error, onChange }: {
  id: string; label: string; type?: string; auto: string; ph?: string; wide?: boolean; value: string; error?: string; onChange: (v: string) => void;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${wide ? 'col-span-2' : 'col-span-2 min-[480px]:col-span-1'}`}>
      <label htmlFor={`co-${id}`} className="text-sm font-medium">{label}</label>
      <input
        id={`co-${id}`}
        type={type}
        autoComplete={auto}
        placeholder={ph}
        inputMode={id === 'card' || id === 'cvc' ? 'numeric' : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `co-${id}-err` : undefined}
        className={`field ${error ? 'border-error' : ''}`}
      />
      {error && <span id={`co-${id}-err`} className="text-sm text-error">{error}</span>}
    </div>
  );
}

export function Checkout() {
  const { subtotal, cartCount, clearCart, setDrawerOpen } = useStore();
  const lines = useCartLines();
  const [s, setS] = useState<Saved>(() => {
    try { const d = JSON.parse(localStorage.getItem(KEY) ?? 'null'); return d ? { ...BLANK, ...d, form: { ...BLANK.form, ...d.form } } : BLANK; } catch { return BLANK; }
  });
  // Card details are kept in memory only and never written to storage.
  const [card, setCard] = useState<Record<CardKey, string>>({ card: '', exp: '', cvc: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify({ ...s, step: Math.min(s.step, 4) })); } catch { /* ignore */ } }, [s]);
  useEffect(() => { scrollTop(); }, [s.step, order]);

  const step = order ? 5 : s.step;
  const go = (n: number) => { setErrors({}); setS({ ...s, step: n }); };
  const delivery = DELIVERY.find((d) => d.id === s.ship) ?? DELIVERY[0];
  const total = subtotal + delivery.cost;
  const f = s.form;
  const addressText = [`${f.first} ${f.last}`, f.address, `${f.city} ${f.zip}`, f.country].join('\n');
  const last4 = card.card.replace(/\D/g, '').slice(-4) || '0000';
  const payText = s.pay === 'card' ? `Card ending ${last4}` : PAY_NAMES[s.pay];

  const next1 = () => {
    const e: Record<string, string> = {};
    ADDRESS_FIELDS.forEach((fd) => { if (!f[fd.id].trim()) e[fd.id] = `Enter your ${fd.label.toLowerCase()}`; });
    if (!e.email && !EMAIL.test(f.email)) e.email = 'Enter an email address like name@example.com';
    if (Object.keys(e).length) { setErrors(e); document.getElementById(`co-${Object.keys(e)[0]}`)?.focus(); } else go(2);
  };
  const next3 = () => {
    if (s.pay === 'card') {
      const e: Record<string, string> = {};
      CARD_FIELDS.forEach((fd) => { if (!card[fd.id].trim()) e[fd.id] = `Enter your ${fd.label.toLowerCase()}`; });
      const digits = card.card.replace(/\D/g, '');
      if (!e.card && (digits.length < 12 || digits.length > 19)) e.card = 'Check your card number';
      const m = card.exp.replace(/\s/g, '').match(/^(\d{2})\/?(\d{2})$/);
      if (!e.exp) {
        const now = new Date();
        const mm = m ? +m[1] : 0, yy = m ? 2000 + +m[2] : 0;
        if (!m || mm < 1 || mm > 12) e.exp = 'Enter the expiry as MM / YY';
        else if (yy < now.getFullYear() || (yy === now.getFullYear() && mm < now.getMonth() + 1)) e.exp = 'This card has expired';
      }
      if (!e.cvc && !/^\d{3,4}$/.test(card.cvc.trim())) e.cvc = 'Enter the 3 or 4 digits on the back of your card';
      if (Object.keys(e).length) { setErrors(e); document.getElementById(`co-${Object.keys(e)[0]}`)?.focus(); return; }
    }
    go(4);
  };
  const place = () => {
    const now = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const o: Order = {
      no: 'NO-' + (260000 + Math.floor(Math.random() * 9999)), date: now, first: f.first, email: f.email,
      lines: lines.map((l) => ({ qty: l.line.qty, name: l.product.name, meta: l.meta, price: l.price })),
      sub: money(subtotal), ship: delivery.cost ? money(delivery.cost) : 'Free', total: money(total),
      method: `${delivery.name} shipping`, address: addressText, pay: s.pay === 'card' ? `card ending ${last4}` : PAY_NAMES[s.pay],
    };
    setOrder(o);
    saveOrder({ no: o.no, date: o.date, email: o.email, total: o.total, method: o.method, lines: o.lines, rows: [['Subtotal', o.sub], [o.method, o.ship]], address: o.address, pay: o.pay });
    clearCart();
    setCard({ card: '', exp: '', cvc: '' });
    setS({ ...s, step: 1 });
  };

  if (cartCount === 0 && !order) {
    return (
      <main className="mx-auto max-w-[1128px] px-6 py-24 text-center">
        <h1 className="h-page">Your bag is empty</h1>
        <p className="text-body">Add a piece to start checkout.</p>
        <a href="#/shop?list=best" className="btn-primary no-underline">Shop bestsellers</a>
      </main>
    );
  }

  const radio = (on: boolean) => `${on ? 'border-2 border-ink' : 'border border-hair hover:border-line'}`;

  return (
    <main className="mx-auto max-w-[1128px] px-6 pt-8">
      <h1 className="h-page">Checkout</h1>
      <ol aria-label="Checkout steps" className="mt-6 mb-8 flex list-none flex-wrap gap-2 p-0">
        {STEPS.map((label, i) => {
          const n = i + 1, on = n <= step, cur = n === step;
          return (
            <li key={label} aria-current={cur ? 'step' : undefined} className="flex flex-[1_1_140px] flex-col gap-2">
              <span className={`h-0.5 rounded ${on ? 'bg-ink' : 'bg-hair'}`} />
              <span className={`flex items-center gap-2 text-sm ${cur ? 'font-semibold' : ''} ${on ? 'text-ink' : 'text-muted'}`}>
                <span className={`inline-flex size-6 items-center justify-center rounded-full border text-xs font-bold ${on ? 'border-ink bg-ink text-canvas' : 'border-line'}`}>{n}</span>
                {label}
              </span>
            </li>
          );
        })}
      </ol>

      <div className={`grid grid-cols-1 items-start gap-12 ${step < 5 ? 'tab:grid-cols-[minmax(0,1fr)_320px] desk:grid-cols-[minmax(0,1fr)_380px]' : ''}`}>
        <div>
          {step === 1 && (
            <section className="flex flex-col gap-4">
              <h2 className="h-section">Contact and shipping</h2>
              <form noValidate className="grid grid-cols-2 gap-4" onSubmit={(e) => { e.preventDefault(); next1(); }}>
                {ADDRESS_FIELDS.map((fd) => (
                  <Field key={fd.id} {...fd} value={f[fd.id]} error={errors[fd.id]} onChange={(v) => { setS({ ...s, form: { ...f, [fd.id]: v } }); setErrors({ ...errors, [fd.id]: '' }); }} />
                ))}
                <button type="submit" className="btn-primary col-span-2 justify-self-start px-8">Continue to delivery</button>
              </form>
            </section>
          )}

          {step === 2 && (
            <section className="flex flex-col gap-4">
              <h2 className="h-section">Delivery method</h2>
              <div role="radiogroup" aria-label="Delivery method" className="flex flex-col gap-3">
                {DELIVERY.map((d) => (
                  <button key={d.id} type="button" role="radio" aria-checked={s.ship === d.id} onClick={() => setS({ ...s, ship: d.id })} className={`flex min-h-18 items-center gap-4 rounded-card px-5 py-4 text-left ${radio(s.ship === d.id)}`}>
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-ink"><span className={`size-2.5 rounded-full ${s.ship === d.id ? 'bg-ink' : ''}`} /></span>
                    <span className="flex-1"><span className="block font-semibold">{d.name}</span><span className="block text-sm text-muted">{d.meta}</span></span>
                    <span className="font-semibold">{d.cost ? money(d.cost) : 'Free'}</span>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <button type="button" className="btn-primary px-8" onClick={() => go(3)}>Continue to payment</button>
                <button type="button" className="h-12 font-semibold hover:underline" onClick={() => go(1)}>Back</button>
              </div>
            </section>
          )}

          {step === 3 && (
            <section className="flex flex-col gap-4">
              <h2 className="h-section">Payment</h2>
              <div role="radiogroup" aria-label="Payment method" className="grid grid-cols-3 gap-3">
                {(Object.keys(PAY_NAMES) as Pay[]).map((k) => (
                  <button key={k} type="button" role="radio" aria-checked={s.pay === k} onClick={() => setS({ ...s, pay: k })} className={`h-16 rounded-card text-[15px] font-semibold ${radio(s.pay === k)}`}>
                    {PAY_NAMES[k]}
                  </button>
                ))}
              </div>
              {s.pay === 'card' ? (
                <form noValidate className="grid grid-cols-2 gap-4" onSubmit={(e) => { e.preventDefault(); next3(); }}>
                  {CARD_FIELDS.map((fd) => (
                    <Field key={fd.id} {...fd} value={card[fd.id]} error={errors[fd.id]} onChange={(v) => { setCard({ ...card, [fd.id]: v }); setErrors({ ...errors, [fd.id]: '' }); }} />
                  ))}
                  <p className="col-span-2 m-0 text-sm text-muted">Demo checkout: no payment is taken and card details are never stored.</p>
                </form>
              ) : (
                <div className="rounded-card bg-soft p-6 text-sm text-body">You will confirm with {PAY_NAMES[s.pay]} after you review your order.</div>
              )}
              <div className="flex items-center gap-3">
                <button type="button" className="btn-primary px-8" onClick={next3}>Review order</button>
                <button type="button" className="h-12 font-semibold hover:underline" onClick={() => go(2)}>Back</button>
              </div>
            </section>
          )}

          {step === 4 && (
            <section className="flex flex-col gap-4">
              <h2 className="h-section">Review your order</h2>
              {[
                { label: 'Contact', value: f.email, edit: () => go(1) },
                { label: 'Ship to', value: addressText, edit: () => go(1) },
                { label: 'Delivery', value: `${delivery.name} · ${delivery.meta} · ${delivery.cost ? money(delivery.cost) : 'Free'}`, edit: () => go(2) },
                { label: 'Payment', value: payText, edit: () => go(3) },
                { label: 'Items', value: lines.map((l) => `${l.line.qty} × ${l.product.name} (${l.meta}) ${l.price}`).join('\n'), edit: () => setDrawerOpen(true) },
              ].map((r) => (
                <div key={r.label} className="flex justify-between gap-4 border-b border-hair py-4">
                  <div><span className="block text-sm text-muted">{r.label}</span><span className="block whitespace-pre-line">{r.value}</span></div>
                  <button type="button" onClick={r.edit} className="self-start py-1 text-sm font-semibold hover:underline" aria-label={`Edit ${r.label.toLowerCase()}`}>Edit</button>
                </div>
              ))}
              <div className="flex items-center gap-3">
                <button type="button" className="btn-primary px-8" onClick={place}>Place order · {money(total)}</button>
                <button type="button" className="h-12 font-semibold hover:underline" onClick={() => go(3)}>Back</button>
              </div>
            </section>
          )}

          {step === 5 && order && (
            <section className="mx-auto flex max-w-[420px] flex-col items-center gap-6">
              <div className="text-center" role="status">
                <h2 className="h-section">Thank you, {order.first}</h2>
                <p className="mt-1 mb-0 text-body">Your receipt is below. A copy is saved in your account, and we will email {order.email} when it ships.</p>
              </div>
              <Receipt
                title={`Order ${order.no} · ${order.date}`}
                lines={order.lines}
                rows={[['Subtotal', order.sub], [order.method, order.ship]]}
                total={['Total', order.total]}
                footer={`${order.address}\n\nPaid with ${order.pay}`}
              />
              <div className="no-print flex flex-wrap justify-center gap-3">
                <a href="#/" className="btn-primary px-8 no-underline">Continue shopping</a>
                <a href="#/account" className="btn-secondary text-ink no-underline">View in your account</a>
                {window.self === window.top && <button type="button" className="btn-secondary" onClick={() => window.print()}>Print receipt</button>}
              </div>
            </section>
          )}
        </div>

        {step < 5 && (
          <aside className="flex flex-col gap-3 rounded-card border border-hair p-6 tab:sticky tab:top-[104px]">
            <h2 className="m-0 text-base font-semibold">Order summary</h2>
            {lines.map(({ line, product, meta, price }) => (
              <div key={line.key} className="flex items-center gap-3">
                <span className="size-14 shrink-0 overflow-hidden rounded-lg bg-strong"><ProductPhoto product={product} /></span>
                <span className="min-w-0 flex-1 text-sm leading-[1.43]"><span className="block font-semibold">{product.name}</span><span className="block text-muted">{meta} · Qty {line.qty}</span></span>
                <span className="text-sm font-semibold">{price}</span>
              </div>
            ))}
            <div className="flex flex-col gap-1 border-t border-hair pt-3 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>{delivery.cost ? money(delivery.cost) : 'Free'}</span></div>
              <div className="flex justify-between pt-1.5 text-base font-bold"><span>Total</span><span>{money(total)}</span></div>
            </div>
          </aside>
        )}
      </div>
    </main>
  );
}
