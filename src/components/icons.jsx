import {
  AlertTriangle,
  BookOpen,
  Brain,
  Briefcase,
  CalendarDays,
  CheckCircle2,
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
  Plane,
  Smartphone,
  Sparkles,
  Star,
  Target,
  User,
  Wallet,
} from 'lucide-react'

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
  '💼': Briefcase,
  '🎓': GraduationCap,
  '🏦': Landmark,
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
}

/**
 * Renders a Lucide icon for known CMS emoji tokens, otherwise the original string (flags, rare emoji).
 */
export function PhaseOrEmojiIcon({ value, className = iconClass.timelinePhase, strokeWidth = 2 }) {
  if (value == null || value === '') return null
  const key = typeof value === 'string' ? value.trim() : value
  const Icon = PHASE_EMOJI_MAP[key]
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
  Plane,
  Smartphone,
  Sparkles,
  Star,
  Target,
  User,
  Wallet,
}
