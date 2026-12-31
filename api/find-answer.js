import { findAnswer } from '../src/server/findAnswer.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Use POST' })
    return
  }
  const { status, body } = await findAnswer(req.body?.text, { deploymentToken: req.headers['x-vercel-oidc-token'] })
  res.status(status).json(body)
}
