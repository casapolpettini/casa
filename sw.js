// Le notifiche (OneSignal) passano da qui.
importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');

// Tiene una copia dell'app sul telefono, così si apre anche con poca rete.
// Prende sempre prima la versione più nuova da internet.
// Ogni copia dell'app (vera o di prova) ha la sua scorta, col nome della sua cartella.
const PERCORSO = new URL(self.registration.scope).pathname;
const VERSIONE = 'casa-5' + PERCORSO;
const FILE = ['./', 'index.html', 'stile.css', 'app.js', 'app-en.js', 'app-fr.js', 'config.js', 'manifest.json', 'icone/icona-192.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSIONE).then(function (c) { return c.addAll(FILE); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (chiavi) {
    return Promise.all(chiavi.filter(function (k) { return k !== VERSIONE && (k.slice(-PERCORSO.length) === PERCORSO || k.indexOf('/') < 0); }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});

self.addEventListener('fetch', function (e) {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(new Request(u.href, { cache: 'no-cache', credentials: 'same-origin' })).then(function (r) {
      const copia = r.clone();
      caches.open(VERSIONE).then(function (c) { c.put(e.request, copia); });
      return r;
    }).catch(function () {
      return caches.match(e.request).then(function (r) { return r || caches.match('./'); });
    })
  );
});
