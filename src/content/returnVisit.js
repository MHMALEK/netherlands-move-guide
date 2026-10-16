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

