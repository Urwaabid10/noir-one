const { chromium } = require('playwright');
// Clicks through every page, button and flow of the built site and prints PASS/FAIL per check.
// Run: npm run build && npx vite preview --port 4173 (in another terminal), then: node scripts/site-check.cjs
// Needs Playwright with Chromium (npm i -D playwright && npx playwright install chromium).
require('fs').mkdirSync('qa-shots', { recursive: true });
const B = 'http://localhost:4173/';
const R = []; const log = (ok, name, info='') => { R.push([ok, name, info]); };
async function check(name, fn) { try { const r = await fn(); log(r !== false, name, typeof r === 'string' ? r : ''); } catch (e) { log(false, name, e.message.split('\n')[0]); } }
const errs = [];
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const pg = await ctx.newPage();
  pg.on('pageerror', e => errs.push('pageerror ' + e.message));
  pg.on('console', m => { if (m.type() === 'error') errs.push('console ' + m.text()); });
  pg.on('requestfailed', r => { if (!r.url().includes('fonts.g')) errs.push('reqfail ' + r.url()); });
  pg.on('response', r => { if (r.status() >= 400) errs.push('http ' + r.status() + ' ' + r.url()); });
  await pg.goto(B); await pg.evaluate(() => localStorage.clear()); await pg.reload(); await pg.waitForTimeout(800);
  const h1 = () => pg.locator('main h1').first().innerText();
  const go = async (h) => { await pg.goto(B + h); await pg.waitForTimeout(400); };

  // ---- Header
  await check('nav: Shop dropdown opens on click', async () => { await pg.click('header button:has-text("Shop")'); await pg.waitForTimeout(200); return await pg.locator('#shop-menu').isVisible(); });
  await check('nav: Shop dropdown keyboard toggle', async () => { await go('#/wishlist'); await pg.mouse.move(5, 600); await pg.focus('header button:has-text("Shop")'); await pg.keyboard.press('Enter'); const a = await pg.locator('#shop-menu').isVisible(); await pg.keyboard.press('Escape'); const b2 = await pg.locator('#shop-menu').count(); return (a && b2 === 0) || `open=${a} closedAfterEsc=${b2 === 0}`; });
  for (const [label, title] of [['Necklaces','Necklaces'],['Chokers','Chokers'],['Jewelry sets','Jewelry sets'],['Earrings','Earrings'],['Bangles and bracelets','Bangles and bracelets'],['Hair accessories','Hair accessories'],['Gifts under $150','Gifts under $150'],['All jewelry','All jewelry']]) {
    await check(`nav: Shop > ${label}`, async () => { await go(''); await pg.hover('header button:has-text("Shop")'); await pg.click(`#shop-menu a:has-text("${label}")`); await pg.waitForTimeout(300); return (await h1()) === title || `${pg.url().split('#')[1]} → ${await h1()}`; });
  }
  for (const [t, exp] of [['New in','New in'],['Bestsellers','Bestsellers']]) await check(`nav: ${t}`, async () => { await go(''); await pg.click(`header nav a:has-text("${t}")`); await pg.waitForTimeout(300); return (await h1()) === exp || `got ${await h1()}`; });
  for (const [t, id] of [['Collections','collection'],['Our story','story']]) await check(`nav: ${t} scrolls to section`, async () => { await go('#/shop'); await pg.click(`header nav a:has-text("${t}")`); await pg.waitForTimeout(1200); const top = await pg.evaluate(i => document.getElementById(i).getBoundingClientRect().top, id); return Math.abs(top - 96) < 60 || `section top at ${top}`; });
  await check('nav: same anchor clicked twice re-scrolls', async () => { await go('#/?to=story'); await pg.waitForTimeout(800); await pg.evaluate(() => window.scrollTo(0, 0)); await pg.waitForTimeout(300); await pg.click('header nav a:has-text("Our story")'); await pg.waitForTimeout(1000); const top = await pg.evaluate(() => document.getElementById('story').getBoundingClientRect().top); return Math.abs(top - 96) < 60 || `stays at top (story top ${Math.round(top)})`; });
  await check('nav: Collections → bow edit tab active on list page', async () => { await go('#/shop?list=bow'); return (await h1()) === 'The bow edit' && (await pg.locator('header nav a[aria-current=page]').innerText()) === 'Collections'; });
  await check('nav: logo goes home', async () => { await go('#/shop'); await pg.click('header a[aria-label="NOIR-ONE home"]'); await pg.waitForTimeout(300); return pg.url().endsWith('#/') || pg.url(); });
  await check('nav: Account opens account page', async () => { await go(''); await pg.click('header a[aria-label="Account"]'); await pg.waitForTimeout(400); return (await h1()) === 'Your account' || await h1(); });
  await check('skip link keeps you on the page', async () => { await go('#/shop'); await pg.reload(); await pg.waitForTimeout(300); await pg.keyboard.press('Tab'); const t = await pg.evaluate(() => document.activeElement.textContent); await pg.keyboard.press('Enter'); await pg.waitForTimeout(300); const f = await pg.evaluate(() => document.activeElement.id); return (pg.url().includes('#/shop') && t.trim() === 'Skip to content' && f === 'main') || `"${t.trim()}" went to ${pg.url()} focus=${f}`; });

  // ---- Search
  await check('search: opens, focuses input', async () => { await go(''); await pg.click('header button[aria-label="Search"]'); return (await pg.evaluate(() => document.activeElement.id)) === 'search'; });
  for (const q of ['pearl','earrings','bangle','bridal','gold','gold earrings','maang tikka','zzz']) await check(`search: "${q}"`, async () => { await pg.fill('#search', q); await pg.waitForTimeout(150); const n = await pg.locator('[aria-label=Search] a').count(); return `${n} results`; });
  await check('search: Enter opens first result', async () => { await pg.fill('#search', 'ruby'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(400); return pg.url().includes('ruby-vine-bracelet') || pg.url(); });
  await check('search: Escape closes', async () => { await pg.click('header button[aria-label="Search"]'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(200); return (await pg.locator('#search').count()) === 0; });

  // ---- Hero gallery
  await go('');
  await check('gallery: next changes front piece', async () => { const a = await pg.locator('[aria-roledescription=carousel] [aria-live] span').first().innerText(); await pg.click('[aria-label="Next piece"]'); await pg.waitForTimeout(800); const c = await pg.locator('[aria-roledescription=carousel] [aria-live] span').first().innerText(); return a !== c || 'same'; });
  await check('gallery: previous', async () => { await pg.click('[aria-label="Previous piece"]'); await pg.waitForTimeout(800); return true; });
  await check('gallery: pause toggles label', async () => { await pg.click('[aria-label="Pause rotation"]'); return await pg.locator('[aria-label="Play rotation"]').count() === 1; });
  await check('gallery: paused really stops', async () => { await pg.mouse.move(5, 5); const t = () => pg.evaluate(() => document.querySelector('[aria-roledescription=carousel] button').style.left); const a = await t(); await pg.waitForTimeout(1200); return a === await t() || 'still moving'; });
  await pg.click('[aria-label="Play rotation"]');
  await check('gallery: arrow keys rotate', async () => { await pg.focus('[aria-label="Next piece"]'); const a = await pg.locator('[aria-roledescription=carousel] [aria-live] span').first().innerText(); await pg.locator('[aria-roledescription=carousel]').press('ArrowLeft'); await pg.waitForTimeout(800); return a !== await pg.locator('[aria-roledescription=carousel] [aria-live] span').first().innerText() || 'no change (region not focusable?)'; });
  await check('gallery: region is keyboard-focusable', async () => (await pg.locator('[aria-roledescription=carousel]').getAttribute('tabindex')) !== null || 'no tabindex');
  await check('gallery: drag rotates', async () => { const box = await pg.locator('[aria-roledescription=carousel]').boundingBox(); const a = await pg.locator('[aria-roledescription=carousel] [aria-live] span').first().innerText(); await pg.mouse.move(box.x + 300, box.y + 100); await pg.mouse.down(); await pg.mouse.move(box.x + 700, box.y + 100, { steps: 10 }); await pg.mouse.up(); await pg.waitForTimeout(900); return a !== await pg.locator('[aria-roledescription=carousel] [aria-live] span').first().innerText() || 'no change'; });
  await check('gallery: tap to explore opens quick view', async () => { await pg.click('text=Tap to explore'); return await pg.locator('[role=dialog]').isVisible(); });
  await check('quick view: wishlist toggle', async () => { await pg.click('[role=dialog] button[aria-label="Save to wishlist"]'); return (await pg.locator('header a[aria-label^="Wishlist, 1"]').count()) === 1; });
  await check('quick view: size pill selects', async () => { const pills = pg.locator('[role=dialog] fieldset >> nth=1 >> button'); const n = await pills.count(); await pills.nth(0).click(); return (await pills.nth(0).getAttribute('aria-pressed')) === 'true' || `n=${n}`; });
  await check('quick view: view full details', async () => { await pg.click('[role=dialog] >> text=View full details'); await pg.waitForTimeout(400); return pg.url().includes('#/product/') && (await pg.locator('[role=dialog]').count()) === 0; });

  // ---- Home sections
  await go('');
  await check('home: 6 category tiles link correctly', async () => { const hs = await pg.locator('h2:has-text("Shop by category") ~ div a, section:has(h2:has-text("Shop by category")) a').evaluateAll(as => as.map(a => a.getAttribute('href'))); return hs.join(' '); });
  await check('home: Bestsellers Show all', async () => { await pg.click('section:has(h2:has-text("Bestsellers")) >> text=Show all'); await pg.waitForTimeout(300); return (await h1()) === 'Bestsellers'; });
  await check('home: bestsellers lead with Bestseller pieces', async () => { await go(''); const badges = await pg.locator('section:has(h2:has-text("Bestsellers")) article').evaluateAll(as => as.map(a => (a.querySelector('span.pointer-events-none')?.textContent ?? '—'))); const n = badges.filter(b => b === 'Bestseller').length; return badges.slice(0, n).every(b => b === 'Bestseller') || badges.join(','); });
  await check('card: photo dots switch view', async () => { const c = pg.locator('section:has(h2:has-text("Bestsellers")) article').first(); await c.locator('button[aria-label="Photo 2 of 3"]').click(); return (await c.locator('button[aria-label="Photo 2 of 3"]').getAttribute('aria-current')) === 'true'; });
  await check('card: heart toggles', async () => { const c = pg.locator('section:has(h2:has-text("Bestsellers")) article').nth(1); await c.locator('button[aria-pressed]').first().click(); return (await c.locator('button[aria-pressed]').first().getAttribute('aria-pressed')) === 'true'; });
  await check('card: quick add opens bag with item', async () => { const c = pg.locator('section:has(h2:has-text("Bestsellers")) article').first(); await c.locator('text=Quick add').click(); await pg.waitForTimeout(400); return (await pg.locator('[aria-label="Your bag"]').innerText()).includes('1 item') || 'bag text wrong'; });
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(200);
  await check('card: name link opens product', async () => { const c = pg.locator('section:has(h2:has-text("New in")) article h3 a').first(); const n = await c.innerText(); await c.click(); await pg.waitForTimeout(400); return (await pg.locator('main h1').first().innerText()) === n; });
  await go('');
  await check('home: New in Show all', async () => { await pg.click('section:has(h2:has-text("New in")) >> text=Show all'); await pg.waitForTimeout(300); return (await h1()) === 'New in'; });
  await go('');
  await check('home: Shop the bow edit', async () => { await pg.click('text=Shop the bow edit'); await pg.waitForTimeout(300); const names = await pg.locator('main article h3').allInnerTexts(); return ((await h1()) === 'The bow edit' && names.length === 5 && names.every(n => /bow|wreath/i.test(n))) || `${await h1()}: ${names.join(', ')}`; });
  await go('');
  await check('home: review piece link → that piece reviews tab', async () => { await pg.locator('figcaption a').nth(1).click(); await pg.waitForTimeout(700); return ((await pg.locator('[role=tab][aria-selected=true]').innerText()) === 'Reviews' && (await h1()) === 'Rani pearl bridal set' && (await pg.locator('#info').evaluate(e => Math.abs(e.getBoundingClientRect().top - 96) < 80))) || `${await h1()}`; });
  await check('home: Shop all pieces button', async () => { await go(''); await pg.click('text=Shop all 17 pieces'); await pg.waitForTimeout(300); return (await h1()) === 'All jewelry'; });
  await check('product reviews: are they about this piece?', async () => { await go('#/product/velvet-jhumka-bangles?tab=reviews'); const t = await pg.locator('[role=tabpanel]').innerText(); return (!/Laurel|kundan set|bow suite|blue/i.test(t) && /maroon velvet/.test(t)) || 'wrong reviews: ' + t.slice(0, 100); });
  await check('every product has its own review', async () => { const miss = []; for (const id of ['heritage-kundan-set','laurel-vine-set','ribbon-bow-suite','frost-vine-set','blossom-drape-choker','midnight-drop-set','fleur-chain','petite-bow-necklace','emerald-pearl-choker','rani-pearl-bridal-set','velvet-jhumka-bangles','ruby-vine-bracelet','bow-tassel-earrings','pearl-wreath-earrings','bow-solitaire-drops','cherry-pearl-studs','lilac-hair-vine']) { await go('#/product/' + id + '?tab=reviews'); if (await pg.locator('text=No written reviews').count()) miss.push(id); } return miss.length === 0 || miss.join(','); });

  // ---- Newsletter + footer
  await go('');
  await check('newsletter: invalid shows error', async () => { await pg.fill('#newsletter', 'abc'); await pg.click('footer button:has-text("Subscribe")'); return await pg.locator('#newsletter-error').isVisible(); });
  await check('newsletter: valid shows thanks', async () => { await pg.fill('#newsletter', 'a@b.co'); await pg.click('footer button:has-text("Subscribe")'); return await pg.locator('footer [role=status]').isVisible(); });
  await check('footer: links that go nowhere', async () => { const hs = await pg.locator('footer a').evaluateAll(as => as.map(a => `${a.textContent.trim()}=${a.getAttribute('href')}`)); const dead = hs.filter(h => h.endsWith('=#/')); return dead.length === 0 || `${dead.length} placeholder links: ${dead.map(d => d.split('=')[0]).join(', ')}`; });
  await check('footer: every info link opens a page with its title', async () => { const links = await pg.locator('footer a[href^="#/info/"]').evaluateAll(as => as.map(a => [a.textContent.trim(), a.getAttribute('href')])); const bad = []; for (const [t, h] of links) { await go(h); const got = await h1(); if (got !== t && !(t === 'Track an order' && got === 'Track an order')) bad.push(`${t}→${got}`); } return bad.length === 0 ? `${links.length} pages ok` : bad.join(', '); });
  await check('footer: social links open new tab', async () => (await pg.locator('footer a[target=_blank]').count()) === 3);
  await check('info: unknown page', async () => { await go('#/info/nope'); return (await h1()).includes('find'); });

  // ---- Shop
  await go('#/shop');
  await check('shop: All shows 17', async () => (await pg.locator('main article').count()) === 17 || String(await pg.locator('main article').count()));
  await check('shop: category chips', async () => { const out = []; for (const c of ['Necklaces','Chokers','Jewelry sets','Earrings','Bangles and bracelets','Hair accessories']) { await pg.click(`nav[aria-label=Categories] a:has-text("${c}")`); await pg.waitForTimeout(250); out.push(`${c}:${await pg.locator('main article').count()}`); } return out.join(' '); });
  await go('#/shop');
  await check('shop: price filter under 150', async () => { await pg.click('button:has-text("Price")'); await pg.click('#filter-panel button:has-text("Under $150")'); await pg.waitForTimeout(200); const ps = await pg.locator('main article').evaluateAll(as => as.map(a => +a.innerText.match(/\$(\d+)/g).pop().slice(1))); return ps.every(p => p < 150) ? `${ps.length} ok` : `bad ${ps}`; });
  await check('shop: metal filter', async () => { await pg.click('button:has-text("Metal")'); await pg.click('#filter-panel button:has-text("Sterling silver")'); await pg.waitForTimeout(200); return `${await pg.locator('main article').count()} results`; });
  await check('shop: empty state + clear keeps category?', async () => { await go('#/shop?cat=earrings'); await pg.click('button:has-text("Stone")'); await pg.click('#filter-panel button:has-text("Kundan")'); await pg.waitForTimeout(200); const empty = await pg.locator('text=Nothing matches those filters').isVisible(); await pg.click('text=Clear all filters'); await pg.waitForTimeout(300); return (empty && (await h1()) === 'Earrings') || `empty=${empty}, after clear: ${await h1()} (${pg.url().split('#')[1]})`; });
  await check('shop: list + category combine', async () => { await go('#/shop?list=best'); await pg.click('nav[aria-label=Categories] a:has-text("Earrings")'); await pg.waitForTimeout(300); return `${await h1()} (${await pg.locator('main article').count()})`; });
  await check('shop: active filter chip removes', async () => { await pg.click('button:has-text("Availability")'); await pg.click('#filter-panel button:has-text("In stock only")'); await pg.click('button[aria-label="Remove filter In stock only"]'); return (await pg.locator('button[aria-label^="Remove filter"]').count()) === 0; });
  await check('shop: sort price asc', async () => { await pg.selectOption('main select', 'price-asc'); await pg.waitForTimeout(200); const ps = await pg.locator('main article').evaluateAll(as => as.map(a => +a.innerText.match(/\$(\d+)/g).pop().slice(1))); return ps.every((p, i) => !i || ps[i-1] <= p) || ps.join(','); });
  await check('shop: sort price desc', async () => { await pg.selectOption('main select', 'price-desc'); await pg.waitForTimeout(200); const ps = await pg.locator('main article').evaluateAll(as => as.map(a => +a.innerText.match(/\$(\d+)/g).pop().slice(1))); return ps.every((p, i) => !i || ps[i-1] >= p) || ps.join(','); });
  await check('shop: sort rating', async () => { await pg.selectOption('main select', 'rating'); return true; });
  await check('shop: filters survive reload', async () => { await pg.reload(); await pg.waitForTimeout(400); return (await pg.locator('main select').inputValue()) === 'rating'; });
  await pg.selectOption('main select', 'featured');

  // ---- Product
  await go('#/product/cherry-pearl-studs');
  await check('product: thumbnails switch', async () => { await pg.click('button[aria-label="Photo 3"]'); return (await pg.locator('button[aria-label="Photo 3"]').getAttribute('aria-pressed')) === 'true'; });
  await check('product: zoom toggles', async () => { await pg.click('main button[aria-label^="Zoom in"]'); return await pg.locator('main button[aria-label="Zoom out"]').count() === 1; });
  await check('product: tabs click', async () => { const out = []; for (const t of ['Materials & care','Shipping & returns','Reviews','Details']) { await pg.click(`[role=tab]:has-text("${t}")`); out.push((await pg.locator('[role=tabpanel]').innerText()).slice(0, 50).replace(/\n/g, ' ')); } return out.join(' | '); });
  await check('product: tabs arrow keys', async () => { await pg.focus('[role=tab][aria-selected=true]'); await pg.keyboard.press('ArrowRight'); return (await pg.locator('[role=tab][aria-selected=true]').innerText()) === 'Materials & care'; });
  await check('product: care tab text fits the piece', async () => { const t = await pg.locator('[role=tabpanel]').innerText(); return (!/Heritage set|ring sizes|chain/i.test(t) && /posts/.test(t)) || 'generic copy: ' + t.slice(0, 120); });
  await check('product: "Only 2 left" shown', async () => await pg.locator('text=Only 2 left').isVisible());
  await check('product: add 3 when only 2 in stock', async () => { await pg.evaluate(() => localStorage.clear()); await pg.reload(); await pg.waitForTimeout(400); for (let i = 0; i < 3; i++) { const btn = pg.locator('aside button.btn-primary'); if (await btn.isDisabled()) break; await btn.click(); await pg.waitForTimeout(250); await pg.keyboard.press('Escape'); await pg.waitForTimeout(200); } const t = await pg.locator('header button[aria-label^="Bag"]').getAttribute('aria-label'); const btn = await pg.locator('aside button.btn-primary').innerText(); return (t.includes('2 items') && /All 2/.test(btn)) || `${t} (stock is 2), button "${btn}"`; });
  await check('product: save to wishlist', async () => { await pg.click('aside button:has-text("Save to wishlist")'); return await pg.locator('aside button:has-text("Saved to wishlist")').count() === 1; });
  await check('product: back link to category', async () => { await pg.click('main a:has-text("Earrings")'); await pg.waitForTimeout(300); return (await h1()) === 'Earrings'; });
  await check('product: bad id', async () => { await go('#/product/nope'); return (await h1()).includes('find'); });
  await check('product: related shows same category first', async () => { await go('#/product/lilac-hair-vine'); return (await pg.locator('section:has(h2:has-text("You may also like")) article h3').allInnerTexts()).join(', '); });

  // ---- Bag drawer
  await go('');
  await check('bag: + / − / remove / receipt', async () => { await pg.evaluate(() => localStorage.setItem('noir-one-store-v1', JSON.stringify({ cart: [{ key: 'fleur-chain|gold|45 cm', id: 'fleur-chain', metal: 'gold', size: '45 cm', qty: 1 }, { key: 'ruby-vine-bracelet|gold|17.5 cm', id: 'ruby-vine-bracelet', metal: 'gold', size: '17.5 cm', qty: 1 }], wishlist: ['fleur-chain', 'lilac-hair-vine'] }))); await pg.reload(); await pg.waitForTimeout(300); await pg.click('header button[aria-label^="Bag"]'); const d = pg.locator('[aria-label="Your bag"]'); const first = d.locator('button[aria-label^="Increase"]').first(); await first.click(); await first.click(); await first.click(); const qty = await d.locator('[aria-live=polite]').first().innerText(); await d.locator('button:has-text("View order summary as receipt")').click(); const rc = await d.locator('text=Order summary').count(); await d.locator('button:has-text("Back to bag")').click(); await d.locator('button[aria-label^="Decrease"]').first().click(); const q2 = await d.locator('[aria-live=polite]').first().innerText(); await d.locator('button:has-text("Remove")').last().click(); const lines = await d.locator('button:has-text("Remove")').count(); return (qty === '4' && rc >= 1 && q2 === '3' && lines === 1) || `qty after 3×+ = ${qty}, receipt=${rc}, after − ${q2}, lines ${lines}`; });
  await check('bag: backdrop click closes', async () => { await pg.mouse.click(50, 400); await pg.waitForTimeout(200); const closed = (await pg.locator('[aria-label="Your bag"]').count()) === 0; return closed || 'still open'; });
  await check('bag: + stops at stock', async () => { await pg.evaluate(() => localStorage.setItem('noir-one-store-v1', JSON.stringify({ cart: [{ key: 'cherry-pearl-studs|gold|One size', id: 'cherry-pearl-studs', metal: 'gold', size: 'One size', qty: 1 }], wishlist: [] }))); await pg.reload(); await pg.waitForTimeout(300); await pg.click('header button[aria-label^="Bag"]'); const inc = pg.locator('[aria-label="Your bag"] button[aria-label^="Increase"]'); await inc.click(); const dis = await inc.isDisabled(); const q = await pg.locator('[aria-label="Your bag"] [aria-live=polite]').innerText(); await pg.keyboard.press('Escape'); return (dis && q === '2') || `qty=${q} disabled=${dis}`; });
  await check('bag: close button', async () => { await pg.waitForTimeout(300); await pg.click('header button[aria-label^="Bag"]'); await pg.waitForTimeout(400); await pg.click('[aria-label="Your bag"] button[aria-label="Close bag"]'); await pg.waitForTimeout(200); return (await pg.locator('[aria-label="Your bag"]').count()) === 0; });
  await check('bag: product thumb link', async () => { await pg.click('header button[aria-label^="Bag"]'); await pg.locator('[aria-label="Your bag"] a[aria-label]').first().click(); await pg.waitForTimeout(300); return pg.url().includes('#/product/'); });

  // ---- Checkout
  await go('#/checkout');
  await check('checkout: empty fields show errors', async () => { await pg.click('text=Continue to delivery'); return `${await pg.locator('[id$=-err]').count()} errors, focus=${await pg.evaluate(() => document.activeElement.id)}`; });
  await check('checkout: bad email', async () => { await pg.fill('#co-email', 'nope'); await pg.click('text=Continue to delivery'); return await pg.locator('#co-email-err').innerText(); });
  await check('checkout: step 1 → 2', async () => { for (const [k, v] of [['email','sam@example.com'],['first','Sam'],['last','Rivera'],['address','1 Main St'],['city','Austin'],['zip','78701']]) await pg.fill('#co-' + k, v); await pg.click('text=Continue to delivery'); return await pg.locator('h2:has-text("Delivery method")').isVisible(); });
  await check('checkout: delivery choice updates total', async () => { await pg.click('[role=radio]:has-text("Express")'); return (await pg.locator('aside:has-text("Order summary")').innerText()).includes('$25'); });
  await check('checkout: back then forward keeps data', async () => { await pg.click('main button:has-text("Back")'); const v = await pg.inputValue('#co-first'); await pg.click('text=Continue to delivery'); return v === 'Sam'; });
  await pg.click('text=Continue to payment');
  await check('checkout: card errors', async () => { await pg.click('text=Review order'); return `${await pg.locator('[id$=-err]').count()} errors`; });
  await check('checkout: bad expiry accepted?', async () => { await pg.fill('#co-card', '4242 4242 4242 4242'); await pg.fill('#co-exp', '99/99'); await pg.fill('#co-cvc', '1'); await pg.click('text=Review order'); const rev = await pg.locator('h2:has-text("Review your order")').count(); if (rev) await pg.click('main button:has-text("Back")'); const msgs = await pg.locator('[id$=-err]').allInnerTexts(); if (rev) return 'accepts expiry 99/99 and 1-digit code'; await pg.fill('#co-exp', '01/24'); await pg.click('text=Review order'); const exp = await pg.locator('#co-exp-err').innerText().catch(() => ''); await pg.fill('#co-exp', '12/30'); await pg.fill('#co-cvc', '123'); await pg.click('text=Review order'); const ok = await pg.locator('h2:has-text("Review your order")').count(); if (ok) await pg.click('main button:has-text("Back")'); return (ok === 1 && /expired/.test(exp)) || `${msgs.join(' | ')} | old: ${exp} | valid passes: ${ok}`; });
  await check('checkout: Apple Pay path', async () => { await pg.click('[role=radio]:has-text("Apple Pay")'); await pg.click('text=Review order'); return await pg.locator('text=Apple Pay').first().isVisible(); });
  await check('checkout: Edit links', async () => { await pg.click('button[aria-label="Edit delivery"]'); const ok = await pg.locator('h2:has-text("Delivery method")').isVisible(); await pg.click('text=Continue to payment'); await pg.click('text=Review order'); return ok; });
  await check('checkout: Edit items opens bag', async () => { await pg.click('button[aria-label="Edit items"]'); const ok = await pg.locator('[aria-label="Your bag"]').isVisible(); await pg.keyboard.press('Escape'); return ok; });
  await check('checkout: place order → receipt', async () => { await pg.click('button:has-text("Place order")'); await pg.waitForTimeout(400); return `${await pg.locator('h2:has-text("Thank you")').innerText()} / bag=${await pg.locator('header button[aria-label^="Bag"]').getAttribute('aria-label')}`; });
  await check('checkout: print button', async () => await pg.locator('button:has-text("Print receipt")').isVisible());
  await check('checkout: order saved in account', async () => { await pg.click('text=View in your account'); await pg.waitForTimeout(400); const n = await pg.locator('main li').count(); await pg.locator('main li button').first().click(); const rc = await pg.locator('main li').first().innerText(); return (n >= 1 && /Subtotal/.test(rc)) || `orders=${n}`; });
  await check('checkout: reload after order', async () => { await go('#/checkout'); await pg.reload(); await pg.waitForTimeout(400); return (await h1()) === 'Your bag is empty' || await h1(); });

  // ---- Wishlist
  await go('#/wishlist');
  await pg.evaluate(() => localStorage.setItem('noir-one-store-v1', JSON.stringify({ cart: [], wishlist: ['fleur-chain', 'lilac-hair-vine', 'ruby-vine-bracelet'] }))); await pg.reload(); await pg.waitForTimeout(300);
  await check('wishlist: items', async () => (await pg.locator('main article').count()) === 3 || `${await pg.locator('main article').count()} saved`);
  await check('wishlist: move to bag', async () => { const n = await pg.locator('main article').count(); await pg.click('main button:has-text("Move to bag")'); await pg.waitForTimeout(200); const bag = await pg.locator('[aria-label="Your bag"]').isVisible(); await pg.keyboard.press('Escape'); await pg.waitForTimeout(200); return ((await pg.locator('main article').count()) === n - 1 && bag) || 'not moved'; });
  await check('wishlist: remove → empty state', async () => { while (await pg.locator('main button:has-text("Remove")').count()) await pg.locator('main button:has-text("Remove")').first().click(); return await pg.locator('text=Nothing saved yet').isVisible(); });
  await check('wishlist: browse bestsellers', async () => { await pg.click('text=Browse bestsellers'); await pg.waitForTimeout(300); return (await h1()) === 'Bestsellers'; });

  // ---- Scroll position when changing pages
  await check('page change starts at top', async () => { await go(''); await pg.evaluate(() => window.scrollTo(0, 3000)); await pg.waitForTimeout(300); await pg.locator('footer a:has-text("Our story")').click(); await pg.waitForTimeout(100); await go('#/shop'); await pg.evaluate(() => window.scrollTo(0, 2000)); await pg.waitForTimeout(200); await pg.locator('main article h3 a').last().click(); await pg.waitForTimeout(80); const y = await pg.evaluate(() => scrollY); return y < 50 || `scrollY=${y} right after navigating (smooth scroll animation)`; });

  // ---- Generic audits on every page, desktop and phone
  const pages = ['', '#/shop', '#/product/rani-pearl-bridal-set', '#/wishlist', '#/checkout', '#/account', '#/info/size-guide'];
  for (const [w, h] of [[1440, 900], [1024, 768], [768, 1024], [390, 844], [320, 640]]) {
    const p2 = await b.newPage({ viewport: { width: w, height: h } });
    p2.on('pageerror', e => errs.push(`pageerror@${w} ` + e.message));
    await p2.goto(B); await p2.evaluate(() => { localStorage.clear(); localStorage.setItem('noir-one-store-v1', JSON.stringify({ cart: [{ key: 'fleur-chain|gold|45 cm', id: 'fleur-chain', metal: 'gold', size: '45 cm', qty: 1 }], wishlist: ['fleur-chain'] })); });
    for (const pth of pages) {
      await p2.goto(B + pth); await p2.waitForTimeout(500);
      for (let y = 0; y < 6000; y += 700) { await p2.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y); await p2.waitForTimeout(60); }
      await p2.waitForTimeout(300);
      const a = await p2.evaluate(() => {
        const out = { overflow: document.documentElement.scrollWidth - innerWidth, brokenImg: [], noName: [], small: [], noAlt: [] };
        document.querySelectorAll('img').forEach(i => { if (i.complete && i.naturalWidth === 0) out.brokenImg.push(i.src); if (!i.hasAttribute('alt')) out.noAlt.push(i.src); });
        document.querySelectorAll('button, a, input, select').forEach(el => {
          const r = el.getBoundingClientRect(); if (!r.width || getComputedStyle(el).visibility === 'hidden') return;
          const name = (el.getAttribute('aria-label') || el.textContent || el.labels?.[0]?.textContent || el.getAttribute('title') || '').trim();
          if (!name && el.tagName !== 'INPUT') out.noName.push(el.outerHTML.slice(0, 80));
          const inline = (el.tagName === 'A' && el.closest('p, span, li, figcaption, footer, h3, div.flex.items-center.gap-1\\.5') && r.height < 30) || el.textContent.trim() === 'Skip to content';
          if ((r.width < 24 || r.height < 24) && !inline) out.small.push(`${el.tagName} "${name.slice(0, 20)}" ${Math.round(r.width)}x${Math.round(r.height)}`);
        });
        return out;
      });
      const issues = [];
      if (a.overflow > 0) issues.push(`overflow ${a.overflow}px`);
      if (a.brokenImg.length) issues.push(`broken img ${a.brokenImg}`);
      if (a.noAlt.length) issues.push(`img no alt ${a.noAlt.length}`);
      if (a.noName.length) issues.push(`no name: ${a.noName.join(' | ')}`);
      if (a.small.length) issues.push(`small targets: ${[...new Set(a.small)].slice(0, 6).join(', ')}`);
      log(issues.length === 0, `audit ${w}px ${pth || 'home'}`, issues.join(' ; '));
      if (w === 390 || w === 320 || w === 768) await p2.screenshot({ path: `qa/${w}-${(pth || 'home').replace(/[#\/]/g, '_')}.png`, fullPage: false });
    }
    if (w === 390) {
      await check('phone: menu opens and links work', async () => { await p2.goto(B); await p2.click('button[aria-label=Menu]'); await p2.click('nav[aria-label=Mobile] a:has-text("Earrings")'); await p2.waitForTimeout(400); return `${await p2.locator('main h1').first().innerText()}, menu closed=${(await p2.locator('nav[aria-label=Mobile]').count()) === 0}`; });
      await check('phone: menu has Account', async () => { await p2.goto(B); await p2.click('button[aria-label=Menu]'); await p2.click('nav[aria-label=Mobile] a:has-text("Account")'); await p2.waitForTimeout(300); return (await p2.locator('main h1').first().innerText()) === 'Your account'; });
      await check('phone: sticky add-to-bag bar', async () => { await p2.goto(B + '#/product/fleur-chain'); await p2.waitForTimeout(400); await p2.locator('main > div.fixed button:has-text("Add to bag")').click(); return await p2.locator('[aria-label="Your bag"]').isVisible(); });
      await check('phone: gallery carousel taps open quick view', async () => { await p2.goto(B); await p2.keyboard.press('Escape'); await p2.waitForTimeout(300); await p2.locator('div.tab\\:hidden button').first().click(); return await p2.locator('[role=dialog]').isVisible(); });
    }
    await p2.close();
  }

  // ---- Contrast of key colour pairs
  const lum = (hex) => { const c = hex.match(/\w\w/g).map(x => parseInt(x, 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const cr = (a, b2) => { const [x, y] = [lum(a), lum(b2)].sort((m, n) => n - m); return ((x + 0.05) / (y + 0.05)).toFixed(2); };
  for (const [n, a, c] of [['white on coral button', 'ffffff', 'e00b41'], ['white on coral hover', 'ffffff', 'c4093a'], ['muted on disabled', '6b645c', 'efe8de'], ['muted text on canvas', '6b645c', 'fdf9f4'], ['accent-ink on canvas', 'c4093a', 'fdf9f4'], ['accent-ink on primary-soft', 'c4093a', 'fff0f3'], ['error on canvas', 'c13515', 'fdf9f4']]) log(+cr(a, c) >= 4.5, `contrast: ${n}`, cr(a, c) + ':1');

  console.log(R.map(([ok, n, i]) => `${ok ? 'PASS' : 'FAIL'}  ${n}${i ? '  — ' + i : ''}`).join('\n'));
  console.log('\nERRORS:\n' + [...new Set(errs)].join('\n'));
  await b.close();
})();
