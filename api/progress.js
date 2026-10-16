import { handleProgress } from '../src/server/progress.js'

export default async function handler(req, res) {
  const result = await handleProgress({
    method: req.method,
    authorization: req.headers.authorization,
    body: req.body,
  })
  res.status(result.status).json(result.body)
}
