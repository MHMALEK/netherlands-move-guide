import {
  AlertTriangle,
  Bike,
  BookOpen,
  Brain,
  Briefcase,
  Building2,
  Bus,
  CalendarDays,
  CarTaxiFront,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Clock,
  CreditCard,
  FileText,
  Flag,
  Globe,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  ListChecks,
  MapPin,
  Newspaper,
  Package,
  PartyPopper,
  PersonStanding,
  Plane,
  Plug,
  Scale,
  ShoppingCart,
  Smartphone,
  Sofa,
  Sparkles,
  Sprout,
  Star,
  Target,
  TrainFront,
  User,
  Users,
  UtensilsCrossed,
  Wallet,
} from 'lucide-react'

/** Classical building (🏛️) without U+FE0F — common in CMS / copy-paste */
const CLASSICAL_BUILDING = '\u{1F3DB}'

/** Couch and lamp (🛋️) without U+FE0F */
const SOFA_EMOJI = '\u{1F6CB}'

/** Default classes for Lucide icons in UI (stroke-based). */
export const iconClass = {
  section: 'size-[1.15rem] sm:size-5 text-gray-700 shrink-0',
  sectionBox: 'size-5 sm:size-6 text-gray-700 shrink-0',
  heroStat: 'size-[1.35rem] sm:size-7 text-gray-700 shrink-0',
  heroFeature: 'size-7 text-white shrink-0',
  sidebar: 'size-5 text-gray-700 shrink-0',
  timelinePhase: 'size-5 sm:size-6 md:size-7 text-gray-800 shrink-0',
  timelineComplete: 'size-7 sm:size-9 md:size-10 text-white shrink-0',
  inline: 'size-4 shrink-0',
  inlineMd: 'size-5 shrink-0',
}

const PHASE_EMOJI_MAP = {
  '✈️': Plane,
  '📅': CalendarDays,
  '📋': ClipboardList,
  '🏠': Home,
  '🛋️': Sofa,
  [SOFA_EMOJI]: Sofa,
  '🚶': PersonStanding,
  '🌱': Sprout,
  '💼': Briefcase,
  '🎓': GraduationCap,
  '🏦': Landmark,
  // Government / institutions (often 🏛️ in CMS; key may omit variation selector)
  '🏛️': Landmark,
  [CLASSICAL_BUILDING]: Landmark,
  '🏢': Building2,
  '🏬': Building2,
  '🏥': HeartPulse,
  '💰': Wallet,
  '🧠': Brain,
  '📝': FileText,
  '📱': Smartphone,
  '📚': BookOpen,
  '🌍': Globe,
  '👤': User,
  '🎯': Target,
  '🎉': PartyPopper,
  '📦': Package,
  '🟡': Sparkles,
  '⏳': Clock,
  '⚠️': AlertTriangle,
  '✅': CheckCircle2,
  '📰': Newspaper,
  '📍': MapPin,
  '⏰': Clock,
  '🧳': Briefcase,
  '⭐': Star,
  // Useful app categories & common CMS picks
  '👬': Users,
  '👥': Users,
  '👭': Users,
  '🧑‍🤝‍🧑': Users,
  '🚄': TrainFront,
  '🚆': TrainFront,
  '🚇': TrainFront,
  '🔌': Plug,
  '💳': CreditCard,
  '🛒': ShoppingCart,
  '🚌': Bus,
  '🚎': Bus,
  '🚲': Bike,
  '🛴': Bike,
  '🚕': CarTaxiFront,
  '🚖': CarTaxiFront,
  '🥗': UtensilsCrossed,
  '🍔': UtensilsCrossed,
  '🍕': UtensilsCrossed,
  '🥡': UtensilsCrossed,
  '⚖️': Scale,
  '⚖': Scale,
}

function resolveEmojiLookup(raw) {
  if (typeof raw !== 'string') return raw
  const trimmed = raw.trim()
  // Strip emoji vs text presentation so 🏛️ / 🏛︎ / bare U+1F3DB all match the same map keys
  const withoutVs = trimmed.replace(/[\uFE0F\uFE0E]/g, '')
  const candidates = [trimmed, withoutVs, `${withoutVs}\uFE0F`]
  for (const k of candidates) {
    if (PHASE_EMOJI_MAP[k]) return PHASE_EMOJI_MAP[k]
  }
  // CMS often stores ZWJ sequences (e.g. 🚶‍♂️); map the leading glyph when it matches (e.g. 🚶)
  const beforeZwj = withoutVs.split('\u200d')[0]
  if (beforeZwj && beforeZwj !== withoutVs) {
    for (const k of [beforeZwj, `${beforeZwj}\uFE0F`]) {
      if (PHASE_EMOJI_MAP[k]) return PHASE_EMOJI_MAP[k]
    }
  }
  return null
}

/**
 * Renders a Lucide icon for known CMS emoji tokens, otherwise the original string (flags, rare emoji).
 */
export function PhaseOrEmojiIcon({ value, className = iconClass.timelinePhase, strokeWidth = 2 }) {
  if (value == null || value === '') return null
  const Icon = resolveEmojiLookup(typeof value === 'string' ? value : String(value))
  if (Icon) {
    return <Icon className={className} strokeWidth={strokeWidth} aria-hidden focusable="false" />
  }
  return (
    <span className={`inline-flex items-center justify-center leading-none ${className}`} role="img" aria-hidden>
      {value}
    </span>
  )
}

export {
  AlertTriangle,
  BookOpen,
  Brain,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Clock,
  FileText,
  Flag,
  Globe,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  ListChecks,
  MapPin,
  Newspaper,
  Package,
  PartyPopper,
  PersonStanding,
  Plane,
  Smartphone,
  Sparkles,
  Sprout,
  Star,
  Target,
  User,
  Wallet,
}
