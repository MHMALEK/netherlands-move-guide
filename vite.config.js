import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { chooseTimeline } from './src/content/chooseTimeline.js'
import { handleProgress } from './src/server/progress.js'

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function sendJson(res, status, body) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(body))
}

function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '')
      process.env.CLERK_SECRET_KEY ||= env.CLERK_SECRET_KEY
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0]
        if (url === '/api/choose-timeline') {
          if (req.method !== 'POST') {
            sendJson(res, 405, { type: 'none', id: null, questionId: null })
            return
          }
          try {
            const raw = await readBody(req)
            const body = raw ? JSON.parse(raw) : {}
            const result = await chooseTimeline(typeof body.text === 'string' ? body.text : '')
            sendJson(res, 200, result)
          } catch {
            sendJson(res, 400, { type: 'none', id: null, questionId: null })
          }
          return
        }
        if (url === '/api/progress') {
          try {
            const raw = req.method === 'PUT' ? await readBody(req) : ''
            const body = raw ? JSON.parse(raw) : {}
            const result = await handleProgress({
              method: req.method,
              authorization: req.headers.authorization,
              body,
            })
            sendJson(res, result.status, result.body)
          } catch {
            sendJson(res, 400, { error: 'Bad progress' })
          }
          return
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localApi()],
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
})
