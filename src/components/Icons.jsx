export const Arrow = ({ color = 'currentColor', size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
    <path d="M3 15 L15 3 M6 3 H15 V12" stroke={color} strokeWidth="2.5" fill="none" />
  </svg>
);

export const LinkedIn = () => (
  <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
    <circle cx="17" cy="17" r="17" fill="#000" />
    <path d="M11 14h3v10h-3zM12.5 9.5a1.7 1.7 0 110 3.4 1.7 1.7 0 010-3.4zM16 14h3v1.4c.5-.9 1.6-1.6 3.2-1.6 3 0 3.6 2 3.6 4.5V24h-3v-5c0-1.2 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5V24h-3z" fill="#B9FF66" />
  </svg>
);

export const Star = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 0 9 5 14 7 9 9 7 14 5 9 0 7 5 5Z" /></svg>
);

export const LongArrow = ({ dir }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    {dir === 'left' ? <path d="M22 12H3M10 5l-7 7 7 7" /> : <path d="M2 12h19M14 5l7 7-7 7" />}
  </svg>
);


export const SocialIcon = ({ d }) => (
  <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
    <circle cx="15" cy="15" r="15" fill="#fff" />
    <path d={d} fill="#191A23" />
  </svg>
);
