import React from 'react'

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
const I = (d, extra) => ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} aria-hidden="true">{d}{extra}</svg>
)

export const Drop = I(<path d="M12 3c3.5 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 2.5-6.5 6-11z" />)
export const Sun = I(<><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" /></>)
export const Ruler = I(<><rect x="3" y="9" width="18" height="6" rx="1" /><path d="M7 9v3M11 9v3M15 9v3M19 9v3" /></>)
export const Calendar = I(<><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></>)
export const Leaf = I(<><path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15" /><path d="M5 19c3-5 6-8 10-10" /></>)
export const Check = I(<path d="M5 12.5l4.5 4.5L19 7.5" />)
export const Home = I(<><path d="M4 11l8-7 8 7" /><path d="M6 10v10h12V10" /></>)
export const Tag = I(<><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.4" /></>)
export const Qr = I(<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20h1" /></>)
