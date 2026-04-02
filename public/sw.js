// Network-first service worker — avoids stale index.html / hashed assets after deploys.
// Previous cache-first + precached `/` and `/index.html` caused "need hard refresh" in production.

self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return

  const url = new URL(event.request.url)

  if (url.hostname.includes('sanity.io') || url.hostname.includes('apicdn.sanity.io')) {
    event.respondWith(fetch(event.request))
    return
  }

  // Document loads: bypass HTTP cache too — stale index.html → old /assets/*.js URLs → 404 → white screen.
  const isDocument =
    event.request.mode === 'navigate' || event.request.destination === 'document'

  if (isDocument) {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' }).catch(() =>
        caches.match(event.request)
      )
    )
    return
  }

  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  )
})
