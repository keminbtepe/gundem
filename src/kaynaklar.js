const HAVA_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=ENLEM&longitude=BOYLAM' +
  '&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m' +
  '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
  '&forecast_days=4&timezone=Europe%2FIstanbul';
const TRT = 'https://www.trthaber.com/';
const TREND_URL = 'https://trends.google.com/trending/rss?geo=TR';
const X_URL = 'https://trends24.in/turkey/';
const DOVIZ_URL = 'https://www.tcmb.gov.tr/kurlar/today.xml';
const TARIH_URL = 'https://api.wikimedia.org/feed/v1/wikipedia/tr/onthisday/events/';

export const HABER_BOLUMLERI = {
  spor: { ad: 'Spor haberleri', yol: 'spor_articles.rss' },
  gundem: { ad: 'Son haberler', yol: 'sondakika.rss' },
  turkiye: { ad: 'Türkiye', yol: 'turkiye_articles.rss' },
  dunya: { ad: 'Dünya', yol: 'dunya_articles.rss' },
  teknoloji: { ad: 'Teknoloji', yol: 'bilim_teknoloji_articles.rss' },
  yasam: { ad: 'Yaşam', yol: 'yasam_articles.rss' },
  ekonomi: { ad: 'Ekonomi', yol: 'ekonomi_articles.rss' },
  kultur: { ad: 'Kültür sanat', yol: 'kultur_sanat_articles.rss' },
};

// Yalnız haber sayfası yolları kabul edilir; başka adrese istek atılamaz
const HABER_YOLU = /^[a-z0-9_-]+\/[a-z0-9-]+-\d+\.html$/;

// Saniye. Haber ve gündem kısa tutulur ki yenileyince yenisi gelsin.
const KISA = 60;
const ORTA = 900;
const UZUN = 3600;

async function getir(url, sure) {
  const yanit = await fetch(url, {
    signal: AbortSignal.timeout(6000),
    headers: { 'user-agent': 'Mozilla/5.0 (compatible; gundem/1.0)' },
    // Hatalı yanıtlar önbellekte kalmasın
    cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': sure, '300-599': 0 } },
  });
  if (!yanit.ok) throw new Error(`${new URL(url).host}: HTTP ${yanit.status}`);
  return yanit;
}

const metinAl = async (url, sure) => (await getir(url, sure)).text();

/** Kaynak hata verirse sayfa çökmesin diye null döner. */
async function guvenli(is) {
  try {
    return await is();
  } catch (hata) {
    console.error(hata.message);
    return null;
  }
}

const VARLIKLAR = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', hellip: '…', ndash: '–', mdash: '—',
  ccedil: 'ç', Ccedil: 'Ç', ouml: 'ö', Ouml: 'Ö', uuml: 'ü', Uuml: 'Ü',
  acirc: 'â', icirc: 'î', deg: '°',
};

function varlikCoz(metin) {
  return metin.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (tam, ad) => {
    if (ad[0] !== '#') return VARLIKLAR[ad] ?? VARLIKLAR[ad.toLowerCase()] ?? tam;
    const kod = ad[1].toLowerCase() === 'x' ? parseInt(ad.slice(2), 16) : Number(ad.slice(1));
    return kod <= 0x10ffff ? String.fromCodePoint(kod) : tam;
  });
}

/** Yorum, CDATA ve etiketleri temizleyip düz metin döndürür. */
export function temizle(ham = '') {
  const metin = ham
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
  return varlikCoz(varlikCoz(metin).replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function alan(blok, ad) {
  const eslesme = blok.match(new RegExp(`<${ad}(?:\\s[^>]*)?>([\\s\\S]*?)</${ad}>`));
  return eslesme ? eslesme[1] : '';
}

const ogeler = (xml) => [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((e) => e[1]);

function enYeni(bloklar) {
  const zamanlar = bloklar.map((b) => Date.parse(alan(b, 'pubDate'))).filter(Number.isFinite);
  return zamanlar.length ? new Date(Math.max(...zamanlar)) : null;
}

export function haberCoz(xml, bolum) {
  const bloklar = ogeler(xml)
    .filter((b) => bolum === 'spor' || temizle(alan(b, 'category')) !== 'Spor')
    .slice(0, 12);
  const liste = bloklar
    .map((b) => {
      const yol = temizle(alan(b, 'link')).split(`${TRT}haber/`)[1] ?? '';
      return {
        baslik: temizle(alan(b, 'title')),
        ozet: temizle(alan(b, 'description')),
        yol: HABER_YOLU.test(yol) ? yol : '',
      };
    })
    .filter((h) => h.baslik);
  if (!liste.length) throw new Error('haber listesi boş');
  return { liste, zaman: enYeni(bloklar) };
}

/** Haber sayfasındaki metin bölümünün paragraflarını çıkarır. */
export function makaleCoz(html) {
  const bas = html.search(/<div[^>]*class="news-content"[^>]*>/);
  if (bas < 0) throw new Error('haber metni bulunamadı');

  // İç içe div'leri sayarak bölümün kapandığı yeri bul
  const etiket = /<(\/?)div\b[^>]*>/g;
  etiket.lastIndex = bas;
  let derinlik = 0;
  let son = html.length;
  for (let e = etiket.exec(html); e; e = etiket.exec(html)) {
    derinlik += e[1] ? -1 : 1;
    if (derinlik === 0) {
      son = e.index;
      break;
    }
  }

  const govde = html.slice(bas, son).replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ');
  const paragraflar = [...govde.matchAll(/<(p|h2|h3|li)\b[^>]*>([\s\S]*?)<\/\1>/g)]
    .map((e) => temizle(e[2]))
    .filter((p) => p && !p.startsWith('[Fotoğraf'));
  if (!paragraflar.length) throw new Error('haber metni boş');

  // Giriş cümlesi metin bölümünün dışında, ayrı bir başlıkta durur
  const giris = temizle(html.match(/<h2[^>]*class="news-spot"[^>]*>([\s\S]*?)<\/h2>/)?.[1]);
  if (giris) paragraflar.unshift(giris);

  const baslik = temizle(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]);
  return { baslik, paragraflar };
}

export function trendCoz(xml) {
  const bloklar = ogeler(xml).slice(0, 10);
  const liste = bloklar
    .map((b) => {
      const basliklar = [...b.matchAll(/<ht:news_item_title>([\s\S]*?)<\/ht:news_item_title>/g)]
        .map((e) => temizle(e[1]))
        .filter(Boolean);
      return {
        konu: temizle(alan(b, 'title')),
        arama: temizle(alan(b, 'ht:approx_traffic')),
        // Yabancı kaynaklar karışabiliyor: Türkçe harf içeren başlığı öne al
        haber: basliklar.find((t) => /[çğışİ]/.test(t)) ?? basliklar[0] ?? '',
      };
    })
    .filter((t) => t.konu);
  if (!liste.length) throw new Error('trend listesi boş');
  return { liste, zaman: enYeni(bloklar) };
}

export function xCoz(html) {
  // İlk liste en güncel saate aittir
  const ilk = html.match(/<ol\b[^>]*>([\s\S]*?)<\/ol>/)?.[1] ?? '';
  const liste = [...ilk.matchAll(/class="?trend-link"?>([\s\S]*?)<\/a>/g)]
    .map((e) => temizle(e[1]))
    .filter(Boolean)
    .slice(0, 20);
  if (!liste.length) throw new Error('X listesi boş');
  return liste;
}

export function dovizCoz(xml) {
  const liste = [['USD', 'Dolar'], ['EUR', 'Avro'], ['GBP', 'Sterlin']]
    .map(([kod, ad]) => {
      const blok = xml.match(new RegExp(`Kod="${kod}"[\\s\\S]*?</Currency>`))?.[0] ?? '';
      return { ad, alis: alan(blok, 'ForexBuying'), satis: alan(blok, 'ForexSelling') };
    })
    .filter((k) => k.satis);
  if (!liste.length) throw new Error('kur bulunamadı');
  return { liste, tarih: xml.match(/Tarih="([^"]+)"/)?.[1] ?? '' };
}

export const havaAl = ({ enlem, boylam }) =>
  guvenli(async () => {
    const veri = await (await getir(HAVA_URL.replace('ENLEM', enlem).replace('BOYLAM', boylam), ORTA)).json();
    if (!veri.current || !veri.daily?.time?.length) throw new Error('hava verisi eksik');
    return veri;
  });

export const haberAl = (bolum) =>
  guvenli(async () => haberCoz(await metinAl(TRT + HABER_BOLUMLERI[bolum].yol, KISA), bolum));

export const makaleAl = (yol) =>
  guvenli(async () => {
    if (!HABER_YOLU.test(yol)) throw new Error('geçersiz haber adresi');
    return makaleCoz(await metinAl(`${TRT}haber/${yol}`, ORTA));
  });

export const trendAl = () => guvenli(async () => trendCoz(await metinAl(TREND_URL, KISA)));

export const xAl = () => guvenli(async () => xCoz(await metinAl(X_URL, KISA)));

export const dovizAl = () => guvenli(async () => dovizCoz(await metinAl(DOVIZ_URL, ORTA)));

/** ay ve gun iki haneli metindir. */
export const tarihAl = (ay, gun) =>
  guvenli(async () => {
    const veri = await (await getir(`${TARIH_URL}${ay}/${gun}`, UZUN)).json();
    const olaylar = (veri.events ?? []).filter((o) => o.text && o.year);
    if (!olaylar.length) throw new Error('olay listesi boş');
    // Farklı dönemlerden seçmek için listeye eşit aralıklarla bak
    const adim = Math.max(1, Math.floor(olaylar.length / 10));
    return olaylar.filter((_, i) => i % adim === 0).slice(0, 10);
  });

export const altinAl = () =>
  guvenli(async () => {
    const veri = await (await getir('https://api.gold-api.com/price/XAU', ORTA)).json();
    if (!(veri.price > 0)) throw new Error('altın fiyatı yok');
    return veri.price; // ons başına dolar
  });

export const depremAl = () =>
  guvenli(async () => {
    const gun = (fark) => new Date(Date.now() + fark * 86_400_000).toISOString().slice(0, 10);
    const url = `https://deprem.afad.gov.tr/apiv2/event/filter?start=${gun(-3)}&end=${gun(1)}&minmag=3&orderby=timedesc&limit=15`;
    const veri = await (await getir(url, KISA * 5)).json();
    if (!veri.length) throw new Error('deprem listesi boş');
    // AFAD zamanı UTC verir
    return veri.map((d) => ({
      zaman: new Date(`${d.date}Z`),
      buyukluk: d.magnitude,
      yer: d.district ? `${d.district}, ${d.province}` : d.location,
    }));
  });

export function tefrikaCoz(html) {
  const liste = [...html.replace(/<(sup|style)\b[\s\S]*?<\/\1>/g, '').matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)]
    .map((e) => temizle(e[1]))
    .filter(Boolean);
  if (!liste.length) throw new Error('hikâye metni boş');
  return liste;
}

export const tefrikaAl = (ad) =>
  guvenli(async () => {
    const url = `https://tr.wikisource.org/w/api.php?action=parse&format=json&formatversion=2&prop=text&redirects=1&page=${encodeURIComponent(ad)}`;
    const veri = await (await getir(url, UZUN * 24)).json();
    return tefrikaCoz(veri.parse?.text ?? '');
  });

export const rastgeleAl = () =>
  guvenli(async () => {
    const veri = await (await getir('https://tr.wikipedia.org/api/rest_v1/page/random/summary', 0)).json();
    if (!veri.extract) throw new Error('madde yok');
    return { baslik: veri.title, ozet: veri.extract };
  });
