import type { ReactNode } from 'react';
import { DELIVERY, money, STORE } from '../data';
import { hrefFor } from '../store';
import { ChevronLeft } from '../components/Icons';

/** Help, company and legal pages linked from the footer. Edit the copy here. */
const mail = (subject: string) => `mailto:${STORE.email}?subject=${encodeURIComponent(subject)}`;

export const INFO_PAGES: Record<string, { title: string; group: 'Support' | 'Shopping & care' | 'NOIR-ONE' | 'Legal'; body: ReactNode }> = {
  contact: {
    title: 'Contact us',
    group: 'Support',
    body: (
      <>
        <p>We answer every message within one business day, Monday to Friday.</p>
        <p>Email <a href={mail('Question for NOIR-ONE')}>{STORE.email}</a> and include your order number if you have one. It is on your receipt and in <a href="#/account">your account</a>.</p>
        <h2>Before you write</h2>
        <ul>
          <li>Sizing questions: see the <a href="#/info/size-guide">size guide</a>.</li>
          <li>Delivery times and costs: see <a href="#/info/shipping">shipping</a>.</li>
          <li>Sending something back: see <a href="#/info/returns">returns</a>.</li>
        </ul>
      </>
    ),
  },
  'size-guide': {
    title: 'Size guide',
    group: 'Support',
    body: (
      <>
        <p>Not sure? Choose the middle size. We adjust lengths for free within 60 days of delivery.</p>
        <h2>Necklaces</h2>
        <table>
          <thead><tr><th>Length</th><th>Where it sits</th></tr></thead>
          <tbody>
            <tr><td>40 cm</td><td>At the base of the neck</td></tr>
            <tr><td>45 cm</td><td>On the collarbone. Our most popular length.</td></tr>
            <tr><td>50 cm</td><td>Just below the collarbone, good for layering</td></tr>
          </tbody>
        </table>
        <h2>Chokers</h2>
        <p>Every choker adjusts from 32 to 38 cm with an extender chain or a tie cord.</p>
        <h2>Bracelets</h2>
        <p>Measure your wrist snugly and add about 1 cm.</p>
        <table>
          <thead><tr><th>Bracelet</th><th>Fits wrists</th></tr></thead>
          <tbody>
            <tr><td>16 cm</td><td>Up to 15 cm</td></tr>
            <tr><td>17.5 cm</td><td>15 to 16.5 cm</td></tr>
            <tr><td>19 cm</td><td>16.5 to 18 cm</td></tr>
          </tbody>
        </table>
        <h2>Bangles</h2>
        <p>Bangle sizes are inner diameters in inches. Measure a bangle you already own, from inside edge to inside edge.</p>
        <table>
          <thead><tr><th>Size</th><th>Inner diameter</th></tr></thead>
          <tbody>
            <tr><td>2.4</td><td>57 mm</td></tr>
            <tr><td>2.6</td><td>60 mm</td></tr>
            <tr><td>2.8</td><td>64 mm</td></tr>
          </tbody>
        </table>
        <h2>Rings</h2>
        <table>
          <thead><tr><th>US size</th><th>Inner diameter</th></tr></thead>
          <tbody>
            <tr><td>6</td><td>16.5 mm</td></tr>
            <tr><td>7</td><td>17.3 mm</td></tr>
            <tr><td>8</td><td>18.1 mm</td></tr>
          </tbody>
        </table>
        <h2>Earrings and hair pieces</h2>
        <p>One size. The hair vine is on a soft wire, so you can bend it to fit.</p>
      </>
    ),
  },
  'track-order': {
    title: 'Track an order',
    group: 'Support',
    body: (
      <>
        <p>Orders leave our studio within two business days. When yours ships, we email a tracking link to the address you gave at checkout.</p>
        <p>Orders placed on this device are listed in <a href="#/account">your account</a>, with their receipts.</p>
        <p>No email after three business days? Write to <a href={mail('Where is my order?')}>{STORE.email}</a> with your order number.</p>
      </>
    ),
  },
  fitting: {
    title: 'Book a fitting',
    group: 'Support',
    body: (
      <>
        <p>Choosing a bridal set or a stack of bangles? We offer free 20-minute video fittings to help with lengths, sizes and how pieces sit together.</p>
        <p>Email <a href={mail('Fitting request')}>{STORE.email}</a> with the pieces you are considering and two or three times that suit you.</p>
      </>
    ),
  },
  shipping: {
    title: 'Shipping',
    group: 'Shopping & care',
    body: (
      <>
        <p>Every order is insured and arrives gift boxed.</p>
        <table>
          <thead><tr><th>Option</th><th>Time</th><th>Cost</th></tr></thead>
          <tbody>
            {DELIVERY.map((d) => (
              <tr key={d.id}><td>{d.name}</td><td>{d.meta}</td><td>{d.cost ? money(d.cost) : 'Free'}</td></tr>
            ))}
          </tbody>
        </table>
        <p>Orders leave our studio within two business days. Times above are from dispatch.</p>
      </>
    ),
  },
  returns: {
    title: 'Returns',
    group: 'Shopping & care',
    body: (
      <>
        <p>Return unworn pieces in their original box within 30 days of delivery for a full refund.</p>
        <ul>
          <li>Write to <a href={mail('Return request')}>{STORE.email}</a> with your order number and we will send a prepaid label.</li>
          <li>Refunds go back to your original payment method within 5 business days of the piece reaching us.</li>
          <li>For hygiene, earrings can only be returned unworn with their seal intact.</li>
        </ul>
        <h2>Free adjustments</h2>
        <p>We adjust chain lengths and ring sizes for free within 60 days of delivery, and polish any piece for life.</p>
      </>
    ),
  },
  care: {
    title: 'Materials and care',
    group: 'Shopping & care',
    body: (
      <>
        <h2>Our metals</h2>
        <ul>
          <li><strong>Sterling silver:</strong> 92.5% silver, cast from recycled stock and hallmarked.</li>
          <li><strong>18k gold vermeil:</strong> a thick layer of 18k gold over recycled sterling silver.</li>
          <li><strong>Antique gold:</strong> a warm, darkened gold finish over recycled metal, used for our kundan and bridal pieces.</li>
        </ul>
        <h2>Stones</h2>
        <p>We use hand-set crystal, pearls, kundan and coloured crystals (sapphire-blue, emerald-green, ruby-red, pink and lilac).</p>
        <h2>Everyday care</h2>
        <ul>
          <li>Put jewelry on after perfume, lotion and hairspray.</li>
          <li>Take it off to swim, shower or exercise.</li>
          <li>Wipe with the soft cloth in your box and store each piece flat in its own pouch.</li>
          <li>Keep velvet bangles dry, and brush them gently to lift the pile.</li>
        </ul>
      </>
    ),
  },
  'gift-cards': {
    title: 'Gift cards',
    group: 'Shopping & care',
    body: (
      <>
        <p>Digital gift cards are coming soon.</p>
        <p>Until then, every order arrives gift boxed, and our <a href="#/shop?list=gifts">gifts under $150</a> are a good place to start.</p>
      </>
    ),
  },
  'recycled-metals': {
    title: 'Recycled metals',
    group: 'NOIR-ONE',
    body: (
      <>
        <p>Our sterling silver and the silver under our gold vermeil are cast from recycled stock, so no newly mined silver goes into a NOIR-ONE piece.</p>
        <p>Recycled silver and gold are chemically identical to newly mined metal, and every piece is hallmarked.</p>
      </>
    ),
  },
  careers: {
    title: 'Careers',
    group: 'NOIR-ONE',
    body: (
      <>
        <p>We are a small studio and are not hiring right now.</p>
        <p>If you make, photograph or write about jewelry and would like to work with us, send a note and a few examples to <a href={mail('Working with NOIR-ONE')}>{STORE.email}</a>.</p>
      </>
    ),
  },
  press: {
    title: 'Press',
    group: 'NOIR-ONE',
    body: (
      <>
        <p>For images, samples and interviews, write to <a href={mail('Press enquiry')}>{STORE.email}</a>.</p>
        <p>NOIR-ONE was founded in 2026 on one idea: jewelry described by its form, metal and stone, never by who should wear it.</p>
      </>
    ),
  },
  privacy: {
    title: 'Privacy',
    group: 'Legal',
    body: (
      <>
        <p>This page explains what this website keeps and why.</p>
        <h2>On your device</h2>
        <p>Your bag, wishlist, shop filters, checkout address and past order receipts are saved in your browser's local storage so they are still there when you come back. They are not sent to us by this website. Card numbers are never saved.</p>
        <p>To remove them, clear this site's data in your browser settings.</p>
        <h2>When you contact us</h2>
        <p>If you email us or join the newsletter, we use your email address only to reply or to send the newsletter. You can unsubscribe at any time.</p>
      </>
    ),
  },
  terms: {
    title: 'Terms',
    group: 'Legal',
    body: (
      <>
        <p>Prices are in US dollars. Standard insured shipping is free.</p>
        <p>Colours and finishes can vary slightly between screens and between hand-finished pieces.</p>
        <p>Returns and adjustments are covered on the <a href="#/info/returns">returns page</a>.</p>
      </>
    ),
  },
  accessibility: {
    title: 'Accessibility',
    group: 'Legal',
    body: (
      <>
        <p>We want everyone to be able to browse and buy from NOIR-ONE. This site aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>
        <ul>
          <li>Every page works with a keyboard, and a "Skip to content" link is the first thing you reach.</li>
          <li>Text and buttons meet AA colour contrast.</li>
          <li>Every product photo has a written description.</li>
          <li>The revolving gallery can be paused, and stops moving if your device asks for reduced motion.</li>
        </ul>
        <p>If something does not work for you, tell us at <a href={mail('Accessibility')}>{STORE.email}</a> and we will fix it.</p>
      </>
    ),
  },
};

export function Info({ slug }: { slug: string }) {
  const page = INFO_PAGES[slug];
  if (!page) {
    return (
      <main className="mx-auto max-w-[1280px] px-6 py-24 text-center">
        <h1 className="h-page">We couldn’t find that page</h1>
        <a href="#/" className="btn-primary mt-6 no-underline">Back to the shop</a>
      </main>
    );
  }
  const siblings = Object.entries(INFO_PAGES).filter(([, p]) => p.group === page.group);
  return (
    <main className="mx-auto grid max-w-[1128px] grid-cols-1 gap-10 px-6 pt-8 tab:grid-cols-[200px_minmax(0,1fr)]">
      <nav aria-label={page.group} className="flex flex-col gap-1 text-sm">
        <a href={hrefFor({ name: 'home' })} className="mb-2 inline-flex items-center gap-1 py-2 text-muted no-underline hover:underline">
          <ChevronLeft size={14} /> Home
        </a>
        <span className="mb-1 font-semibold text-ink">{page.group}</span>
        {siblings.map(([s, p]) => (
          <a
            key={s}
            href={`#/info/${s}`}
            aria-current={s === slug ? 'page' : undefined}
            className={`flex min-h-10 items-center rounded-lg px-3 no-underline hover:bg-soft ${s === slug ? 'bg-soft font-semibold text-ink' : 'text-body'}`}
          >
            {p.title}
          </a>
        ))}
      </nav>
      <article className="prose-info max-w-[680px]">
        <h1 className="h-page">{page.title}</h1>
        {page.body}
      </article>
    </main>
  );
}
