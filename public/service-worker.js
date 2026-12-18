
const CACHE_NAME = 'ms-portfolio-offline-v2'
const OFFLINE_URL = '/offline.html'

const OFFLINE_ASSETS = [
  // Offline page
  OFFLINE_URL,

  // Offline favicons
  '/icons/offline/favicon-offline.svg',
  '/icons/offline/favicon-offline.ico',
  '/icons/offline/favicon-offline-16.png',
  '/icons/offline/favicon-offline-32.png',

  // Local fonts
  '/fonts/inter/inter-latin-wght-normal.woff2',
  '/fonts/inter/inter-latin-ext-wght-normal.woff2',
  '/fonts/cairo/Cairo-VF.woff2',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME)

      await cache.addAll(
        OFFLINE_ASSETS.map(
          (url) => new Request(url, { cache: 'reload' }),
        ),
      )

      await self.skipWaiting()
    })(),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys()

      await Promise.all(
        cacheNames
          .filter(
            (cacheName) =>
              cacheName.startsWith('ms-portfolio-') &&
              cacheName !== CACHE_NAME,
          )
          .map((cacheName) => caches.delete(cacheName)),
      )

      await self.clients.claim()
    })(),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request

  if (request.method !== 'GET') {
    return
  }

  const url = new URL(request.url)

  if (url.origin !== self.location.origin) {
    return
  }

  // Serve offline assets from cache when necessary.
  const isOfflineAsset = OFFLINE_ASSETS.some(
    (asset) => url.pathname === asset,
  )

  if (isOfflineAsset) {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request)

          if (response.ok) {
            const cache = await caches.open(CACHE_NAME)
            await cache.put(request, response.clone())
          }

          return response
        } catch {
          const cachedAsset = await caches.match(request)

          return cachedAsset || Response.error()
        }
      })(),
    )

    return
  }

  // Preserve the offline page fallback for navigation requests.
  if (request.mode !== 'navigate') {
    return
  }

  event.respondWith(
    fetch(request).catch(async () => {
      const cachedPage = await caches.match(OFFLINE_URL)

      if (cachedPage) {
        return cachedPage
      }

      return new Response('You are offline.', {
        status: 503,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
        },
      })
    }),
  )
})