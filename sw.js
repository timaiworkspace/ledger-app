// 所有檔案都存在手機，離線可開；不傳送任何記帳資料
const C = 'ledger-phone-11', F = ['./', './manifest.json', './icon5.png'];
// cache:'reload'＝一定向網站拿最新檔，不用 iPhone 暫存的舊檔
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' }))))) });
self.addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(x => x.startsWith('ledger-phone-') && x != C);
  await Promise.all(old.map(x => caches.delete(x))); await self.clients.claim();
  // 第 9 版以前的畫面不會自己換新，由這裡重新開啟一次
  if (old.some(x => +x.slice(13) < 10)) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
})()));
self.addEventListener('fetch', e => { if (e.request.method == 'GET') e.respondWith(caches.open(C).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))) });
