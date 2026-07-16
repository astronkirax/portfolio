// Geometric line/fill icons for the card nav, one per tab id.
const svg = {
  width: 26,
  height: 26,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const ICONS = {
  home: (
    <>
      <path d="M3 11 12 3l9 8" />
      <path d="M5 10v10h14V10" />
    </>
  ),
  about: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none" />
    </>
  ),
  experience: (
    <>
      <path d="M12 2.5 21.5 12 12 21.5 2.5 12z" />
      <path d="M12 8.2 15.8 12 12 15.8 8.2 12z" fill="currentColor" stroke="none" />
    </>
  ),
  skills: <path d="M12 2.5 21.5 12 12 21.5 2.5 12z" />,
  projects: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <path d="M10 4.5v15" />
      <rect x="3.5" y="4.5" width="6.5" height="15" rx="2.5" fill="currentColor" stroke="none" opacity="0.85" />
    </>
  ),
  services: (
    <>
      <path d="M12 3 21 19H3z" />
      <path d="M12 9.5 16 17H8z" fill="currentColor" stroke="none" />
    </>
  ),
  education: (
    <>
      <path d="M12 4 2 9l10 5 10-5z" />
      <path d="M6 11.5V17c0 1.2 2.7 2.8 6 2.8s6-1.6 6-2.8v-5.5" />
    </>
  ),
  contact: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
};

export default function NavIcon({ id, ...rest }) {
  return (
    <svg {...svg} {...rest} aria-hidden="true">
      {ICONS[id] || ICONS.home}
    </svg>
  );
}
