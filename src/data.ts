export type MetalKey = 'gold' | 'silver' | 'antique';
export type StoneKey = 'crystal' | 'pearl' | 'sapphire' | 'pink' | 'kundan';
export type CategoryKey = 'necklaces' | 'chokers' | 'sets';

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
  kundan: { name: 'Kundan and jade beads' },
};

export const CATEGORIES: Record<CategoryKey, string> = {
  necklaces: 'Necklaces',
  chokers: 'Chokers',
  sets: 'Jewelry sets',
};

const LENGTH = ['40 cm', '45 cm', '50 cm'];
const CHOKER = ['Adjustable 32 to 38 cm'];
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
];

export const REVIEWS = [
  { name: 'Sam R.', piece: 'Laurel vine set', date: 'November 2026', text: 'The leaves catch the light every time I turn my head. The pearl drop sits exactly where it should.' },
  { name: 'Jordan K.', piece: 'Heritage kundan set', date: 'October 2026', text: 'Wore it for a wedding and was asked about it all night. The beads are heavier and richer than the photos show.' },
  { name: 'Rin M.', piece: 'Midnight drop set', date: 'October 2026', text: 'The blue is deep without being dark. The earrings are comfortable enough to keep on until the end of the evening.' },
  { name: 'Alex T.', piece: 'Ribbon bow suite', date: 'September 2026', text: 'Bought it as a gift and the box alone got a reaction. Every piece matches perfectly.' },
];

export const DELIVERY = [
  { id: 'standard', name: 'Standard', meta: '5 to 7 business days, insured', cost: 0 },
  { id: 'express', name: 'Express', meta: '2 business days, insured', cost: 25 },
  { id: 'insured', name: 'Insured priority', meta: 'Next business day, signature on delivery', cost: 45 },
] as const;
export type DeliveryId = (typeof DELIVERY)[number]['id'];

export const byId = (id: string) => PRODUCTS.find((p) => p.id === id);
export const money = (n: number) => '$' + n.toLocaleString('en-US');
export const defaultSize = (p: Product) => p.sizes[Math.min(1, p.sizes.length - 1)];
export const sizeTitle = (p: Product) =>
  p.sizes[0].startsWith('Ring') ? 'Ring size (US)' : p.sizes[0].startsWith('Adjustable') ? 'Fit' : 'Length';
export const metaLine = (p: Product, metal: MetalKey = p.hero) => `${METALS[metal].name} · ${STONES[p.stone].name}`;
