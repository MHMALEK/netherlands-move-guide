/**
 * Accessible task checkbox: 44×44px minimum tap target, visible focus ring, emerald checked state.
 */
export default function StepDoneCheckbox({
  checked,
  onChange,
  ariaLabel,
  className = '',
  /** Slightly smaller box in sidebar lists; hit area stays comfortable */
  density = 'comfortable',
}) {
  const box =
    density === 'compact'
      ? 'size-[1.125rem] sm:size-5'
      : 'size-5 sm:size-[1.375rem]'

  return (
    <label
      className={`
        group inline-flex cursor-pointer touch-manipulation select-none
        min-h-11 min-w-11 items-center justify-center rounded-xl
        text-gray-900 transition-colors
        hover:bg-gray-100/90 active:bg-gray-200/60
        ${className}
      `}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
        aria-label={ariaLabel}
      />
      <span
        className={`
          flex ${box} shrink-0 items-center justify-center rounded-md border-2 bg-white shadow-sm
          transition-[border-color,background-color,box-shadow] duration-150
          peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-500
          peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-white
          ${checked
            ? 'border-emerald-600 bg-emerald-600 shadow-md shadow-emerald-900/10'
            : 'border-gray-300 group-hover:border-emerald-400/70 group-hover:shadow'}
        `}
        aria-hidden
      >
        <svg
          className={`${density === 'compact' ? 'size-2.5 sm:size-3' : 'size-3 sm:size-3.5'} text-white transition-opacity duration-150 ${checked ? 'opacity-100' : 'opacity-0'}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 6L9 17l-5-5" />
        </svg>
      </span>
    </label>
  )
}
