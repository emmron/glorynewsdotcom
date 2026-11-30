// Network-first service worker: pages and data are cached as you read them, so stories you've
// opened stay available offline. Bump VERSION to invalidate old caches.
const VERSION = 'v1';
const STATIC_CACHE = `999-archive-static-${VERSION}`;
const DYNAMIC_CACHE = `999-archive-dynamic-${VERSION}`;

const STATIC_ASSETS = [
	'/offline',
	'/manifest.json',
	'/favicon.svg',
	'/images/pwa/icon-192x192.png',
	'/images/pwa/icon-512x512.png'
];

self.addEventListener('install', (event) => {
	event.waitUntil(
		caches
			.open(STATIC_CACHE)
			.then((cache) => cache.addAll(STATIC_ASSETS))
			.then(() => self.skipWaiting())
	);
});

self.addEventListener('activate', (event) => {
	const keep = [STATIC_CACHE, DYNAMIC_CACHE];
	event.waitUntil(
		caches
			.keys()
			.then((names) => Promise.all(names.filter((name) => !keep.includes(name)).map((name) => caches.delete(name))))
			.then(() => self.clients.claim())
	);
});

self.addEventListener('fetch', (event) => {
	const { request } = event;
	if (request.method !== 'GET' || !request.url.startsWith(self.location.origin)) return;

	event.respondWith(
		fetch(request)
			.then((response) => {
				if (response && response.status === 200 && response.type === 'basic') {
					const copy = response.clone();
					caches.open(DYNAMIC_CACHE).then((cache) => cache.put(request, copy));
				}
				return response;
			})
			.catch(async () => {
				const cached = await caches.match(request);
				if (cached) return cached;
				if (request.mode === 'navigate') {
					const offline = await caches.match('/offline');
					if (offline) return offline;
				}
				return new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
			})
	);
});
