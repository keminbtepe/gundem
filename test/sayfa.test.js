import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SUDOKULAR } from '../src/bulmacalar.js';
import { HIKAYELER } from '../src/hikayeler.js';
import { BILMECELER, SORULAR, SOZCUKLER } from '../src/icerik.js';
import worker, { geriSayim, takvim } from '../src/index.js';
import { haberCoz, makaleCoz, tefrikaCoz, temizle, trendCoz, xCoz } from '../src/kaynaklar.js';
import { kaydir, kaydirTas } from '../src/oyunlar.js';
import { parcala } from '../src/sayfa.js';
import { kazanan, xoxOyna } from '../src/xox.js';

// Bellekte çalışan küçük bir kayıt alanı
const depo = () => {
  const veri = new Map();
  return {
    veri,
    put: async (k, v) => veri.set(k, v),
    get: async (k) => JSON.parse(veri.get(k) ?? 'null'),
    list: async ({ prefix, limit }) => ({
      keys: [...veri.keys()].filter((k) => k.startsWith(prefix)).sort().slice(0, limit).map((name) => ({ name })),
      list_complete: true,
    }),
  };
};
const env = { KOD: '1234', ANAHTAR: 'deneme-anahtari', KAYIT: depo() };

const gonder = (yol, alanlar, { ortam = env, basliklar = {} } = {}) =>
  worker.fetch(
    new Request('https://deneme' + yol, { method: 'POST', body: new URLSearchParams(alanlar), headers: basliklar }),
    ortam,
  );
const cerezAl = async (kod = env.KOD) => (await gonder('/giris', { kod })).headers.get('set-cookie')?.split(';')[0] ?? '';
const iste = async (yol, { girisli = true, ortam = env, taban = 'https://deneme' } = {}) =>
  worker.fetch(new Request(taban + yol, { headers: girisli ? { cookie: await cerezAl() } : {} }), ortam);

const SAYFALAR = [
  '/', '/hava', '/gundem', '/dunya', '/ekonomi', '/kultur', '/trend', '/x', '/doviz', '/deprem', '/surpriz', '/sozcuk',
  '/sozcuk?q=0', '/diger', '/rehber', '/oyun', '/sudoku', '/sudoku?n=59&k=0', '/asmaca', '/asmaca?k=0&n=3', '/xox',
  '/mayin', '/mayin?s=1&h=0', '/2048', '/onbes', '/hafiza', '/hafiza?s=1&i=0&j=1', '/tahmin?s=1&g=50', '/yarisma',
  '/yarisma?s=3&c=1', '/okuma', '/tefrika', '/tefrika?n=0', '/hikaye', '/hikaye?h=uzay', '/hoca', '/fikra',
  '/bilmece?c=1', '/rastgele', '/tarih', '/mesaj', '/gunluk', '/album', '/oku?h=dunya%2Fornek-1.html',
];

test('girişsiz hiçbir adres açılmaz', async () => {
  for (const yol of [...SAYFALAR, '/takvim', '/mini/1.jpg', '/foto?f=1&b=1', '/foto?f=1', '/1.jpg']) {
    assert.match(await (await iste(yol, { girisli: false })).text(), /name="kod"/, yol);
  }
  const red = await gonder('/mesaj', { metin: 'izinsiz' });
  assert.match(await red.text(), /name="kod"/);
  assert.equal(env.KAYIT.veri.size, 0);
  assert.equal((await iste('/', { ortam: { KOD: '1234' } })).status, 503);
});

test('doğru kod çerez verir, dışarıya yönlendirmez', async () => {
  const yanit = await gonder('/giris?d=https%3A%2F%2Fbaska.com%2F', { kod: env.KOD });
  assert.equal(yanit.status, 303);
  assert.equal(yanit.headers.get('location'), '/');
  assert.match(yanit.headers.get('set-cookie'), /HttpOnly.*Secure/);
  assert.equal(await cerezAl('0000'), '');
});

test('giriş denemesi sınırlanır', async () => {
  const hayir = { limit: async () => ({ success: false }) };
  for (const ortam of [{ ...env, GIRIS: hayir }, { ...env, GENEL: hayir }]) {
    assert.equal((await gonder('/giris', { kod: env.KOD }, { ortam })).status, 429);
  }
});

test('kaynaklar çökünce her sayfa yine açılır ve 20 KB altında kalır', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 500 }));
  t.mock.method(console, 'error', () => {});
  for (const yol of SAYFALAR) {
    const yanit = await iste(yol);
    assert.equal(yanit.status, 200, yol);
    assert.ok(Buffer.byteLength(await yanit.text()) < 20_000, yol);
  }
});

test('mesaj yazılır, kaçışlanır ve listelenir', async () => {
  const yanit = await gonder('/mesaj', { kim: 'Arkadaş', metin: ' <b>selam</b> ' }, { basliklar: { cookie: await cerezAl() } });
  assert.equal(yanit.status, 303);
  const govde = await (await iste('/mesaj')).text();
  assert.match(govde, /Arkadaş/);
  assert.match(govde, /&lt;b&gt;selam&lt;\/b&gt;/);
  assert.doesNotMatch(await (await iste('/gunluk')).text(), /selam/);
});

test('başka siteden gelen yazı reddedilir', async () => {
  const basliklar = { cookie: await cerezAl(), origin: 'https://baska.com' };
  assert.equal((await gonder('/gunluk', { metin: 'x' }, { basliklar })).status, 403);
});

test('dış kaynak metinleri temizlenir ve çözülür', () => {
  assert.equal(temizle('<!--<img />--><![CDATA[ Bir &amp;apos;deneme&amp;apos; <b>metni</b> ]]>'), "Bir 'deneme' metni");
  const xml = `<item><title>maç</title><category>Spor</category></item>
<item><title>haber</title><link>https://www.trthaber.com/haber/dunya/ornek-1.html</link></item>`;
  assert.deepEqual(haberCoz(xml).liste.map((h) => [h.baslik, h.yol]), [['haber', 'dunya/ornek-1.html']]);
  const html = `<h1>Başlık</h1><h2 class="news-spot">Giriş</h2>
<div class="news-content"><p>Bir</p><div><p>[Fotoğraf: AA]</p><p>İki</p></div></div><p>Alt</p>`;
  assert.deepEqual(makaleCoz(html), { baslik: 'Başlık', paragraflar: ['Giriş', 'Bir', 'İki'] });
  assert.deepEqual(tefrikaCoz('<p>Bir<sup>[1]</sup></p><p> </p>'), ['Bir']);
  const trend = '<item><title>k</title><ht:news_item_title>Foreign</ht:news_item_title><ht:news_item_title>Maç başladı</ht:news_item_title></item>';
  assert.equal(trendCoz(trend).liste[0].haber, 'Maç başladı');
  assert.deepEqual(xCoz('<ol><li><a class=trend-link>#Bir</a></li></ol><ol><a class=trend-link>Eski</a></ol>'), ['#Bir']);
  assert.equal(parcala(['aaaa', 'bbbb', 'cc'], 6).length, 2);
});

test('haber adresi dışına istek atılmaz', async (t) => {
  const istek = t.mock.method(globalThis, 'fetch', async () => new Response(''));
  t.mock.method(console, 'error', () => {});
  await iste('/oku?h=..%2F..%2Fbaska');
  await iste('/oku?h=https%3A%2F%2Fornek.com%2Fa-1.html');
  assert.equal(istek.mock.callCount(), 0);
});

test('oyun kuralları', () => {
  assert.equal(xoxOyna('---------', '1', () => 0.9), 'X---O----');
  assert.equal(kazanan('XXX-OO---'), 'X');
  assert.deepEqual(kaydir([1, 1, 1, 1, ...Array(12).fill(0)], 'sola').slice(0, 4), [2, 2, 0, 0]);
  assert.equal(kaydirTas('123456789abcdef0', '6'), '123456789abcde0f');
  assert.equal(kaydirTas('123456789abcdef0', '4'), '123456789abcdef0');
});

test('her sudoku çözümü geçerli ve soruyla uyumlu', () => {
  for (const [, soru, cozum] of SUDOKULAR) {
    assert.ok([...soru].every((c, i) => c === '0' || c === cozum[i]));
    for (let n = 0; n < 9; n++) {
      const satir = [...Array(9).keys()].map((i) => cozum[n * 9 + i]);
      const sutun = [...Array(9).keys()].map((i) => cozum[i * 9 + n]);
      const kutu = [...Array(9).keys()].map((i) => cozum[(Math.floor(n / 3) * 3 + Math.floor(i / 3)) * 9 + (n % 3) * 3 + (i % 3)]);
      for (const grup of [satir, sutun, kutu]) assert.equal(new Set(grup).size, 9);
    }
  }
});

test('içerik listeleri eksiksiz', () => {
  for (const s of SORULAR) assert.equal(new Set(s.split('|').slice(1)).size, 3, s);
  for (const b of BILMECELER) assert.equal(b.split('|').length, 2, b);
  for (const s of SOZCUKLER) assert.equal(s.split('=').length, 2, s);
  for (const { sahneler } of Object.values(HIKAYELER)) {
    for (const [, ...secenekler] of Object.values(sahneler)) {
      for (const [, hedef] of secenekler) assert.ok(Object.hasOwn(sahneler, hedef), hedef);
    }
  }
});

test('girişli kullanıcı HTTP ve HTTPS üzerinden fotoğraf açar', async () => {
  const ortam = { ...env, FOTO: { fetch: async () => new Response('x') } };
  assert.equal((await iste('/foto?f=1', { ortam })).status, 200);
  assert.equal((await iste('/foto?f=1', { ortam, taban: 'http://deneme' })).status, 200);
});

test('bilinmeyen adres 404 döner', async () => {
  for (const yol of ['/yok', '/constructor']) assert.equal((await iste(yol)).status, 404);
});

// "no-referrer" olursa tarayıcı form gönderiminde Origin: null yollar ve mesaj reddedilir
test('form sayfaları tarayıcının kaynak bilgisini gizlemez', async () => {
  for (const girisli of [true, false]) {
    assert.equal((await iste('/mesaj', { girisli })).headers.get('referrer-policy'), 'same-origin');
  }
});

test('gönderen seçimi hatırlanır', async () => {
  const cerez = await cerezAl();
  const yanit = await gonder('/mesaj', { kim: 'Arkadaş', metin: 'merhaba' }, { basliklar: { cookie: cerez } });
  const kim = yanit.headers.get('set-cookie').split(';')[0];
  const govde = await (await worker.fetch(new Request('https://deneme/mesaj?yaz=1', { headers: { cookie: `${cerez}; ${kim}` } }), env)).text();
  assert.match(govde, /value="Arkadaş" checked/);
});

test('sayaç Türkiye gece yarısında değişir ve ertesi gün kalkar', () => {
  const hedef = '2027-03-20';
  assert.equal(geriSayim(hedef, Date.parse('2027-03-03T10:00Z')), '17 gün kaldı');
  assert.equal(geriSayim(hedef, Date.parse('2027-03-19T20:59:59Z')), '1 gün kaldı');
  assert.equal(geriSayim(hedef, Date.parse('2027-03-19T21:00Z')), 'Bugün!');
  assert.equal(geriSayim(hedef, Date.parse('2027-03-20T20:59Z')), 'Bugün!');
  assert.equal(geriSayim(hedef, Date.parse('2027-03-20T21:00Z')), '');
  assert.equal(geriSayim(undefined), '');
  assert.equal(geriSayim('yarın'), '');
});

test('mesajlar önce okunur, 1 ile yazılır ve boş gönderim forma döner', async () => {
  const liste = await (await iste('/mesaj')).text();
  assert.match(liste, /href="\/mesaj\?yaz=1" accesskey="1"/);
  assert.doesNotMatch(liste, /textarea name/);
  const form = await (await iste('/mesaj?ok=0')).text();
  assert.match(form, /Boş yazı/);
  assert.match(form, /textarea name="metin"/);
});

test('HTTP albümünde mini JPEG kullanılır ve girişsiz fotoğraf verilmez', async () => {
  const yollar = [];
  const ortam = { ...env, FOTO: { fetch: async r => {
    yollar.push(new URL(r.url).pathname);
    return new Response('x');
  } } };
  const ayar = { taban: 'http://deneme', ortam };
  const sayfa = await (await iste('/album?f=3', ayar)).text();
  assert.match(sayfa, /<img src="\/foto\?f=3"/);
  assert.doesNotMatch(sayfa, /https:/);
  assert.match(await (await iste('/foto?f=3', { ...ayar, girisli: false })).text(), /name="kod"/);
  await iste('/foto?f=3', ayar);
  assert.equal(yollar.at(-1), '/mini/3.jpg');
  await iste('/foto?f=3&b=1', ayar);
  assert.equal(yollar.at(-1), '/3.jpg');
});

test('takvim bugünü ve hedefi gösterir', () => {
  const { baslik, icerik } = takvim('2027-03-20', Date.parse('2027-03-02T21:00Z'));
  assert.equal(baslik, 'Mart 2027');
  assert.match(icerik, /17 gün kaldı/);
  assert.match(icerik, /<tr><td><s>1<\/s>/);
  assert.match(icerik, /#ffdd00">3</);
  assert.match(icerik, /#a5e7db">20</);
  assert.match(icerik, /<td>31<\/td>/);
  assert.doesNotMatch(takvim(undefined).icerik, /Hedef|gün kaldı|NaN|undefined/);
});

test('arkadaş kodu sadece kapışmayı açar', async () => {
  const ortam = { ...env, OYUN_KODU: '876543' };
  const r = await gonder('/giris?d=/album', { kod: ortam.OYUN_KODU }, { ortam });
  assert.equal(r.headers.get('location'), '/kapisma');
  const cookie = r.headers.get('set-cookie').split(';')[0];
  const al = async yol => (await worker.fetch(new Request('https://deneme' + yol, { headers: { cookie } }), ortam)).text();
  assert.match(await al('/kapisma'), /Yeni tur/);
  for (const yol of ['/', '/mesaj', '/album', '/foto?f=1', '/gunluk']) assert.match(await al(yol), /name="kod"/);
  assert.match(await (await iste('/kapisma', { girisli: false })).text(), /name="kod"/);
});

test('iki telefon aynı soruları görür ve beşinci soruda sonuçlar karşılaşır', async () => {
  const tur = async kod => {
    const sorular = [];
    let yol = '/kapisma?kod=' + kod;
    for (let i = 0; i < 5; i++) {
      const html = await (await iste(yol)).text();
      sorular.push(html.match(/<p><b>(.*?)<\/b>/)[1]);
      yol = html.match(/href="([^"]+)" accesskey="1"/)[1].replaceAll('&amp;', '&');
    }
    return { sorular, sonuc: await (await iste(yol)).text() };
  };
  const a = await tur('4567');
  const b = await tur(a.sonuc.match(/<b>(4567\d)<\/b>/)[1]);
  assert.deepEqual(a.sorular, b.sorular);
  assert.equal(new Set(a.sorular).size, 5);
  assert.match(b.sonuc, /Berabere/);
});

test('spor bölümü spor kategorisini korur, site tarihi en sondadır', async t => {
  const xml = '<item><category>Spor</category><title>Futbol haberi</title></item>';
  t.mock.method(globalThis, 'fetch', async () => new Response(xml));
  t.mock.method(console, 'error', () => {});
  assert.match(await (await iste('/spor')).text(), /Futbol haberi/);
  const ortam = { ...env, CF_VERSION_METADATA: { timestamp: '2026-12-14T10:55:00Z' } };
  assert.match(await (await iste('/', { ortam })).text(), /Site güncellemesi<br>14 Aralık 2026 13:55<\/div><\/body>/);
});
