// Lightweight SVG icons used throughout the dashboard.
// All use currentColor so they inherit text color from parent.

import type { SVGProps } from 'react';

const base: SVGProps<SVGSVGElement> = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export const I = {
  home: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M3 11l9-8 9 8" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-7h4v7" /></svg>
  ),
  briefcase: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" /><path d="M3 13h18" /></svg>
  ),
  spark: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M3 17l5-5 4 4 7-9" /><path d="M14 7h5v5" /></svg>
  ),
  coins: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><ellipse cx="9" cy="7" rx="6" ry="2.5" /><path d="M3 7v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V7" /><path d="M3 12v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5" /><ellipse cx="17" cy="11" rx="4" ry="1.8" /><path d="M13 11v6c0 1 1.8 1.8 4 1.8s4-.8 4-1.8v-6" /></svg>
  ),
  arrows: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M7 7h10M14 4l3 3-3 3" /><path d="M17 17H7M10 14l-3 3 3 3" /></svg>
  ),
  list: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M8 6h13M8 12h13M8 18h13" /><circle cx="4" cy="6" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="18" r="1" /></svg>
  ),
  doc: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h4" /></svg>
  ),
  gauge: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M12 14l4-4" /><circle cx="12" cy="14" r="9" /><path d="M3 14a9 9 0 0 1 18 0" /></svg>
  ),
  cog: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1A2 2 0 1 1 4.3 17l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1A2 2 0 1 1 7 4.3l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9c.3.7.9 1.1 1.5 1.1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></svg>
  ),
  wallet: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3" /><path d="M16 12h5v4h-5a2 2 0 0 1 0-4z" /></svg>
  ),
  bell: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a2 2 0 0 0 3.4 0" /></svg>
  ),
  search: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
  ),
  chev: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M9 18l6-6-6-6" /></svg>
  ),
  arrowUpRight: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M7 17L17 7M9 7h8v8" /></svg>
  ),
  arrowDownRight: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M7 7l10 10M17 9v8h-8" /></svg>
  ),
  arrowLeft: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
  ),
  trendUp: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M3 17l6-6 4 4 8-8" /><path d="M14 7h7v7" /></svg>
  ),
  trendDown: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M3 7l6 6 4-4 8 8" /><path d="M14 17h7v-7" /></svg>
  ),
  pin: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M12 22s7-7.5 7-13a7 7 0 0 0-14 0c0 5.5 7 13 7 13z" /><circle cx="12" cy="9" r="2.5" /></svg>
  ),
  shield: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></svg>
  ),
  scale: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M12 3v18" /><path d="M5 7h14" /><path d="M5 7l-3 8a4 4 0 0 0 6 0L5 7z" /><path d="M19 7l-3 8a4 4 0 0 0 6 0L19 7z" /></svg>
  ),
  badge: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><circle cx="12" cy="9" r="6" /><path d="M9 14l-2 7 5-3 5 3-2-7" /><path d="M9 9l2 2 4-4" /></svg>
  ),
  calendar: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
  ),
  link: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></svg>
  ),
  copy: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
  ),
  info: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 8v.01M11 12h1v4h1" /></svg>
  ),
  building: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><rect x="4" y="3" width="16" height="18" rx="1.5" /><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3" /></svg>
  ),
  bond: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="3" /><path d="M6 9v.01M18 9v.01M6 15v.01M18 15v.01" /></svg>
  ),
  download: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M12 3v13M6 12l6 6 6-6" /><path d="M4 21h16" /></svg>
  ),
  menu: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M4 6h16M4 12h16M4 18h16" /></svg>
  ),
  close: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
  ),
  user: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
  ),
  check: (p: SVGProps<SVGSVGElement> = {}) => (
    <svg {...base} {...p}><path d="M5 13l4 4L19 7" /></svg>
  ),
};
