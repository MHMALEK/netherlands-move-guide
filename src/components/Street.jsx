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
const WINDOW = { width: 7, height: 9, gapX: 5, gapY: 5 }
const DOOR = { width: 9, height: 14 }
const STREET_SHAPES = ['step', 'point', 'bell', 'neck', 'flat']

/** Two windows next to each other in a small house, up to four in a large one. */
const columnsFor = (count) => (count <= 6 ? 2 : count <= 12 ? 3 : 4)

function build(house, index) {
  const columns = columnsFor(house.tasks.length)
  const rows = Math.ceil(house.tasks.length / columns)
  const width = columns * WINDOW.width + (columns + 1) * WINDOW.gapX + 4
  const height = ROOF + rows * (WINDOW.height + WINDOW.gapY) + DOOR.height + 3
  return { ...house, columns, width, height, shape: STREET_SHAPES[index % STREET_SHAPES.length] }
}

/**
 * The plan as a street. Each part of the move is a house and each task a window, that lights up when it is done.
 * A house with every window lit has its door open. The count in words is next to it, so this is only a picture.
 */
export function ProgressStreet({ houses }) {
  const built = houses.map(build)
  const gap = 3
  const width = built.reduce((sum, house) => sum + house.width + gap, -gap)
  const height = Math.max(...built.map((house) => house.height)) + 4
  const starts = built.map((_, index) => built.slice(0, index).reduce((sum, house) => sum + house.width + gap, 0))

  return (
    <svg viewBox={`-3 0 ${width + 6} ${height}`} className="block h-24 max-w-full sm:h-28" aria-hidden="true">
      {built.map((house, index) => {
        const inside = house.columns * WINDOW.width + (house.columns - 1) * WINDOW.gapX
        const left = (house.width - inside) / 2
        const finished = house.tasks.every(Boolean)
        return (
          <g key={house.id} transform={`translate(${starts[index]} ${height - house.height})`}>
            <path d={GABLES[house.shape](house.width, house.height)} fill={house.current ? 'var(--sign)' : index % 2 ? 'var(--head)' : 'var(--sign-dark)'} />
            {house.tasks.map((done, number) => (
              <rect
                key={number}
                x={left + (number % house.columns) * (WINDOW.width + WINDOW.gapX)}
                y={ROOF + Math.floor(number / house.columns) * (WINDOW.height + WINDOW.gapY)}
                width={WINDOW.width}
                height={WINDOW.height}
                rx="1"
                fill={done ? 'var(--due)' : 'var(--sign-light)'}
                fillOpacity={done ? 1 : 0.45}
                className="transition-[fill,fill-opacity] duration-500"
              />
            ))}
            <path
              transform={`translate(${house.width / 2 - DOOR.width / 2} ${house.height - DOOR.height})`}
              d={`M0 ${DOOR.height}V${DOOR.width / 2}a${DOOR.width / 2} ${DOOR.width / 2} 0 0 1 ${DOOR.width} 0V${DOOR.height}Z`}
              fill={finished ? 'var(--due)' : '#fff'}
              className="transition-[fill] duration-500"
            />
          </g>
        )
      })}
    </svg>
  )
}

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
