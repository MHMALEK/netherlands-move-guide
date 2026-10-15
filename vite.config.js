import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { chooseTimeline } from './src/content/chooseTimeline.js'

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function chooseTimelineApi() {
  return {
    name: 'choose-timeline-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0]
        if (url !== '/api/choose-timeline') return next()
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ type: 'none', id: null, questionId: null }))
          return
        }
        try {
          const raw = await readBody(req)
          const body = raw ? JSON.parse(raw) : {}
          const result = await chooseTimeline(typeof body.text === 'string' ? body.text : '')
          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(result))
        } catch {
          res.statusCode = 400
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ type: 'none', id: null, questionId: null }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), chooseTimelineApi()],
})
