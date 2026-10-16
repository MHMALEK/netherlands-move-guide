import { chooseTimeline } from '../src/content/chooseTimeline.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ type: 'none', id: null, questionId: null })
    return
  }
  const text = typeof req.body?.text === 'string' ? req.body.text : ''
  const result = await chooseTimeline(text)
  res.status(200).json(result)
}
