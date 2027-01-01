import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { handleAccount } from './src/server/account.js'
import { findAnswer } from './src/server/findAnswer.js'
import { handlePageReport } from './src/server/pageReport.js'
import { handleShare } from './src/server/share.js'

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
      if (env.DATABASE_URL) process.env.DATABASE_URL ||= env.DATABASE_URL
      if (env.SANITY_WRITE_TOKEN) process.env.SANITY_WRITE_TOKEN ||= env.SANITY_WRITE_TOKEN
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0]
        if (url === '/api/find-answer') {
          if (req.method !== 'POST') {
            sendJson(res, 405, { error: 'Use POST' })
            return
          }
          try {
            const raw = await readBody(req)
            const body = raw ? JSON.parse(raw) : {}
            const result = await findAnswer(body.text)
            sendJson(res, result.status, result.body)
          } catch {
            sendJson(res, 400, { error: 'Bad question' })
          }
          return
        }
        if (url === '/api/share') {
          try {
            const raw = await readBody(req)
            const result = await handleShare({ method: req.method, body: raw ? JSON.parse(raw) : {} })
            sendJson(res, result.status, result.body)
          } catch {
            sendJson(res, 400, { error: 'failed' })
          }
          return
        }
        if (url === '/api/page-report') {
          try {
            const raw = await readBody(req)
            const result = await handlePageReport({ method: req.method, body: raw ? JSON.parse(raw) : {} })
            sendJson(res, result.status, result.body)
          } catch {
            sendJson(res, 400, { error: 'failed' })
          }
          return
        }
        if (url === '/api/account') {
          try {
            const raw = req.method === 'PUT' ? await readBody(req) : ''
            const body = raw ? JSON.parse(raw) : {}
            const result = await handleAccount({
              method: req.method,
              authorization: req.headers.authorization,
              body,
            })
            sendJson(res, result.status, result.body)
          } catch (error) {
            console.error(error)
            sendJson(res, 500, { error: 'failed' })
          }
          return
        }
        next()
      })
    },
  }
}

/** Not needed to open the site without internet. */
const NOT_OFFLINE = /^\/(sw\.js|og-image\.png|favicon\.ico)$|\.map$/

/**
 * Tells the service worker which files this build has, and gives the build a version of its own.
 * The page Vite made becomes app.html: index.html is the first page with its text, from scripts/prerender.mjs.
 */
function offlineFiles() {
  let outDir
  return {
    name: 'offline-files',
    apply: (_config, { command, isSsrBuild }) => command === 'build' && !isSsrBuild,
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      renameSync(join(outDir, 'index.html'), join(outDir, 'app.html'))
      const files = readdirSync(outDir, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => join(entry.parentPath, entry.name).slice(outDir.length).replaceAll('\\', '/'))
        .filter((path) => !NOT_OFFLINE.test(path))
        .sort()
      const hash = createHash('sha256')
      for (const path of files) hash.update(path).update(readFileSync(join(outDir, path)))

      const worker = join(outDir, 'sw.js')
      const source = readFileSync(worker, 'utf8')
      const filled = source
        .replace("const VERSION = 'dev'", `const VERSION = '${hash.digest('hex').slice(0, 12)}'`)
        .replace('const FILES = []', `const FILES = ${JSON.stringify(files)}`)
      if (filled.includes("VERSION = 'dev'") || filled.includes('FILES = []')) {
        throw new Error('public/sw.js no longer has the lines the build fills in')
      }
      writeFileSync(worker, filled)
    },
  }
}

/** Only whether there is a token or a database, never what it is: this ends up in the browser. */
function whatIsOpen(mode) {
  const env = loadEnv(mode, process.cwd(), '')
  const signIn = env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || env.VITE_CLERK_PUBLISHABLE_KEY
  return {
    __SHARING_OPEN__: JSON.stringify(Boolean(env.SANITY_WRITE_TOKEN)),
    __REPORTS_OPEN__: JSON.stringify(Boolean(env.DATABASE_URL)),
    __ACCOUNTS_OPEN__: JSON.stringify(Boolean(signIn && env.DATABASE_URL)),
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => ({
  define: whatIsOpen(mode),
  plugins: [react(), localApi(), offlineFiles()],
  build: { copyPublicDir: !isSsrBuild },
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
}))
