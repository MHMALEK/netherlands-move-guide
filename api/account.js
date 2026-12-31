import { handleAccount } from '../src/server/account.js'

export default async function handler(req, res) {
  const result = await handleAccount({
    method: req.method,
    authorization: req.headers.authorization,
    body: req.body,
  })
  res.setHeader('Cache-Control', 'no-store')
  res.status(result.status).json(result.body)
}
