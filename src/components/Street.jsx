import { useEffect, useState } from 'react'

/** The front of a canal house, `w` wide and `h` high, with one of the old Dutch gables. */
const GABLES = {
  point: (w, h) => `M0 ${h}V18L${w / 2} 0 ${w} 18V${h}Z`,
  step: (w, h) => {
    const s = w / 7
    return `M0 ${h}V18H${s}V12H${2 * s}V6H${3 * s}V0H${4 * s}V6H${5 * s}V12H${6 * s}V18H${w}V${h}Z`
  },
  bell: (w, h) => `M0 ${h}V20C${w * 0.22} 19 ${w * 0.24} 10 ${w * 0.27} 4Q${w / 2} -4 ${w * 0.73} 4C${w * 0.76} 10 ${w * 0.78} 19 ${w} 20V${h}Z`,
  neck: (w, h) => `M0 ${h}V20Q${w * 0.2} 20 ${w * 0.26} 12V5L${w / 2} 0 ${w * 0.74} 5V12Q${w * 0.8} 20 ${w} 20V${h}Z`,
  flat: (w, h) => `M0 ${h}V10H-2V5H${w + 2}V10H${w}V${h}Z`,
}

const ROOF = 21
const DOOR = { width: 9, height: 14 }

/** `[gable, width, height]`, from the open place outwards. */
const BLOCK = [
  ['neck', 40, 64], ['step', 44, 78], ['point', 38, 60], ['bell', 42, 72], ['flat', 38, 56], ['neck', 42, 76], ['step', 40, 62], ['point', 40, 70], ['bell', 38, 62],
]
const HOME_WIDTH = 58
const STREET_HEIGHT = 84
/** Enough houses for a wide screen on both sides. */
const SIDE = [...BLOCK, ...BLOCK, ...BLOCK, ...BLOCK]
const LAST_TO_RISE = 8

const placed = SIDE.reduce(
  (list, [shape, width, height], index) => {
    const x = index ? list[index - 1].x + list[index - 1].width + 3 : HOME_WIDTH / 2 + 3
    return [...list, { shape, width, height, x }]
  },
  [],
)
const REACH = placed.at(-1).x + placed.at(-1).width

function openings(width, height) {
  const floors = Math.floor((height - ROOF - DOOR.height) / 14)
  const windows = Array.from({ length: floors }, (_, floor) => ROOF + 2 + floor * 14).map(
    (y) => `M${width / 2 - 10} ${y}h7v9h-7ZM${width / 2 + 3} ${y}h7v9h-7Z`,
  )
  return `${windows.join('')}M${width / 2 - 4} ${height - 12}h8v12h-8Z`
}

function Front({ house, x, index, light }) {
  const { shape, width, height } = house
  return (
    <g transform={`translate(${x} ${STREET_HEIGHT - height})`}>
      <g className="street-house" style={{ '--n': Math.min(index, LAST_TO_RISE) }}>
        <path d={GABLES[shape](width, height)} fill={light ? 'var(--sign-soft)' : 'var(--sign-light)'} />
        <path d={openings(width, height)} fill="#fff" />
      </g>
    </g>
  )
}

let hasPlayed = false

/** The street on Home. There is one open place in it, and that is where the house of the logo goes. */
export function HomeStreet({ className = '' }) {
  const [plays] = useState(!hasPlayed)
  useEffect(() => {
    hasPlayed = true
  }, [])

  return (
    <svg
      viewBox={`${-REACH} 0 ${REACH * 2} ${STREET_HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      className={`block overflow-hidden ${plays ? 'street-play' : ''} ${className}`}
      aria-hidden="true"
    >
      {placed.map((house, index) => (
        <Front key={`end-${index}`} house={house} x={house.x} index={index} light={index % 2} />
      ))}
      {/* The other side is the same row, a few houses further on, so that it is not a mirror. */}
      {placed.map((house, index) => {
        const other = SIDE[(index + 4) % SIDE.length]
        return (
          <Front
            key={`start-${index}`}
            house={{ ...house, shape: other[0], height: other[2] }}
            x={-house.x - house.width}
            index={index}
            light={index % 2}
          />
        )
      })}
      {/* The logo, 320 high in its own box. */}
      <g className="street-home">
        <g transform={`translate(${-HOME_WIDTH / 2} ${STREET_HEIGHT - 72}) scale(0.226) translate(-128 -96)`}>
          <path d="M133 101h62v93.4l61-50 123 100.9V415H133z" fill="var(--head)" stroke="var(--head)" strokeWidth="10" strokeLinejoin="round" />
          <path d="M208 420V308a48 48 0 0 1 96 0v112z" fill="var(--due)" />
        </g>
      </g>
    </svg>
  )
}
