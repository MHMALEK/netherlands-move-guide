import { useState } from 'react'

function TaskCheckbox({ checked, onChange, label }) {
  // Only a tick that is set now is drawn. The ones from before are already there.
  const [ticked, setTicked] = useState(false)
  return (
    <label className="group flex size-12 shrink-0 cursor-pointer touch-manipulation items-center justify-center">
      <input type="checkbox" checked={checked} onChange={(event) => {
          setTicked(true)
          onChange(event)
        }} aria-label={label} className="peer sr-only" />
      <span
        aria-hidden
        className={`flex size-6 items-center justify-center rounded-full border-2 transition-colors duration-150 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sign ${
          checked ? 'border-done bg-done text-white' : 'border-gray-400 bg-white group-hover:border-sign'
        }`}
      >
        {checked ? (
          <svg viewBox="0 0 24 24" className={`tick size-4 ${ticked ? 'tick-now' : ''}`} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 12.500l5 5 10-11" />
          </svg>
        ) : null}
      </span>
    </label>
  )
}

export default TaskCheckbox
