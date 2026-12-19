import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement> & { size?: number };

const line = ({ size = 22, ...rest }: P) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  ...rest,
});

export const SearchIcon = (p: P) => (<svg {...line(p)}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>);
export const UserIcon = (p: P) => (<svg {...line(p)}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>);
export const BagIcon = (p: P) => (<svg {...line(p)}><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>);
export const MenuIcon = (p: P) => (<svg {...line(p)}><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
export const CloseIcon = (p: P) => (<svg {...line({ strokeWidth: 1.8, size: 18, ...p })}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const ChevronDown = (p: P) => (<svg {...line({ strokeWidth: 2, size: 14, ...p })}><path d="M6 9l6 6 6-6" /></svg>);
export const ChevronLeft = (p: P) => (<svg {...line({ strokeWidth: 1.8, size: 18, ...p })}><path d="M15 6l-6 6 6 6" /></svg>);
export const ChevronRight = (p: P) => (<svg {...line({ strokeWidth: 1.8, size: 18, ...p })}><path d="M9 6l6 6-6 6" /></svg>);
export const MinusIcon = (p: P) => (<svg {...line({ strokeWidth: 2, size: 14, ...p })}><path d="M5 12h14" /></svg>);
export const PlusIcon = (p: P) => (<svg {...line({ strokeWidth: 2, size: 14, ...p })}><path d="M12 5v14M5 12h14" /></svg>);

const HEART = 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z';
export const HeartIcon = ({ filled, fill, stroke, ...p }: P & { filled?: boolean }) => (
  <svg {...line(p)}>
    <path d={HEART} fill={filled ? '#ff385c' : fill ?? 'none'} stroke={filled ? '#ff385c' : stroke ?? 'currentColor'} />
  </svg>
);
/** Heart drawn over photos: translucent noir fill, ivory outline, coral when saved. */
export const PhotoHeart = ({ saved }: { saved: boolean }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
    <path d={HEART} fill={saved ? '#ff385c' : 'rgba(31,29,27,0.5)'} stroke="#fdf9f4" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);

export const StarIcon = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="#1f1d1b" />
  </svg>
);
export const Sparkle = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z" fill="#ff385c" />
  </svg>
);
export const PlayIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg>);
export const PauseIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>);
