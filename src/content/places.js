/**
 * One colour and one pictogram per place, like the signs in a station.
 * The same pair is used wherever that place is named. White on every sign passes 4.5:1, yellow takes dark ink.
 */
export const PLACES = {
  'settle-in': { icon: 'home', sign: 'bg-[#0A4DA2] text-white', edge: 'border-[#0A4DA2]', tint: 'bg-[#E8F0FA]' },
  'family-visit': { icon: 'plane', sign: 'bg-[#C2410C] text-white', edge: 'border-[#C2410C]', tint: 'bg-[#FDEDE4]' },
  'bring-family': { icon: 'family', sign: 'bg-[#7A2E8E] text-white', edge: 'border-[#7A2E8E]', tint: 'bg-[#F5EAF8]' },
  ind: { icon: 'permit', sign: 'bg-[#0B7A75] text-white', edge: 'border-[#0B7A75]', tint: 'bg-[#E3F3F2]' },
  'urgent-help': { icon: 'phone', sign: 'bg-[#C8102E] text-white', edge: 'border-[#C8102E]', tint: 'bg-[#FCE8EB]' },
  words: { icon: 'letter', sign: 'bg-[#FFC917] text-[#0B2147]', edge: 'border-[#FFC917]', tint: 'bg-[#FFF6D6]' },
  scams: { icon: 'warning', sign: 'bg-[#B45309] text-white', edge: 'border-[#B45309]', tint: 'bg-[#FCF0DF]' },
  apps: { icon: 'phoneApp', sign: 'bg-[#15803D] text-white', edge: 'border-[#15803D]', tint: 'bg-[#E6F4EA]' },
  websites: { icon: 'globe', sign: 'bg-[#0369A1] text-white', edge: 'border-[#0369A1]', tint: 'bg-[#E4F2FA]' },
  government: { icon: 'government', sign: 'bg-[#1E3A8A] text-white', edge: 'border-[#1E3A8A]', tint: 'bg-[#E9EDF9]' },
  articles: { icon: 'article', sign: 'bg-[#BE185D] text-white', edge: 'border-[#BE185D]', tint: 'bg-[#FCE8F1]' },
}

/** The settle-in sections, in order: one colour per part of the route. */
const PHASE_ORDER = ['settle-in', 'family-visit', 'ind', 'bring-family', 'apps', 'articles']

export function phasePlace(index) {
  return PLACES[PHASE_ORDER[Math.max(index, 0) % PHASE_ORDER.length]]
}
