// The small three-dot mark used next to section headings.
export default function Spark({ className = "" }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className={`inline-block h-3.5 w-3.5 ${className}`}>
      <circle cx="11" cy="4" r="2.4" fill="#eca044" />
      <circle cx="4.5" cy="7.5" r="2.4" fill="#ec4464" />
      <circle cx="10" cy="12" r="2.4" fill="#ec4464" opacity="0.7" />
    </svg>
  );
}
