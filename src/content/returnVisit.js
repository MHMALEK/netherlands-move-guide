import { QUESTIONS, timelineById } from './timelines.js'

export const CHOICE_KEY = 'hometo.choice.v1'

export function readSavedChoice() {
  try {
    const raw = localStorage.getItem(CHOICE_KEY)
    if (!raw) return null
    const saved = JSON.parse(raw)
    if (saved?.type === 'timeline' && timelineById(saved.id)) return saved
    if (saved?.type === 'clarify' && QUESTIONS[saved.questionId]) return saved
    if (saved?.type === 'none') return saved
    return null
  } catch {
    return null
  }
}

/** Where a return visit opens. The chooser stays at /start. */
export function pathForChoice(choice) {
  if (choice?.type !== 'timeline') return '/start'
  const timeline = timelineById(choice.id)
  if (!timeline?.stored || !timeline.href) return '/start'
  return timeline.href
}
