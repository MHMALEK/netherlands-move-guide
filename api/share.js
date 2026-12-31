import { handleShare } from '../src/server/share.js'

export default async function handler(req, res) {
  const result = await handleShare({ method: req.method, body: req.body })
  res.status(result.status).json(result.body)
}
