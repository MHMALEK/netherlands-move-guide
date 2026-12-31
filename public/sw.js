// Makes the site open without internet. The network always comes first for pages, so a deploy shows at once:
// an earlier version served a stored index.html first, and people had to hard refresh.
//
// The build (see `offlineFiles` in vite.config.js) fills in these two lines.
const VERSION = 'dev'
const FILES = []

// The page without text. Every other page has the text of its own address in it.
const SHELL = '/app.html'
const FILE_CACHE = `hometo-files-${VERSION}`
// Outlives deploys: the text someone already has must stay readable.
const TEXT_CACHE = 'hometo-text-v1'
const MAX_TEXTS = 60
const PATIENCE_MS = 5000

const fileCache = () => caches.open(FILE_CACHE)
const textCache = () => caches.open(TEXT_CACHE)

async function storeFile(cache, path) {
  const response = await fetch(path, { cache: 'reload' })
  // A host may answer a missing file with a page. Never store that under the name of a script.
  const isPage = (response.headers.get('content-type') || '').includes('text/html')
  if (!response.ok || isPage !== (path === SHELL)) throw new Error(`Cannot store ${path}`)
  await cache.put(path, response)
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    fileCache()
      .then((cache) => Promise.all(FILES.map((path) => storeFile(cache, path))))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== FILE_CACHE && key !== TEXT_CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

/** The network's answer. If it fails or takes too long, the stored one, when there is one. */
async function networkFirst(fromNetwork, fromStore) {
  let timer
  const slow = new Promise((resolve) => {
    timer = setTimeout(resolve, PATIENCE_MS)
  })
  try {
    const response = await Promise.race([fromNetwork, slow])
    if (response) return response
  } catch {
    /* offline */
  } finally {
    clearTimeout(timer)
  }
  return (await fromStore()) || fromNetwork
}

async function storeText(request, response) {
  const cache = await textCache()
  // Newest last, so the oldest go first.
  await cache.delete(request)
  await cache.put(request, response)
  const keys = await cache.keys()
  await Promise.all(keys.slice(0, Math.max(0, keys.length - MAX_TEXTS)).map((key) => cache.delete(key)))
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)

  if (url.hostname.endsWith('.sanity.io') && url.pathname.includes('/data/query/')) {
    const fromNetwork = fetch(request)
    event.waitUntil(
      fromNetwork.then((response) => (response.ok ? storeText(request, response.clone()) : null)).catch(() => {}),
    )
    event.respondWith(
      networkFirst(fromNetwork, async () => (await textCache()).match(request, { ignoreVary: true })),
    )
    return
  }

  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return

  if (request.mode === 'navigate') {
    // `no-store`: an old index.html from the browser's own cache asks for scripts that are gone.
    event.respondWith(networkFirst(fetch(request, { cache: 'no-store' }), async () => (await fileCache()).match(SHELL)))
    return
  }

  if (FILES.includes(url.pathname)) {
    event.respondWith(fileCache().then((cache) => cache.match(url.pathname)).then((stored) => stored || fetch(request)))
  }
})
