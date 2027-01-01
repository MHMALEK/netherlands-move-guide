const EDGE = 16
const GAP = 8

/** Where a card goes in the window: under its word, or above it where there is more room, and never over the edge. */
export function cardPlace(word, card, view) {
  const middle = (word.left + word.right) / 2 - card.width / 2
  const left = Math.max(EDGE, Math.min(middle, view.width - EDGE - card.width))
  const below = word.bottom + GAP
  const fits = below + card.height <= view.height - EDGE
  const more = word.top > view.height - word.bottom
  const top = fits || !more ? below : word.top - GAP - card.height
  return { left, top: Math.max(EDGE, Math.min(top, view.height - EDGE - card.height)) }
}
