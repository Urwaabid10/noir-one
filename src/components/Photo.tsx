import type { Product } from '../data';

/** A product photo that fills its box. `view` picks one of the detail crops below. */
export function ProductPhoto({ product, view = 0, className = '', eager = false }: { product: Product; view?: number; className?: string; eager?: boolean }) {
  const v = VIEWS[view] ?? VIEWS[0];
  return (
    <img
      src={product.image}
      alt={product.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      className={`block size-full object-cover transition-transform duration-500 ease-out ${className}`}
      style={{ transform: v.tf, transformOrigin: v.origin }}
    />
  );
}

/** Full shot plus detail crops, used for card photo dots and the product gallery thumbnails. */
export const VIEWS = [
  { tf: 'none', origin: '50% 50%' },
  { tf: 'scale(1.45)', origin: '50% 35%' },
  { tf: 'scale(1.6)', origin: '50% 72%' },
  { tf: 'scale(1.35)', origin: '28% 50%' },
];
