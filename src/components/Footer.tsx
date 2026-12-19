import { useState } from 'react';
import { STORE } from '../data';

const COLUMNS: { title: string; links: [string, string][] }[] = [
  { title: 'Support', links: [['Contact us', '#/info/contact'], ['Size guide', '#/info/size-guide'], ['Track an order', '#/info/track-order'], ['Book a fitting', '#/info/fitting']] },
  { title: 'Shopping & care', links: [['Shipping', '#/info/shipping'], ['Returns', '#/info/returns'], ['Materials and care', '#/info/care'], ['Gift cards', '#/info/gift-cards']] },
  { title: 'NOIR-ONE', links: [['Our story', '#/?to=story'], ['Recycled metals', '#/info/recycled-metals'], ['Careers', '#/info/careers'], ['Press', '#/info/press']] },
];
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function Footer() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle');

  return (
    <footer className="mt-16 border-t border-hair bg-canvas">
      <div className="mx-auto max-w-[1280px] px-6 pt-12 pb-6">
        <div className="grid grid-cols-1 items-start gap-x-12 gap-y-8 tab:grid-cols-2">
          <div className="flex max-w-[420px] flex-col gap-3">
            <img src="./brand/noir-one-logo.png" alt="NOIR-ONE, since 2026" className="h-auto w-[140px]" />
            <h2 className="m-0 text-base font-semibold">Notes from the studio</h2>
            <p className="m-0 text-sm leading-[1.43] text-body">New pieces and restocks, about once a month.</p>
            {state === 'done' ? (
              <p className="m-0 text-sm text-accent-ink" role="status">Thank you. You are on the list.</p>
            ) : (
              <form
                noValidate
                className="flex flex-col gap-1.5"
                onSubmit={(e) => { e.preventDefault(); setState(EMAIL.test(email) ? 'done' : 'error'); }}
              >
                <div className="flex flex-wrap gap-2">
                  <label htmlFor="newsletter" className="sr-only">Email address</label>
                  <input
                    id="newsletter"
                    type="email"
                    autoComplete="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setState('idle'); }}
                    aria-invalid={state === 'error'}
                    aria-describedby={state === 'error' ? 'newsletter-error' : undefined}
                    className="field h-12 min-w-0 flex-[1_1_200px]"
                  />
                  <button type="submit" className="btn-primary px-5">Subscribe</button>
                </div>
                {state === 'error' && <span id="newsletter-error" className="text-sm text-error">Enter an email address like name@example.com</span>}
              </form>
            )}
          </div>
          <div className="grid grid-cols-2 gap-6 tab:grid-cols-3">
            {COLUMNS.map((c) => (
              <div key={c.title} className="flex flex-col gap-2.5">
                <h3 className="m-0 mb-1 text-base font-medium">{c.title}</h3>
                {c.links.map(([label, href]) => (
                  <a key={label} href={href} className="py-0.5 text-sm text-body no-underline hover:underline">{label}</a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-hair-soft pt-5 text-[13px] text-muted">
          <span>
            © 2026 NOIR-ONE · <a href="#/info/privacy" className="text-accent-ink">Privacy</a> · <a href="#/info/terms" className="text-accent-ink">Terms</a> · <a href="#/info/accessibility" className="text-accent-ink">Accessibility</a>
          </span>
          <span className="flex flex-wrap items-center gap-4">
            {STORE.social.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="text-body">
                {s.name}<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
            <span className="rounded-full border border-hair px-3 py-1.5" aria-label="Prices shown in US dollars">United States · USD</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
