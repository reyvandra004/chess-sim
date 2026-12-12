/* Cross-origin isolation enabler for static hosting (GitHub Pages
   cannot set COOP/COEP response headers). The lc0/zerofish WASM
   engine that runs the Maia network uses pthreads and therefore
   needs SharedArrayBuffer, which browsers only expose on
   cross-origin-isolated pages. This service worker rewrites
   same-origin responses with the isolation headers; the page
   reloads once after registration and is then isolated.
   Registered lazily, only when the Maia mode is first opened, so
   the analysis mode never pays for it. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  // Only same-origin requests get the isolation headers; anything
  // cross-origin is left untouched.
  if (new URL(req.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    let response;
    try {
      response = await fetch(req);
    } catch {
      return Response.error();
    }
    if (response.status === 0) return response; // opaque, leave alone
    const headers = new Headers(response.headers);
    headers.set('Cross-Origin-Opener-Policy', 'same-origin');
    headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
    headers.set('Cross-Origin-Resource-Policy', 'same-origin');
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  })());
});
