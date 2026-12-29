/**
 * Brand marks. Lucide no longer ships brand logos, so these are small,
 * hand-tuned 24×24 SVGs drawn to match Lucide's optical weight.
 */

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export function InstagramIcon(props) {
  return (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PinterestIcon(props) {
  return (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" {...props}>
      <path d="M10.6 9.4 7.8 21" />
      <path d="M8.3 14.6a6.4 6.4 0 1 1 4.6 1.6c-1.6 0-2.6-.8-2.6-.8" />
    </svg>
  );
}

export function XIcon(props) {
  return (
    <svg {...base} fill="currentColor" {...props}>
      <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.18h1.7L7.4 4.73H5.58l11.09 14.45Z" />
    </svg>
  );
}

export function LinkedinIcon(props) {
  return (
    <svg {...base} fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm1.8 7.2V18h2.5v-7.8H6.8Zm1.25-3.9a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9ZM11 10.2V18h2.5v-4.1c0-1.1.4-1.9 1.5-1.9s1.4.9 1.4 1.9V18H19v-4.6c0-2.3-.9-3.4-2.9-3.4-1.2 0-2 .6-2.4 1.2v-1H11Z"
      />
    </svg>
  );
}
