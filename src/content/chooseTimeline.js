import { QUESTIONS, TIMELINES } from './timelines.js'
import { matchTimeline, normalizeChoice } from './matchTimeline.js'

const SYSTEM = `You choose a stored HomeToNL timeline. Reply with JSON only.
Allowed choice values: ${TIMELINES.map((item) => item.id).join(', ')}, none.
Allowed clarify values: ${Object.keys(QUESTIONS).join(', ')}, or null.
Do not write a plan, a step, or an article.
Use family-visit-or-live when it is unclear whether family or friends are visiting or coming to live here.
Use settle-or-ind when it is unclear whether they want to set up life here or follow the residence-permit path.
Use work, study or partner when they say they come here for a job, for a study, or with or to a partner or family.
Use bring-family when they already live here and someone comes to them.
Use asylum for anything about asylum, refugees or an asylum permit.
Use none when nothing stored fits.
Prefer choice when one timeline is clear, and set clarify to null.`

/**
 * Ask the model which stored timeline fits. If it is unavailable, use the phrase list.
 */
export async function chooseTimeline(text) {
  const fallback = matchTimeline(text)
  if (fallback.type === 'empty') return fallback

  const key = process.env.OPENAI_API_KEY
  if (!key) return fallback

  try {
    const fromModel = await askModel(String(text), key)
    return fromModel || fallback
  } catch {
    return fallback
  }
}

async function askModel(text, key) {
  const base = (process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '')
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini'
  const response = await fetch(`${base}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      temperature: 0,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM },
        { role: 'user', content: text },
      ],
    }),
  })
  if (!response.ok) throw new Error('model request failed')
  const data = await response.json()
  const content = data?.choices?.[0]?.message?.content
  if (!content) return null
  return normalizeChoice(JSON.parse(content))
}
