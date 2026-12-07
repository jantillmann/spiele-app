// Macht die Seite zu einem Programm, das ohne Internet läuft.
// Zwei Speicher: "opa-inhalt" (vom USB-Stick eingespielt, hat Vorrang) und "opa-programm" (aus dem Internet).
const VERSION = 'c48854ae3eb9';
const DATEIEN = ["Geburtstage.txt", "Spiele.html", "einrichten.html", "index.html", "manifest.webmanifest", "dateien/anleitungen.js", "dateien/bilder.html", "dateien/bilderliste.js", "dateien/dame.html", "dateien/geburtstage.html", "dateien/gemeinsam.css", "dateien/gemeinsam.js", "dateien/icon-512.png", "dateien/icon.png", "dateien/icon.svg", "dateien/kreuzwort.html", "dateien/memory.html", "dateien/muehle.html", "dateien/schreiben.html", "dateien/solitaer.html", "dateien/viergewinnt.html", "dateien/wuerfel.html", "dateien/anleitung/dame-1.jpg", "dateien/anleitung/dame-2.jpg", "dateien/anleitung/dame-3.jpg", "dateien/anleitung/dame-4.jpg", "dateien/anleitung/dame-5.jpg", "dateien/anleitung/kreuzwort-1.jpg", "dateien/anleitung/kreuzwort-2.jpg", "dateien/anleitung/kreuzwort-3.jpg", "dateien/anleitung/kreuzwort-4.jpg", "dateien/anleitung/kreuzwort-5.jpg", "dateien/anleitung/kreuzwort-6.jpg", "dateien/anleitung/memory-1.jpg", "dateien/anleitung/memory-2.jpg", "dateien/anleitung/memory-3.jpg", "dateien/anleitung/memory-4.jpg", "dateien/anleitung/memory-5.jpg", "dateien/anleitung/muehle-1.jpg", "dateien/anleitung/muehle-2.jpg", "dateien/anleitung/muehle-3.jpg", "dateien/anleitung/muehle-4.jpg", "dateien/anleitung/muehle-5.jpg", "dateien/anleitung/solitaer-1.jpg", "dateien/anleitung/solitaer-2.jpg", "dateien/anleitung/solitaer-3.jpg", "dateien/anleitung/solitaer-4.jpg", "dateien/anleitung/solitaer-5.jpg", "dateien/anleitung/viergewinnt-1.jpg", "dateien/anleitung/viergewinnt-2.jpg", "dateien/anleitung/viergewinnt-3.jpg", "dateien/anleitung/viergewinnt-4.jpg", "dateien/anleitung/wuerfel-1.jpg", "dateien/anleitung/wuerfel-2.jpg", "dateien/anleitung/wuerfel-3.jpg", "dateien/anleitung/wuerfel-4.jpg", "dateien/anleitung/wuerfel-5.jpg"];
const PROGRAMM = 'opa-programm-' + VERSION, INHALT = 'opa-inhalt';
const BASIS = new URL('.', self.location.href);

const norm = pfad => pfad.split('/').map(s => {
  try { return encodeURIComponent(decodeURIComponent(s)); } catch (e) { return encodeURIComponent(s); }
}).join('/');
function schluessel(u) {
  let p = u.pathname;
  if (p.endsWith('/')) p += 'index.html';
  return u.origin + norm(p);
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(PROGRAMM).then(async c => {
    for (const d of DATEIEN) {
      const u = new URL(d, BASIS);
      const r = await fetch(u, { cache: 'no-cache' });
      if (!r.ok) throw new Error('Fehlt: ' + d);
      await c.put(schluessel(u), r);
    }
  }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('opa-programm-') && k !== PROGRAMM).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Geburtstage.txt wird als Skript geladen und braucht dafür den passenden Dateityp
async function passend(r, u) {
  if (!u.pathname.endsWith('.txt') || !r.ok) return r;
  return new Response(await r.blob(), { status: 200, headers: { 'Content-Type': 'text/javascript; charset=utf-8' } });
}
async function antwort(anfrage, u) {
  const k = schluessel(u);
  for (const name of [INHALT, PROGRAMM]) {
    const r = await (await caches.open(name)).match(k);
    if (r) return passend(r, u);
  }
  try {
    const r = await fetch(anfrage);
    if (r.ok && r.status === 200) (await caches.open(PROGRAMM)).put(k, r.clone());
    return passend(r, u);
  } catch (e) {
    return new Response('Nicht gefunden', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(BASIS.pathname)) return;
  e.respondWith(antwort(e.request, u));
});
