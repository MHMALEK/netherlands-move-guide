import { PICTOGRAMS } from '../content/pictograms'

function Shape({ kind, color, d, x, y, width, height, corner, radius }) {
  const className = `pic-${color}`
  if (kind === 'r') return <rect className={className} x={x} y={y} width={width} height={height} rx={corner} />
  if (kind === 'c') return <circle className={className} cx={x} cy={y} r={radius} />
  if (kind === 's') return <path className={`${className} pic-line`} d={d} strokeWidth={width} />
  return <path className={className} d={d} />
}

/** One picture from `pictograms.js`. The words next to it say the same, so a screen reader skips it. `urgent` makes it red. */
function Pictogram({ name, className = 'size-11', urgent = false }) {
  const shapes = PICTOGRAMS[name]
  if (!shapes) return null
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className={`pictogram shrink-0 ${urgent ? 'pictogram-urgent' : ''} ${className}`}>
      {shapes.map((shape, index) => (
        <Shape key={index} {...shape} />
      ))}
    </svg>
  )
}

/** An app without a picture of its own: its first letter, in a tile like the ones on a phone. */
export function LetterTile({ letter, className = 'size-11' }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className={`pictogram shrink-0 ${className}`}>
      <rect className={letter.charCodeAt(0) % 2 ? 'pic-b' : 'pic-d'} x="4" y="4" width="40" height="40" rx="10" />
      <text className="pic-w" x="24" y="33" textAnchor="middle" fontSize="25" fontWeight="700">
        {letter}
      </text>
      <circle className="pic-o" cx="38" cy="10" r="4" />
    </svg>
  )
}

export default Pictogram
