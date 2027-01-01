import { Search } from 'lucide-react'

/** What someone types stays out of PostHog. */
function SearchField({ id, value, onChange, label, placeholder = label, ref }) {
  return (
    <div className="ph-no-capture relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search className="pointer-events-none absolute inset-y-0 start-3.5 my-auto size-5 text-gray-500" aria-hidden />
      <input
        ref={ref}
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="block h-12 w-full rounded-xl border border-gray-300 bg-white pe-3 ps-11 text-base text-gray-950 outline-none placeholder:text-gray-600 focus:border-sign focus:ring-1 focus:ring-sign"
      />
    </div>
  )
}

export default SearchField
