/** The house that is also an "h". White on the navy header; the same shape as public/icon.svg. */
function LogoMark({ className = '' }) {
  return (
    <svg viewBox="128 96 256 320" className={`w-auto shrink-0 ${className}`} aria-hidden>
      <path
        d="M133 101h62v93.4l61-50 123 100.9V411H133z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinejoin="round"
      />
      <path d="M208 416V308a48 48 0 0 1 96 0v108z" fill="var(--due)" />
    </svg>
  )
}

export default LogoMark
