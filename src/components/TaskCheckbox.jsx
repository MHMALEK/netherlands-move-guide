import { Check } from 'lucide-react'

function TaskCheckbox({ checked, onChange, label }) {
  return (
    <label className="group flex size-12 shrink-0 cursor-pointer touch-manipulation items-center justify-center">
      <input type="checkbox" checked={checked} onChange={onChange} aria-label={label} className="peer sr-only" />
      <span
        aria-hidden
        className={`flex size-6 items-center justify-center rounded-full border-2 transition-colors duration-150 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sign ${
          checked ? 'border-done bg-done text-white' : 'border-gray-400 bg-white group-hover:border-sign'
        }`}
      >
        {checked ? <Check className="size-4" strokeWidth={3} /> : null}
      </span>
    </label>
  )
}

export default TaskCheckbox
