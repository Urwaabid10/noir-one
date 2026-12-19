export type MetalKey = 'gold' | 'silver' | 'antique';
export type StoneKey = 'crystal' | 'pearl' | 'sapphire' | 'pink' | 'kundan' | 'emerald' | 'ruby' | 'lilac';
export type CategoryKey = 'necklaces' | 'chokers' | 'sets' | 'earrings' | 'bracelets' | 'hair';

export interface Product {
  id: string;
  name: string;
  /** Product photo, served from public/products/. */
  image: string;
  /** What the photo shows, for screen readers. */
  alt: string;
  category: CategoryKey;
  price: number;
  rating: number;
  reviews: number;
  badge: '' | 'Bestseller' | 'New';
  metals: MetalKey[];
  hero: MetalKey;
  stone: StoneKey;
  includes: string;
  sizes: string[];
  stock: number;
  description: string;
}

export const METALS: Record<MetalKey, { name: string; base: string }> = {
  gold: { name: '18k gold vermeil', base: '#d4ae66' },
  silver: { name: 'Sterling silver', base: '#c4c7cb' },
  antique: { name: 'Antique gold', base: '#a8864e' },
};

export const STONES: Record<StoneKey, { name: string }> = {
  crystal: { name: 'Clear crystal' },
  pearl: { name: 'Pearl' },
  sapphire: { name: 'Sapphire-blue crystal' },
  pink: { name: 'Pink crystal' },
  kundan: { name: 'Kundan' },
  emerald: { name: 'Emerald-green crystal' },
  ruby: { name: 'Ruby-red crystal' },
  lilac: { name: 'Lilac crystal' },
};

export const CATEGORIES: Record<CategoryKey, string> = {
  necklaces: 'Necklaces',
  chokers: 'Chokers',
  sets: 'Jewelry sets',
  earrings: 'Earrings',
  bracelets: 'Bangles and bracelets',
  hair: 'Hair accessories',
};

const LENGTH = ['40 cm', '45 cm', '50 cm'];
const CHOKER = ['Adjustable 32 to 38 cm'];
const WRIST = ['16 cm', '17.5 cm', '19 cm'];
const BANGLE = ['Bangle 2.4', 'Bangle 2.6', 'Bangle 2.8'];
const ONE = ['One size'];
const img = (id: string) => `./products/${id}.jpg`;

export const PRODUCTS: Product[] = [
  { id: 'heritage-kundan-set', name: 'Heritage kundan set', image: img('heritage-kundan-set'), alt: 'Antique gold kundan choker with jade-blue bead drops, a matching maang tikka and two earrings, on white fur', category: 'chokers', price: 280, rating: 4.95, reviews: 186, badge: 'Bestseller', metals: ['antique'], hero: 'antique', stone: 'kundan', includes: 'Choker, maang tikka and earrings', sizes: CHOKER, stock: 7, description: 'A hand-set kundan choker fringed with jade-blue beads, with a matching maang tikka and chained earrings. Made for weddings and festive evenings.' },
  { id: 'laurel-vine-set', name: 'Laurel vine set', image: img('laurel-vine-set'), alt: 'Gold necklace of crystal flowers and leaves ending in a pearl drop, with matching earrings, on an ivory bust', category: 'sets', price: 220, rating: 4.92, reviews: 212, badge: 'Bestseller', metals: ['gold'], hero: 'gold', stone: 'pearl', includes: 'Necklace and earrings', sizes: LENGTH, stock: 12, description: 'Crystal blossoms run into a sweep of polished gold leaves, finished with a single pearl drop. The earrings echo the vine.' },
  { id: 'ribbon-bow-suite', name: 'Ribbon bow suite', image: img('ribbon-bow-suite'), alt: 'Gold bow necklace with a crystal teardrop, bow earrings, a bow bangle and a bow ring displayed on blush velvet', category: 'sets', price: 395, rating: 4.96, reviews: 54, badge: 'New', metals: ['gold'], hero: 'gold', stone: 'crystal', includes: 'Necklace, earrings, bangle and ring', sizes: ['Ring 6', 'Ring 7', 'Ring 8'], stock: 5, description: 'Four pieces tied with the same crystal bow: a leaf-link necklace with a teardrop, drop earrings, a bangle and a ring. Boxed as a gift.' },
  { id: 'frost-vine-set', name: 'Frost vine set', image: img('frost-vine-set'), alt: 'Silver necklace of crystal leaves and flowers with a teardrop pendant, and matching earrings, on brown leather', category: 'sets', price: 240, rating: 4.89, reviews: 91, badge: '', metals: ['silver'], hero: 'silver', stone: 'crystal', includes: 'Necklace and earrings', sizes: LENGTH, stock: 3, description: 'A cool silver vine of crystal leaves gathered into a teardrop. Bright enough for evening, fine enough for every day.' },
  { id: 'blossom-drape-choker', name: 'Blossom drape choker', image: img('blossom-drape-choker'), alt: 'Gold choker of pink crystal flowers linked by draped chains with pink teardrop drops, worn at the collarbone', category: 'chokers', price: 190, rating: 4.9, reviews: 130, badge: 'New', metals: ['gold'], hero: 'gold', stone: 'pink', includes: 'Choker', sizes: CHOKER, stock: 9, description: 'Pink crystal blossoms joined by soft draped chains, each swag finished with a small teardrop. Sits just at the collarbone.' },
  { id: 'midnight-drop-set', name: 'Midnight drop set', image: img('midnight-drop-set'), alt: 'Silver crystal chain with a sapphire-blue teardrop pendant, and matching teardrop earrings held in a hand', category: 'necklaces', price: 210, rating: 4.91, reviews: 188, badge: 'Bestseller', metals: ['silver'], hero: 'silver', stone: 'sapphire', includes: 'Pendant necklace and earrings', sizes: LENGTH, stock: 14, description: 'A deep blue teardrop ringed in clear crystal on a fine tennis-style chain, with earrings to match.' },
  { id: 'fleur-chain', name: 'Fleur chain', image: img('fleur-chain'), alt: 'Gold necklace of crystal flowers with a small teardrop at the centre, worn at the collarbone', category: 'necklaces', price: 165, rating: 4.88, reviews: 164, badge: '', metals: ['gold'], hero: 'gold', stone: 'crystal', includes: 'Necklace', sizes: LENGTH, stock: 20, description: 'A ring of crystal flowers linked in gold, meeting at a small teardrop. Lies flat and layers well.' },
  { id: 'petite-bow-necklace', name: 'Petite bow necklace', image: img('petite-bow-necklace'), alt: 'Fine gold wave chain set with crystal flowers and a small crystal bow at the centre, worn at the neck', category: 'necklaces', price: 140, rating: 4.86, reviews: 66, badge: 'New', metals: ['gold'], hero: 'gold', stone: 'crystal', includes: 'Necklace', sizes: LENGTH, stock: 2, description: 'A fine wave chain dotted with crystal flowers and a tiny bow at the centre. Light enough to forget you are wearing it.' },
  { id: 'emerald-pearl-choker', name: 'Emerald pearl choker', image: img('emerald-pearl-choker'), alt: 'Five strands of small pearls joined by an emerald-green crystal framed in clear crystal petals, with a matching earring, held in a hand', category: 'chokers', price: 260, rating: 4.94, reviews: 47, badge: 'New', metals: ['silver'], hero: 'silver', stone: 'emerald', includes: 'Choker and earrings', sizes: CHOKER, stock: 6, description: 'Five rows of seed pearls meet at a deep green stone set in a burst of clear crystal petals. The earrings carry the same stone.' },
  { id: 'rani-pearl-bridal-set', name: 'Rani pearl bridal set', image: img('rani-pearl-bridal-set'), alt: 'Gold bridal set of a pearl-fringed choker, earrings, a maang tikka and a jhoomar, each set with square crystals, on ivory satin beside pink flowers', category: 'sets', price: 340, rating: 4.97, reviews: 103, badge: 'Bestseller', metals: ['gold'], hero: 'gold', stone: 'pearl', includes: 'Choker, earrings, maang tikka and jhoomar', sizes: CHOKER, stock: 4, description: 'A full bridal suite in pale gold, every piece fringed with pearls and centred on a square crystal. Made to be worn together on the day.' },
  { id: 'velvet-jhumka-bangles', name: 'Velvet jhumka bangles', image: img('velvet-jhumka-bangles'), alt: 'Stacks of maroon velvet bangles between antique gold kundan bangles with pearl clusters and hanging jhumka drops', category: 'bracelets', price: 150, rating: 4.93, reviews: 121, badge: 'Bestseller', metals: ['antique'], hero: 'antique', stone: 'kundan', includes: 'Two bangle stacks with jhumka drops', sizes: BANGLE, stock: 10, description: 'Deep maroon velvet bangles held between kundan and pearl kadas, with little jhumkas that swing as you move. Sold as a pair of stacks.' },
  { id: 'ruby-vine-bracelet', name: 'Ruby vine bracelet', image: img('ruby-vine-bracelet'), alt: 'Thin gold vine bracelet set with oval ruby-red crystals and small green crystal leaves, lying in a white dish', category: 'bracelets', price: 120, rating: 4.9, reviews: 76, badge: 'New', metals: ['gold'], hero: 'gold', stone: 'ruby', includes: 'Bracelet', sizes: WRIST, stock: 11, description: 'A slim gold vine of ruby-red ovals and tiny green leaves. Fastens with a fold-over clasp that stays put.' },
  { id: 'bow-tassel-earrings', name: 'Bow tassel earrings', image: img('bow-tassel-earrings'), alt: 'Gold crystal bow earrings with two fine chains, one ending in a pearl and one in a crystal teardrop, on a cream jewelry box', category: 'earrings', price: 95, rating: 4.95, reviews: 158, badge: 'Bestseller', metals: ['gold'], hero: 'gold', stone: 'crystal', includes: 'Pair of earrings', sizes: ONE, stock: 18, description: 'A pavé bow at the lobe with two fine chains below: one ends in a pearl, the other in a crystal teardrop.' },
  { id: 'pearl-wreath-earrings', name: 'Pearl wreath earrings', image: img('pearl-wreath-earrings'), alt: 'Gold earrings of a small wreath of pearls and crystals topped with a gold bow, on cream satin', category: 'earrings', price: 85, rating: 4.89, reviews: 92, badge: '', metals: ['gold'], hero: 'gold', stone: 'pearl', includes: 'Pair of earrings', sizes: ONE, stock: 15, description: 'A little wreath of alternating pearls and crystals, tied at the top with a polished gold bow.' },
  { id: 'bow-solitaire-drops', name: 'Bow solitaire drops', image: img('bow-solitaire-drops'), alt: 'Small gold bow earrings with crystal loops and a round crystal hanging below, in a cream box', category: 'earrings', price: 90, rating: 4.91, reviews: 64, badge: 'New', metals: ['gold'], hero: 'gold', stone: 'crystal', includes: 'Pair of earrings', sizes: ONE, stock: 13, description: 'A tiny gold bow with crystal loops, and a single round crystal that drops just below it.' },
  { id: 'cherry-pearl-studs', name: 'Cherry pearl studs', image: img('cherry-pearl-studs'), alt: 'Gold stud earrings shaped like cherries, with a pearl, a round crystal and pavé leaves, on grey satin', category: 'earrings', price: 70, rating: 4.87, reviews: 83, badge: 'New', metals: ['gold'], hero: 'gold', stone: 'pearl', includes: 'Pair of earrings', sizes: ONE, stock: 2, description: 'A pearl and a crystal hang together like cherries from a gold stem with pavé leaves. Small, light and made for every day.' },
  { id: 'lilac-hair-vine', name: 'Lilac hair vine', image: img('lilac-hair-vine'), alt: 'Bendable gold hair vine of lilac and pink crystal flowers with draped chains and lilac teardrops, held in a hand', category: 'hair', price: 110, rating: 4.92, reviews: 39, badge: 'New', metals: ['gold'], hero: 'gold', stone: 'lilac', includes: 'Hair vine', sizes: ['One size, bendable'], stock: 7, description: 'Lilac and pink crystal flowers on a bendable wire, with draped chains and small teardrops. Shape it into a crown or weave it through a braid.' },
];

export interface Review { id: string; name: string; date: string; rating: number; text: string }

/** Written reviews, one or more per piece. `id` is the product id. */
export const REVIEWS: Review[] = [
  { id: 'laurel-vine-set', name: 'Sam R.', date: 'November 2026', rating: 5, text: 'The leaves catch the light every time I turn my head. The pearl drop sits exactly where it should.' },
  { id: 'heritage-kundan-set', name: 'Jordan K.', date: 'October 2026', rating: 5, text: 'Wore it for a wedding and was asked about it all night. The beads are heavier and richer than the photos show.' },
  { id: 'midnight-drop-set', name: 'Rin M.', date: 'October 2026', rating: 5, text: 'The blue is deep without being dark. The earrings are comfortable enough to keep on until the end of the evening.' },
  { id: 'rani-pearl-bridal-set', name: 'Noor A.', date: 'December 2026', rating: 5, text: 'Wore every piece on my wedding day. The pearls moved beautifully and nothing pulled or pinched.' },
  { id: 'bow-tassel-earrings', name: 'Casey L.', date: 'November 2026', rating: 5, text: 'Light enough to wear all day, and the little pearl and teardrop catch the light when I talk.' },
  { id: 'ribbon-bow-suite', name: 'Alex T.', date: 'September 2026', rating: 5, text: 'Bought it as a gift and the box alone got a reaction. Every piece matches perfectly.' },
  { id: 'frost-vine-set', name: 'Morgan P.', date: 'November 2026', rating: 5, text: 'Bright without looking costume. The teardrop hangs straight and the clasp is easy on my own.' },
  { id: 'blossom-drape-choker', name: 'Ellis W.', date: 'December 2026', rating: 5, text: 'The pink is soft rather than sugary, and the drape sits right on the collarbone.' },
  { id: 'fleur-chain', name: 'Priya S.', date: 'October 2026', rating: 5, text: 'My everyday piece now. It lies flat under a shirt collar and layers well with a longer chain.' },
  { id: 'petite-bow-necklace', name: 'Jamie O.', date: 'December 2026', rating: 4, text: 'Very delicate and pretty. I went up to the 50 cm length so the bow sits a little lower.' },
  { id: 'emerald-pearl-choker', name: 'Hana Y.', date: 'December 2026', rating: 5, text: 'The green stone is the star. Five rows of pearls make it feel far more expensive than it is.' },
  { id: 'velvet-jhumka-bangles', name: 'Sana M.', date: 'November 2026', rating: 5, text: 'The maroon velvet looks rich in person and the jhumkas make a lovely sound. Size 2.6 fits me perfectly.' },
  { id: 'ruby-vine-bracelet', name: 'Taylor B.', date: 'December 2026', rating: 5, text: 'Dainty and festive at once. The clasp folds over and has not come undone once.' },
  { id: 'pearl-wreath-earrings', name: 'Robin C.', date: 'November 2026', rating: 5, text: 'Small enough for work, special enough for dinner. The bow is very neatly finished.' },
  { id: 'bow-solitaire-drops', name: 'Avery N.', date: 'December 2026', rating: 5, text: 'The little drop moves when I do. Comfortable to sleep in, which I did not expect.' },
  { id: 'cherry-pearl-studs', name: 'Mei L.', date: 'December 2026', rating: 4, text: 'So sweet. The pearl is a touch larger than I imagined, which I ended up liking.' },
  { id: 'lilac-hair-vine', name: 'Quinn D.', date: 'December 2026', rating: 5, text: 'Bent it into a crown for a garden party and wove it into a braid the next week. Held its shape both times.' },
];

/** Reviews shown on the home page. */
export const FEATURED_REVIEWS = ['laurel-vine-set', 'rani-pearl-bridal-set', 'midnight-drop-set', 'bow-tassel-earrings', 'heritage-kundan-set', 'velvet-jhumka-bangles']
  .map((id) => REVIEWS.find((r) => r.id === id)!);

/** Curated lists that are not categories: shown at #/shop?list=<key>. */
export const LISTS: Record<string, { title: string; match: (p: Product) => boolean }> = {
  new: { title: 'New in', match: (p) => p.badge === 'New' },
  best: { title: 'Bestsellers', match: (p) => p.badge === 'Bestseller' },
  bow: { title: 'The bow edit', match: (p) => ['ribbon-bow-suite', 'petite-bow-necklace', 'bow-tassel-earrings', 'bow-solitaire-drops', 'pearl-wreath-earrings'].includes(p.id) },
  gifts: { title: 'Gifts under $150', match: (p) => p.price <= 150 },
};

/** Store contact details. Replace these before going live. */
export const STORE = {
  email: 'hello@example.com',
  social: [
    { name: 'Instagram', url: 'https://www.instagram.com/' },
    { name: 'Pinterest', url: 'https://www.pinterest.com/' },
    { name: 'TikTok', url: 'https://www.tiktok.com/' },
  ],
};

export const DELIVERY = [
  { id: 'standard', name: 'Standard', meta: '5 to 7 business days, insured', cost: 0 },
  { id: 'express', name: 'Express', meta: '2 business days, insured', cost: 25 },
  { id: 'insured', name: 'Insured priority', meta: 'Next business day, signature on delivery', cost: 45 },
] as const;
export type DeliveryId = (typeof DELIVERY)[number]['id'];

export const byId = (id: string) => PRODUCTS.find((p) => p.id === id);
export const reviewsFor = (id: string) => REVIEWS.filter((r) => r.id === id);
export const money = (n: number) => '$' + n.toLocaleString('en-US');
export const defaultSize = (p: Product) => p.sizes[Math.min(1, p.sizes.length - 1)];
export const sizeTitle = (p: Product) =>
  p.sizes[0].startsWith('Ring') ? 'Ring size (US)' : p.sizes[0].startsWith('Bangle') ? 'Bangle size' : p.sizes[0].startsWith('Adjustable') || p.sizes[0].startsWith('One size') ? 'Fit' : 'Length';
export const metaLine = (p: Product, metal: MetalKey = p.hero) => `${METALS[metal].name} · ${STONES[p.stone].name}`;
