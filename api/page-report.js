import { handlePageReport } from '../src/server/pageReport.js'

export default async function handler(req, res) {
  const result = await handlePageReport({ method: req.method, body: req.body })
  res.setHeader('Cache-Control', 'no-store')
  res.status(result.status).json(result.body)
}
