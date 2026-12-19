export type MetalKey = 'silver' | 'gold' | 'black' | 'steel';
export type StoneKey = 'none' | 'onyx' | 'diamond' | 'pearl';
export type CategoryKey = 'rings' | 'necklaces' | 'earrings' | 'bracelets' | 'sets';
export type Shape =
  | 'signet' | 'band' | 'dome' | 'chain' | 'drop' | 'hoop' | 'stud' | 'earcuff' | 'bangle' | 'link' | 'set';

export interface Product {
  id: string;
  name: string;
  shape: Shape;
  category: CategoryKey;
  price: number;
  rating: number;
  reviews: number;
  badge: '' | 'Bestseller' | 'New';
  metals: MetalKey[];
  hero: MetalKey;
  stone: StoneKey;
  sizes: string[];
  stock: number;
  description: string;
}

export const METALS: Record<MetalKey, { name: string; base: string; light: string; dark: string }> = {
  silver: { name: 'Sterling silver', base: '#c4c7cb', light: '#f1f2f4', dark: '#8a8e93' },
  gold: { name: '18k gold vermeil', base: '#d4ae66', light: '#f3dfae', dark: '#9c7a3c' },
  black: { name: 'Matte black titanium', base: '#3a3836', light: '#77736e', dark: '#1a1918' },
  steel: { name: 'Brushed steel', base: '#a3a6a8', light: '#d6d8d9', dark: '#6b6e70' },
};

export const STONES: Record<StoneKey, { name: string; color: string }> = {
  none: { name: 'No stone', color: '' },
  onyx: { name: 'Onyx', color: '#151413' },
  diamond: { name: 'Lab diamond', color: '#eef3f6' },
  pearl: { name: 'Pearl', color: '#f4ede1' },
};

export const CATEGORIES: Record<CategoryKey, string> = {
  rings: 'Rings',
  necklaces: 'Necklaces',
  earrings: 'Earrings',
  bracelets: 'Bracelets',
  sets: 'Jewelry sets',
};

const RING = ['5', '6', '7', '8', '9', '10', '11', '12'];
const NECK = ['45 cm', '50 cm', '55 cm'];
const WRIST = ['S 16 cm', 'M 18 cm', 'L 20 cm'];
const ONE = ['One size'];
const SET = ['Ring 6 · 50 cm', 'Ring 8 · 50 cm', 'Ring 10 · 55 cm'];
const ALL: MetalKey[] = ['silver', 'gold', 'black', 'steel'];

export const PRODUCTS: Product[] = [
  { id: 'monolith-signet', name: 'Monolith signet', shape: 'signet', category: 'rings', price: 185, rating: 4.92, reviews: 212, badge: 'Bestseller', metals: ALL, hero: 'gold', stone: 'none', sizes: RING, stock: 9, description: 'A flat, architectural signet with softened edges. Heavy enough to feel, quiet enough to wear every day.' },
  { id: 'orbit-band', name: 'Orbit band', shape: 'band', category: 'rings', price: 120, rating: 4.88, reviews: 164, badge: 'New', metals: ALL, hero: 'black', stone: 'none', sizes: RING, stock: 14, description: 'A 4 mm comfort-fit band with a brushed outer face and a polished inner wall.' },
  { id: 'onyx-dome', name: 'Onyx dome ring', shape: 'dome', category: 'rings', price: 210, rating: 4.95, reviews: 98, badge: '', metals: ['silver', 'black', 'gold'], hero: 'silver', stone: 'onyx', sizes: RING, stock: 2, description: 'A low dome set with a cabochon of black onyx, flush to the finger so nothing catches.' },
  { id: 'axis-chain', name: 'Axis chain', shape: 'chain', category: 'necklaces', price: 160, rating: 4.9, reviews: 240, badge: 'Bestseller', metals: ALL, hero: 'gold', stone: 'none', sizes: NECK, stock: 20, description: 'A flat curb chain with a short bar charm. Lies flat on the collarbone and layers without tangling.' },
  { id: 'drop-pendant', name: 'Drop pendant', shape: 'drop', category: 'necklaces', price: 340, rating: 4.97, reviews: 77, badge: 'New', metals: ['silver', 'gold'], hero: 'gold', stone: 'diamond', sizes: NECK, stock: 6, description: 'Our droplet mark in solid metal, with a single lab-grown diamond set at its heart.' },
  { id: 'facet-hoops', name: 'Facet hoops', shape: 'hoop', category: 'earrings', price: 140, rating: 4.86, reviews: 130, badge: '', metals: ALL, hero: 'silver', stone: 'none', sizes: ONE, stock: 12, description: 'Medium hoops with a faceted outer edge that catches light from every angle. Sold as a pair.' },
  { id: 'pearl-studs', name: 'Pearl studs', shape: 'stud', category: 'earrings', price: 95, rating: 4.91, reviews: 188, badge: 'Bestseller', metals: ['silver', 'gold'], hero: 'gold', stone: 'pearl', sizes: ONE, stock: 30, description: 'Freshwater pearls on a minimal post. Small, round and quietly bright. Sold as a pair.' },
  { id: 'edge-cuff', name: 'Edge ear cuff', shape: 'earcuff', category: 'earrings', price: 85, rating: 4.8, reviews: 43, badge: 'New', metals: ALL, hero: 'steel', stone: 'none', sizes: ONE, stock: 3, description: 'A no-piercing cuff with a squared profile. Slides on and stays put. Sold singly.' },
  { id: 'bar-cuff', name: 'Bar cuff', shape: 'bangle', category: 'bracelets', price: 230, rating: 4.89, reviews: 91, badge: '', metals: ALL, hero: 'steel', stone: 'none', sizes: WRIST, stock: 8, description: 'An open cuff with a flat 6 mm profile. Adjust it once to your wrist and it holds its shape.' },
  { id: 'link-bracelet', name: 'Link bracelet', shape: 'link', category: 'bracelets', price: 175, rating: 4.84, reviews: 66, badge: 'New', metals: ['silver', 'gold', 'steel'], hero: 'gold', stone: 'none', sizes: WRIST, stock: 11, description: 'Oval links with a hidden box clasp. Substantial without being loud.' },
  { id: 'meridian-set', name: 'Meridian set', shape: 'set', category: 'sets', price: 395, rating: 4.96, reviews: 54, badge: '', metals: ['silver', 'gold'], hero: 'gold', stone: 'none', sizes: SET, stock: 5, description: 'The Orbit band and Axis chain, matched in one metal and boxed together.' },
  { id: 'monolith-set', name: 'Monolith steel set', shape: 'set', category: 'sets', price: 460, rating: 4.93, reviews: 38, badge: '', metals: ['steel', 'black'], hero: 'steel', stone: 'onyx', sizes: SET, stock: 0, description: 'Signet and chain in brushed steel with an onyx inlay. From the Monolith capsule.' },
];

export const REVIEWS = [
  { name: 'Sam R.', piece: 'Monolith signet', date: 'November 2026', text: 'I have worn it every day for three months. The edges are soft enough that I forget it is there, until someone asks about it.' },
  { name: 'Jordan K.', piece: 'Axis chain, 50 cm', date: 'October 2026', text: 'Flat, heavy and it never twists. My partner and I now share it, which says enough.' },
  { name: 'Rin M.', piece: 'Pearl studs', date: 'October 2026', text: 'Small and clean. The posts are comfortable enough to forget about, even with headphones on.' },
  { name: 'Alex T.', piece: 'Bar cuff', date: 'September 2026', text: 'Bent it once to fit and it has not moved since. Brushed steel goes with everything I own.' },
];

export const DELIVERY = [
  { id: 'standard', name: 'Standard', meta: '5 to 7 business days, insured', cost: 0 },
  { id: 'express', name: 'Express', meta: '2 business days, insured', cost: 25 },
  { id: 'insured', name: 'Insured priority', meta: 'Next business day, signature on delivery', cost: 45 },
] as const;
export type DeliveryId = (typeof DELIVERY)[number]['id'];

export const byId = (id: string) => PRODUCTS.find((p) => p.id === id);
export const money = (n: number) => '$' + n.toLocaleString('en-US');
export const defaultSize = (p: Product) => p.sizes[Math.min(2, p.sizes.length - 1)];
export const sizeTitle = (p: Product) =>
  ({ rings: 'Ring size (US)', necklaces: 'Length', earrings: 'Size', bracelets: 'Wrist size', sets: 'Ring and length' })[p.category];
export const metaLine = (p: Product, metal: MetalKey = p.hero) =>
  [METALS[metal].name, p.stone !== 'none' ? STONES[p.stone].name : '', p.metals.length > 1 ? `${p.metals.length} metals` : '']
    .filter(Boolean)
    .join(' · ');
