import { METALS, STONES, type MetalKey, type Product } from '../data';

/**
 * Studio-style line illustration of a piece, tinted by metal and stone.
 * Placeholder for product photography: swap for <img> once photos exist.
 */
export function Piece({ product, metal, className }: { product: Product; metal?: MetalKey; className?: string }) {
  const m = METALS[metal ?? product.hero];
  const stone = STONES[product.stone].color || m.base;
  const hasStone = product.stone !== 'none';
  const { base, light, dark } = m;
  const ring = (cx: number, cy: number, r: number, w: number) => (
    <>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={dark} strokeWidth={w + 5} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={base} strokeWidth={w} />
    </>
  );

  let shape: JSX.Element;
  switch (product.shape) {
    case 'signet':
      shape = (<g>{ring(100, 114, 46, 9)}<path d="M60 100 A44 44 0 0 1 90 71" fill="none" stroke={light} strokeWidth="3" strokeLinecap="round" /><rect x="70" y="48" width="60" height="36" rx="11" fill={base} stroke={dark} strokeWidth="2.5" /><rect x="80" y="55" width="40" height="7" rx="3.5" fill={light} opacity="0.8" /></g>);
      break;
    case 'band':
      shape = (<g><ellipse cx="100" cy="108" rx="54" ry="56" fill="none" stroke={dark} strokeWidth="20" /><ellipse cx="100" cy="108" rx="54" ry="56" fill="none" stroke={base} strokeWidth="15" /><path d="M54 92 A52 54 0 0 1 92 54" fill="none" stroke={light} strokeWidth="4" strokeLinecap="round" /></g>);
      break;
    case 'dome':
      shape = (<g>{ring(100, 118, 44, 8)}<circle cx="100" cy="68" r="25" fill={base} stroke={dark} strokeWidth="2.5" /><circle cx="100" cy="68" r="17" fill={stone} /><circle cx="94" cy="62" r="4" fill="#fff" opacity="0.55" /></g>);
      break;
    case 'chain':
      shape = (<g><path d="M36 34 C 36 138, 164 138, 164 34" fill="none" stroke={dark} strokeWidth="7" strokeDasharray="9 4" strokeLinecap="round" /><path d="M36 34 C 36 138, 164 138, 164 34" fill="none" stroke={base} strokeWidth="4.5" strokeDasharray="9 4" strokeLinecap="round" /><rect x="92" y="114" width="16" height="40" rx="3" fill={base} stroke={dark} strokeWidth="2" /><rect x="96" y="119" width="3" height="30" rx="1.5" fill={light} /></g>);
      break;
    case 'drop':
      shape = (<g><path d="M40 30 C 40 122, 160 122, 160 30" fill="none" stroke={base} strokeWidth="2.5" strokeLinecap="round" /><path d="M100 98 C 112 116, 124 130, 124 144 A24 24 0 0 1 76 144 C 76 130, 88 116, 100 98 Z" fill={base} stroke={dark} strokeWidth="2.5" /><path d="M100 120 C 106 130, 112 137, 112 145 A12 12 0 0 1 88 145 C 88 137, 94 130, 100 120 Z" fill={stone} stroke={dark} strokeWidth="1" /><path d="M84 132 C 86 124, 90 118, 95 111" fill="none" stroke={light} strokeWidth="3" strokeLinecap="round" /></g>);
      break;
    case 'hoop':
      shape = (<g>{ring(66, 110, 30, 6.5)}{ring(134, 110, 30, 6.5)}<path d="M40 100 A28 28 0 0 1 58 82" fill="none" stroke={light} strokeWidth="2.5" strokeLinecap="round" /><path d="M108 100 A28 28 0 0 1 126 82" fill="none" stroke={light} strokeWidth="2.5" strokeLinecap="round" /></g>);
      break;
    case 'stud':
      shape = (<g>{[72, 128].map((cx) => (<g key={cx}><circle cx={cx} cy="108" r="22" fill={base} stroke={dark} strokeWidth="2.5" /><circle cx={cx} cy="108" r="17" fill={stone} /><circle cx={cx - 6} cy="101" r="5" fill="#fff" opacity="0.7" /></g>))}</g>);
      break;
    case 'earcuff':
      shape = (<g><path d="M116 52 A44 54 0 1 0 116 156" fill="none" stroke={dark} strokeWidth="16" strokeLinecap="round" /><path d="M116 52 A44 54 0 1 0 116 156" fill="none" stroke={base} strokeWidth="11" strokeLinecap="round" /><path d="M70 86 A44 54 0 0 1 98 56" fill="none" stroke={light} strokeWidth="3" strokeLinecap="round" /></g>);
      break;
    case 'bangle':
      shape = (<g><path d="M58 84 A70 36 0 1 0 142 84" fill="none" stroke={dark} strokeWidth="20" strokeLinecap="round" /><path d="M58 84 A70 36 0 1 0 142 84" fill="none" stroke={base} strokeWidth="15" strokeLinecap="round" /><path d="M40 114 A68 34 0 0 0 100 142" fill="none" stroke={light} strokeWidth="3" strokeLinecap="round" /></g>);
      break;
    case 'link':
      shape = (<g><ellipse cx="100" cy="110" rx="68" ry="36" fill="none" stroke={dark} strokeWidth="12" strokeDasharray="16 5" /><ellipse cx="100" cy="110" rx="68" ry="36" fill="none" stroke={base} strokeWidth="8" strokeDasharray="16 5" /><rect x="88" y="138" width="24" height="14" rx="3" fill={base} stroke={dark} strokeWidth="2" /></g>);
      break;
    default:
      shape = (<g><path d="M92 28 C 92 108, 176 108, 176 28" fill="none" stroke={dark} strokeWidth="5" strokeDasharray="7 3" strokeLinecap="round" /><path d="M92 28 C 92 108, 176 108, 176 28" fill="none" stroke={base} strokeWidth="3" strokeDasharray="7 3" strokeLinecap="round" /><rect x="127" y="88" width="14" height="30" rx="3" fill={base} stroke={dark} strokeWidth="2" />{ring(68, 128, 32, 8)}<rect x="50" y="82" width="36" height="22" rx="7" fill={base} stroke={dark} strokeWidth="2" />{hasStone && <rect x="57" y="87" width="22" height="12" rx="4" fill={stone} />}</g>);
  }

  return (
    <svg viewBox="0 0 200 200" className={className ?? 'block size-full'} aria-hidden="true" style={{ overflow: 'visible' }}>
      <ellipse cx="100" cy="172" rx="62" ry="7" fill="#1f1d1b" opacity="0.08" />
      {shape}
    </svg>
  );
}

/** The four "photo" angles used by cards and the product gallery. */
export const VIEWS = [
  { bg: '#efe8de', tf: 'none' },
  { bg: '#f6f1ea', tf: 'rotate(-14deg) scale(1.1)' },
  { bg: '#e9e1d5', tf: 'scale(0.78)' },
  { bg: '#efe8de', tf: 'rotate(18deg) scale(1.3) translate(6%, 4%)' },
];
