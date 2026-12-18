/* İsmetcan Kuş Uçurtma — Service Worker (v2)
   Amaç: adres hep aynı kalsın (kus-ucur.html, prenses-kurtar.html ...), ama telefon / ana ekran kısayolu
   her açılışta en son sürümü göstersin; yeni eklenen resim/ses dosyaları da takılıp kalmasın.
   - Sayfa açılışları (navigate): tarayıcı önbelleğini atlayarak doğrudan ağdan ister; internet yoksa
     son başarılı sürümü önbellekten verir.
   - Resim, ses gibi diğer aynı-kaynak dosyalar: her seferinde sunucuyla doğrulanır (ETag → çoğunlukla
     304, çok hafif); böylece telefonda eski ya da eksik (404) dosya önbellekte takılı kalmaz. */
const CACHE = 'kus-sayfa-v2';

self.addEventListener('install', () => {
  self.skipWaiting(); // yeni sürüm hemen devreye girsin
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter(k => k.startsWith('kus-sayfa-') && k !== CACHE).map(k => caches.delete(k))
    );
    await self.clients.claim(); // açık sayfaları da hemen kontrol altına al
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;            // sadece kendi sitemiz
  const kapsam = new URL(self.registration.scope).pathname;
  if (url.pathname.indexOf(kapsam) !== 0) return;             // sadece oyun klasörü

  // 1) Sayfa açılışları: ağdan taze (önbelleği atla), olmazsa son sürüm
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        // cache:'no-store' → tarayıcı önbelleğini atla, doğrudan sunucudan al
        const fresh = await fetch(new Request(req.url, { cache: 'no-store', credentials: 'same-origin' }));
        if (!fresh || !fresh.ok) throw new Error('ag yaniti yok');
        try {
          const c = await caches.open(CACHE);
          await c.put(req, fresh.clone()); // çevrimdışı için son sürümü sakla
        } catch (e) {}
        return fresh;
      } catch (err) {
        // İnternet yoksa: son başarılı sürüm
        const cached = await caches.match(req, { ignoreSearch: true });
        if (cached) return cached;
        return new Response(
          '<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>İnternet yok</title></head><body style="font-family:system-ui;text-align:center;padding:40px;background:#3b0764;color:#fff"><h1>📡 İnternet bağlantısı yok</h1><p>Bağlanınca sayfayı yenile.</p></body></html>',
          { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
      }
    })());
    return;
  }

  // 2) Diğer dosyalar (resim, ses, veri...): sunucuyla doğrula; ağ yoksa önbellekten / tarayıcıdan ver
  event.respondWith((async () => {
    try {
      return await fetch(req, { cache: 'no-cache' });
    } catch (err) {
      const cached = await caches.match(req, { ignoreSearch: true });
      if (cached) return cached;
      return new Response('', { status: 504, statusText: 'cevrimdisi' });
    }
  })());
});
