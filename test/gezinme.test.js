import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from '../src/index.js';

const env = {
  KOD: '1234',
  ANAHTAR: 'deneme-anahtari',
  FOTO: { fetch: async (i) => {
    const yol = new URL(i.url).pathname;
    const foto = yol.match(/(\d+)\.jpg$/);
    const video = /^\/deneme\/ekran\.(3gp|mp4)$/.test(yol);
    return new Response('x', { status: video || (foto && Number(foto[1]) <= 3) ? 200 : 404 });
  } },
  KAYIT: { list: async () => ({ keys: [], list_complete: true }), put: async () => {}, get: async () => null },
};

const besleme = `<rss><channel>${[1, 2, 3]
  .map((n) => `<item><title>Haber ${n}</title><category>Gündem</category><link>https://www.trthaber.com/haber/gundem/ornek-${n}.html</link></item>`)
  .join('')}</channel></rss>`;
const makale = `<h1>B</h1><div class="news-content">${`<p>${'a'.repeat(3000)}</p>`.repeat(3)}</div>`;

async function giris() {
  const istek = new Request('https://deneme/giris', { method: 'POST', body: new URLSearchParams({ kod: env.KOD }) });
  return (await worker.fetch(istek, env)).headers.get('set-cookie').split(';')[0];
}
const al = (yol, cerez) => worker.fetch(new Request(`https://deneme${yol}`, { headers: { cookie: cerez } }), env);
const baglantilar = (govde) =>
  [...govde.matchAll(/(?:href|action)="([^"]*)"/g)].map((e) => e[1].replace(/&amp;/g, '&'));

test('bütün bağlantılar açılır ve her sayfadan geri dönülür', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url) => new Response(String(url).includes('/haber/') ? makale : besleme));
  t.mock.method(console, 'error', () => {});
  const cerez = await giris();

  const sira = ['/'];
  const gorulen = new Set();
  const sayac = {};
  while (sira.length) {
    const adres = sira.shift();
    const url = new URL(adres, 'https://deneme/');
    url.hash = '';
    const anahtar = url.pathname + url.search.replace(/([?&])y=[^&]*$/, '');
    // Oyunların durumu sonsuz olduğundan her bölümden sınırlı sayıda sayfa gezilir
    sayac[url.pathname] = (sayac[url.pathname] ?? 0) + 1;
    if (gorulen.has(anahtar) || sayac[url.pathname] > 40) continue;
    gorulen.add(anahtar);

    const yanit = await al(url.pathname + url.search, cerez);
    assert.equal(yanit.status, 200, adres);
    if (url.pathname === '/foto') continue;
    if (url.pathname === '/video-indir') {
      const tur = url.searchParams.get('tur');
      assert.equal(yanit.headers.get('content-type'), tur === '3gp' ? 'video/3gpp' : 'video/mp4');
      assert.equal(yanit.headers.get('content-disposition'), 'attachment; filename="ekran.' + tur + '"');
      continue;
    }
    const govde = await yanit.text();
    assert.ok(Buffer.byteLength(govde) < 20_000, adres);
    assert.doesNotMatch(govde, /undefined|NaN|\[object/, adres);
    if (url.pathname !== '/') assert.match(govde, /class="u"><a href="[^"]+">&lt; Geri/, adres);

    for (const hedef of baglantilar(govde)) {
      if (hedef.startsWith('?')) sira.push(url.pathname + hedef);
      else if (hedef.startsWith('/')) sira.push(hedef);
      else assert.fail(`${adres}: beklenmeyen bağlantı ${hedef}`);
    }
  }
  assert.ok(gorulen.size > 200, `yalnız ${gorulen.size} sayfa gezildi`);
});

test('oyun ana sayfaya dönünce kaldığı yerden devam eder', async () => {
  const cerez = await giris();
  for (const [yol, hamle] of [['/2048', '?t=1100000000000000'], ['/onbes', '?t=123456789abcde0f&n=7'], ['/yarisma', '?s=4&d=2']]) {
    const kayit = (await al(yol + hamle, cerez)).headers.get('set-cookie').split(';')[0];
    const govde = await (await al(yol, `${cerez}; ${kayit}`)).text();
    const ayni = await (await al(yol + hamle, cerez)).text();
    assert.equal(govde.replace(/y=\w+/g, ''), ayni.replace(/y=\w+/g, ''), yol);
  }
});

test('silmeden önce sorulur', async () => {
  const cerez = await giris();
  assert.match(await (await al('/2048?onay=1', cerez)).text(), /yeni=1/);
  assert.match(await (await al('/sudoku?n=0&sil=1', cerez)).text(), /Evet, sil/);
});
