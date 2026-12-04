// MAGNETAR site service worker (V47 speed, 2026-12-04): repeat visits open from this device's cache instead of asking the server again.
// - pages (html): network first (always the newest), the cached copy only when the network fails or takes over 3 s
// - fonts / images / css+js with ?v= in the link: the cached copy at once, refreshed in the background for next time (stale-while-revalidate)
// - css / js / json WITHOUT ?v= (media/v7.js, media/g.js, media/*.json): network first like pages, so a new deploy never mixes old data with new pages
// - films and sounds (mp4 / mp3, range requests), other sites, /s/ (social autopost media): not touched, the browser handles them
// Kill switch: publish a sw.js whose install calls self.registration.unregister() and caches.keys() -> delete.
const V = 'mg-v47', PAGES = V + '-pages', FILES = V + '-files', MAXF = 400;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (!k.startsWith(V)) await caches.delete(k);
  try { if (self.registration.navigationPreload) await self.registration.navigationPreload.enable() } catch (_) {}
  await self.clients.claim();
})()));
const kind = u => {
  if (u.origin !== location.origin || u.pathname.startsWith('/s/')) return '';
  const p = u.pathname.toLowerCase();
  if (/\.(mp4|mp3|webm|m4a|wav)$/.test(p)) return '';
  if (p.endsWith('/') || p.endsWith('.html')) return 'page';
  if (/\.(css|js|json)$/.test(p)) return /[?&]v=/.test(u.search) ? 'file' : 'data';
  if (/\.(woff2|webp|jpg|jpeg|png|svg|ico|gif)$/.test(p)) return 'file';
  return '';
};
let puts = 0;
async function trim(force) {
  if (!force && ++puts % 25) return;
  const c = await caches.open(FILES), k = await c.keys();
  for (let i = 0; i < k.length - MAXF; i++) await c.delete(k[i]);
}
async function page(e, store) {
  const c = await caches.open(store);
  const net = (async () => {
    const r = (store === PAGES && await e.preloadResponse) || await fetch(e.request);
    if (r && r.ok && r.type === 'basic') c.put(e.request, r.clone());
    return r;
  })();
  e.waitUntil(net.catch(() => {}));                    // keeps caching the fresh copy even when the cached one answered first
  const late = new Promise(ok => setTimeout(ok, 3000)).then(() => c.match(e.request));
  try {
    const first = await Promise.race([net, late]);
    return first || await net;
  } catch (_) {
    return (await c.match(e.request)) || (await c.match(e.request, { ignoreSearch: true })) || Response.error();
  }
}
async function file(e) {
  const c = await caches.open(FILES), hit = await c.match(e.request);
  const net = fetch(e.request).then(r => {
    if (r && r.ok && r.type === 'basic') c.put(e.request, r.clone()).then(trim);
    return r;
  });
  if (hit) { e.waitUntil(net.catch(() => {})); return hit }
  return net;
}
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.headers.has('range')) return;
  const k = kind(new URL(r.url));
  if (k === 'page') e.respondWith(page(e, PAGES));
  else if (k === 'data') e.respondWith(page(e, FILES));
  else if (k === 'file') e.respondWith(file(e));
});
// the page sends what it already loaded on the first visit (from the HTTP cache, no new download) so the next visit is instant
self.addEventListener('message', e => {
  const d = e.data || {};
  if (!Array.isArray(d.warm)) return;
  e.waitUntil((async () => {
    const c = await caches.open(FILES);
    for (const u of d.warm.slice(0, 300)) {
      try {
        const url = new URL(u, location.href);
        if (kind(url) !== 'file' || await c.match(url.href)) continue;
        const r = await fetch(url.href);
        if (r.ok && r.type === 'basic') await c.put(url.href, r);
      } catch (_) {}
    }
    await trim(true);
  })());
});
