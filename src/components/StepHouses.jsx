/** Four fronts of canal houses, 28 wide and 36 high, in turn. */
const FRONTS = ['M2 11H7V5H21V11H26V34H2Z', 'M2 13L14 3L26 13V34H2Z', 'M2 12H6L9 6H19L22 12H26V34H2Z', 'M2 8H26V34H2Z']

/** The guide as a street: a house for each step. Done is filled in with a tick, the step at `current` has the orange door. */
function StepHouses({ steps, current, className = '' }) {
  return (
    <div aria-hidden="true" className={`flex gap-1.5 ${className}`}>
      {steps.map(({ slug, done }, index) => {
        const isCurrent = index === current
        return (
          <svg key={slug} viewBox="0 0 28 36" className="block h-auto min-w-0 flex-1" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
            <path d={FRONTS[index % FRONTS.length]} className={`stroke-head ${done || isCurrent ? 'fill-head' : 'fill-white stroke-opacity-50'}`} />
            {isCurrent ? <path d="M9.5 34V24a4.5 4.5 0 0 1 9 0V34Z" className="fill-due" /> : null}
            {done && !isCurrent ? <path d="M9 22l3.5 3.5L19 19" fill="none" stroke="#fff" strokeWidth="2.4" /> : null}
          </svg>
        )
      })}
    </div>
  )
}

export default StepHouses
