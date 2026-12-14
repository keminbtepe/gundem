import { kulupIstegi } from './kulup.js';
export { Kulup } from './kulup.js';
import { futbol } from './futbol.js';
import { kilavuz, yardim, satir, ayarlar, ekranTercihi } from './rehber.js';
import { mini } from './mini.js';
import { sozSayfasi } from './soz.js';
import { kariyer } from './kariyer.js';
import { kitap, karisik } from './kitap.js';
import { kapisma } from './kapisma.js';
import { gunlukSayfasi, kimler, mesajSayfasi, yaz } from './kayit.js';
import { bilmece, fikra, hikaye, hoca, rastgele, sozcuk, surpriz, tefrika, yarisma } from './okuma.js';
import { asmaca, hafiza, iki048, mayin, onbes, sudoku, tahmin } from './oyunlar.js';
import { xoxSayfasi } from './xox.js';
import { girisDenetle } from './giris.js';
import {
  HABER_BOLUMLERI,
  altinAl,
  depremAl,
  dovizAl,
  haberAl,
  havaAl,
  makaleAl,
  tarihAl,
  trendAl,
  xAl,
} from './kaynaklar.js';
import { baglanti, kacis, kisalt, parcala, sayfa, zamanYaz } from './sayfa.js';

const ALINAMADI = '<div>Şu an alınamadı. Biraz sonra 5 tuşuyla yenileyin.</div>';
// Bir haber parçasında yaklaşık en fazla bu kadar harf gösterilir
const PARCA = 1500;

const DURUM = {
  0: 'Açık',
  1: 'Az bulutlu',
  2: 'Parçalı bulutlu',
  3: 'Kapalı',
  45: 'Sisli',
  48: 'Kırağılı sis',
  51: 'Hafif çisenti',
  53: 'Çisenti',
  55: 'Yoğun çisenti',
  56: 'Donan çisenti',
  57: 'Donan çisenti',
  61: 'Hafif yağmur',
  63: 'Yağmur',
  65: 'Kuvvetli yağmur',
  66: 'Donan yağmur',
  67: 'Donan yağmur',
  71: 'Hafif kar',
  73: 'Kar',
  75: 'Yoğun kar',
  77: 'Kar taneleri',
  80: 'Hafif sağanak',
  81: 'Sağanak',
  82: 'Kuvvetli sağanak',
  85: 'Kar sağanağı',
  86: 'Yoğun kar sağanağı',
  95: 'Gök gürültülü fırtına',
  96: 'Dolulu fırtına',
  99: 'Dolulu fırtına',
};
const durum = (kod) => DURUM[kod] ?? 'Bilinmiyor';
const derece = (sayi) => (Number.isFinite(sayi) ? `${Math.round(sayi)}°` : '-');

const gunAdi = new Intl.DateTimeFormat('tr-TR', { timeZone: 'UTC', weekday: 'long' });
const gunAy = new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'long' });

// Open-Meteo saati Türkiye saatiyle ve saat dilimi eki olmadan verir
const havaZamani = (hava) => zamanYaz(new Date(`${hava.current.time}+03:00`));
const simdi = () => zamanYaz(new Date());

const DIGER = ['/diger', 'Diğer'];
const OYUN = ['/oyun', 'Oyunlar'];
const OKUMA = ['/okuma', 'Hikâye ve fıkra'];
const liste = (satirlar) => satirlar.map(([tus, hedef, ad]) => baglanti(tus, hedef, ad)).join('');

/** Hava durumu gösterilecek yer; ortam ayarı yoksa Ankara. */
const konum = (env) => ({
  ad: env.SEHIR || 'Ankara',
  enlem: Number(env.ENLEM) || 39.93,
  boylam: Number(env.BOYLAM) || 32.86,
});

const ayYil = new Intl.DateTimeFormat('tr-TR', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const TARIH = /^\d{4}-\d{2}-\d{2}$/;

/** Hedef "YYYY-AA-GG" biçimindedir; boşsa ya da geçtiyse sayaç gösterilmez. */
export function geriSayim(hedef, simdi = Date.now()) {
  if (!TARIH.test(hedef ?? '')) return '';
  const kalan = Math.ceil((Date.parse(`${hedef}T00:00:00+03:00`) - simdi) / 86400000);
  if (!(kalan >= 0)) return '';
  return kalan === 0 ? 'Bugün!' : kalan + ' gün kaldı';
}

/** Hedefin bulunduğu ayı, hedef yoksa içinde bulunulan ayı gösterir. */
export function takvim(hedef, simdi = Date.now()) {
  const bugun = new Date(simdi + 3 * 3600000).toISOString().slice(0, 10);
  const gecerli = TARIH.test(hedef ?? '') && Boolean(Date.parse(hedef));
  const ay = (gecerli ? hedef : bugun).slice(0, 7);
  const [yil, sira] = ay.split('-').map(Number);
  const hucreler = Array((new Date(Date.UTC(yil, sira - 1, 1)).getUTCDay() + 6) % 7).fill('');
  const gunSayisi = new Date(Date.UTC(yil, sira, 0)).getUTCDate();
  for (let gun = 1; gun <= gunSayisi; gun++) {
    const tarih = `${ay}-${String(gun).padStart(2, '0')}`;
    const metin = tarih < bugun ? `<s>${gun}</s>` : gun;
    const renk = tarih === bugun ? '#ffdd00' : tarih === hedef ? '#a5e7db' : '';
    hucreler.push(renk ? `<b style="display:block;background:${renk}">${metin}</b>` : metin);
  }
  const satirlar = [];
  while (hucreler.length) {
    satirlar.push(
      '<tr>' +
        hucreler
          .splice(0, 7)
          .map((g) => `<td>${g}</td>`)
          .join('') +
        '</tr>',
    );
  }
  const kalan = geriSayim(hedef, simdi);
  return {
    baslik: ayYil.format(new Date(Date.UTC(yil, sira - 1, 1))),
    icerik: `<div>Bugün ${gunAy.format(new Date(simdi))}${kalan && `<br><b>${kalan}</b>`}</div>
<table width="100%" cellpadding="0" cellspacing="0" style="font-size:13px;line-height:2;text-align:center">
<tr><th>Pt</th><th>Sa</th><th>Ça</th><th>Pe</th><th>Cu</th><th>Ct</th><th>Pa</th></tr>
${satirlar.join('')}</table>${gecerli ? `<div>Hedef <b>${gunAy.format(new Date(`${hedef}T12:00:00+03:00`))}</b></div>` : ''}`,
  };
}

// Yalnız ölçümü sakla. Kullanıcı sayfaları ve çerezler önbelleğe girmez.
async function acilisHavasi(yer, url, ctx) {
  const depo = globalThis.caches?.default;
  const anahtar = new URL('/.hava/' + yer.enlem + '/' + yer.boylam, url);
  anahtar.protocol = 'https:';
  const gecerli = (veri) =>
    Number.isFinite(veri?.current?.temperature_2m) &&
    Number.isFinite(Date.parse(veri.current.time + '+03:00'));

  async function yenile() {
    const hava = await havaAl(yer);
    if (!gecerli(hava)) {
      console.warn('gundem:hava-kaynak');
      return null;
    }
    if (depo && ctx) {
      const yanit = Response.json({ current: hava.current, kayit: Date.now() }, {
        headers: { 'cache-control': 'public, max-age=21600' },
      });
      ctx.waitUntil(depo.put(anahtar.href, yanit).catch(() => console.warn('gundem:hava-yazma')));
    }
    return hava;
  }

  async function oku() {
    if (depo) {
      try {
        const eski = await (await depo.match(anahtar.href))?.json();
        if (gecerli(eski) && Date.now() - eski.kayit < 21600000) {
          if (ctx && Date.now() - eski.kayit >= 900000) ctx.waitUntil(yenile());
          return eski;
        }
      } catch {
        console.warn('gundem:hava-okuma');
      }
    }
    return yenile();
  }

  const is = oku().catch(() => null);
  ctx?.waitUntil(is);
  let zamanlayici;
  const sure = new Promise((bitir) => {
    zamanlayici = setTimeout(() => {
      console.warn('gundem:hava-zaman-asimi');
      bitir(null);
    }, 1000);
  });
  return Promise.race([is, sure]).finally(() => clearTimeout(zamanlayici));
}

async function anaSayfa(soru, { env, url, ctx, misafir }) {
  if (misafir) {
    return {
      baslik: 'Oyun menüsü',
      icerik: liste([
        ['1', '/gundem', 'Haberler'], ['2', '/futbol', 'Futbol'], ['3', '/kulup', 'Kulüp'],
        ['4', '/oyun', 'Oyunlar'], ['5', '/okuma', 'Oku ve eğlen'],
        ['6', '/kilavuz', 'Nasıl oynanır?'], ['#', '/ayar', 'Ayarlar'],
      ]),
      yenile: false,
    };
  }
  const yer = konum(env);
  const hava = await acilisHavasi(yer, url, ctx);
  const sayac = geriSayim(env.HEDEF);
  const ozet = hava
    ? `<b>${kacis(yer.ad)} ${derece(hava.current.temperature_2m)}C</b> ${durum(hava.current.weather_code)}<br><small>${kacis(havaZamani(hava))}</small>`
    : 'Hava durumu · Tekrar dene';
  const menu = liste([
    ['1', '/gundem', 'Haberler'],
    ['2', '/futbol', 'Futbol'],
    ['3', '/kulup', 'Kulüp'],
    ['4', '/mesaj', 'Mesajlar'],
    ['5', '/oyun', 'Oyunlar'],
    ['6', '/album', 'Fotoğraflar'],
    ['7', '/videolar', 'Videolar'],
    ['8', '/okuma', 'Oku ve eğlen'],
    ['9', '/diger', 'Diğer'],
    ['*', '/sikildim', 'Canım sıkıldı'],
    ['#', '/ayar', 'Ayarlar'],
  ]);
  return {
    baslik: 'Gündem',
    // Ana sayfada 5 tuşu Oyunlar içindir.
    yenile: false,
    icerik: `<div><a href="/hava">${ozet}</a></div>${baglanti('0','/takvim',sayac || 'Takvim')}${menu}${satir('/kilavuz','Nasıl oynanır?')}${satir('/gunluk','Günlük')}${satir('/trend','Arananlar')}`,
  };
}

async function havaSayfasi(soru, { env }) {
  const yer = konum(env);
  const hava = await havaAl(yer);
  if (!hava) return { baslik: `${yer.ad} hava`, icerik: ALINAMADI };

  const { current, daily: gunler } = hava;
  const gunSatiri = (tarih, i) => {
    const ad = i === 0 ? 'Bugün' : i === 1 ? 'Yarın' : gunAdi.format(new Date(tarih));
    const yagis = gunler.precipitation_probability_max[i];
    return `<div><h2>${ad}: ${durum(gunler.weather_code[i])}</h2>
<p>Gündüz ${derece(gunler.temperature_2m_max[i])}, gece ${derece(gunler.temperature_2m_min[i])}</p>
<p>Yağış ihtimali %${Number.isFinite(yagis) ? yagis : '-'}</p></div>`;
  };

  const icerik = `<div><span class="d">${derece(current.temperature_2m)}C</span>
<p>${durum(current.weather_code)}</p>
<p>Hissedilen ${derece(current.apparent_temperature)}, rüzgâr ${Math.round(current.wind_speed_10m)} km/sa</p></div>
${gunler.time.map(gunSatiri).join('\n')}`;
  return { baslik: `${yer.ad} hava`, icerik, zaman: havaZamani(hava) };
}

async function haberListesi(bolum) {
  const { ad } = HABER_BOLUMLERI[bolum];
  const geri = bolum === 'gundem' ? undefined : ['/gundem', 'Haberler'];
  const haber = await haberAl(bolum);
  // Diğer bölümlere geçiş bağlantıları listenin üstünde durur
  const bolumler = Object.entries(HABER_BOLUMLERI)
    .filter(([k]) => k !== bolum && k !== 'spor')
    .map(([k, v]) => `<a href="/${k}">${v.ad}</a>`)
    .join(' | ');
  const ust =
    bolum === 'spor'
      ? '<div>TRT Haber</div>'
      : (bolum === 'gundem' ? baglanti('1', '/spor', 'Spor haberleri') : '') +
        `<div>Diğer haberler: ${bolumler}</div>`;
  if (!haber) return { baslik: ad, icerik: `${ust}\n${ALINAMADI}`, geri };

  const liste = haber.liste
    .map((h, i) => {
      const baslik = h.yol
        ? `<a href="/oku?b=${bolum}&amp;i=${i}&amp;h=${kacis(encodeURIComponent(h.yol))}">${kacis(h.baslik)}</a>`
        : kacis(h.baslik);
      return `<div><h2><a name="h${i}"></a>${baslik}</h2><p>${kacis(kisalt(h.ozet, 400))}</p></div>`;
    })
    .join('\n');
  return { baslik: ad, icerik: `${ust}\n${liste}`, zaman: haber.zaman ? zamanYaz(haber.zaman) : '', geri };
}

async function haberOku(soru) {
  const bolum = Object.hasOwn(HABER_BOLUMLERI, soru.get('b') ?? '') ? soru.get('b') : 'gundem';
  // Listede kalınan habere dönülür
  const i = soru.get('i');
  const sira = /^\d{1,2}$/.test(i ?? '') ? i : '';
  const geri = [`/${bolum}${sira && `#h${sira}`}`, 'Haber listesi'];
  const yol = soru.get('h') ?? '';
  const makale = await makaleAl(yol);
  if (!makale) return { baslik: 'Haber', icerik: ALINAMADI, geri };

  const parcalar = parcala(makale.paragraflar, PARCA);
  const n = Math.min(Math.max(Number.parseInt(soru.get('s') ?? '1', 10) || 1, 1), parcalar.length);
  const bolumAdresi = (s) => `/oku?b=${bolum}&i=${sira}&h=${encodeURIComponent(yol)}&s=${s}`;
  const sonraki =
    (n < parcalar.length ? baglanti('6', bolumAdresi(n + 1), 'Devamı') : '') +
    (n > 1 ? baglanti('4', bolumAdresi(n - 1), 'Önceki bölüm') : '');
  const icerik = `<div><h2>${kacis(makale.baslik)}</h2>
${parcalar.length > 1 ? `<p class="k">Bölüm ${n}/${parcalar.length}</p>` : ''}
${parcalar[n - 1].map((p) => `<p>${kacis(p)}</p>`).join('\n')}</div>
${sonraki}`;
  return { baslik: 'Haber', icerik, geri };
}

async function trendSayfasi() {
  const trend = await trendAl();
  if (!trend) return { baslik: 'En çok arananlar', icerik: ALINAMADI };

  const icerik = trend.liste
    .map(
      (t, i) => `<div><h2>${i + 1}. ${kacis(t.konu)}</h2>
${t.haber ? `<p>${kacis(kisalt(t.haber, 160))}</p>` : ''}
${t.arama ? `<p class="k">${kacis(t.arama)} arama</p>` : ''}</div>`,
    )
    .join('\n');
  return {
    baslik: 'En çok arananlar',
    icerik: `<div class="k">Türkiye’de Google’da bugün en çok aranan konular</div>\n${icerik}`,
    zaman: trend.zaman ? zamanYaz(trend.zaman) : '',
  };
}

async function xSayfasi() {
  const liste = await xAl();
  if (!liste) return { baslik: 'X’te konuşulanlar', icerik: ALINAMADI };
  const icerik = liste.map((konu, i) => `<div>${i + 1}. <b>${kacis(konu)}</b></div>`).join('\n');
  return { baslik: 'X’te konuşulanlar', icerik, zaman: simdi() };
}

async function dovizSayfasi() {
  const [doviz, ons] = await Promise.all([dovizAl(), altinAl()]);
  if (!doviz) return { baslik: 'Döviz ve altın', icerik: ALINAMADI, geri: DIGER };
  const tl = (s) => Number(s).toFixed(2).replace('.', ',');
  const kurlar = doviz.liste
    .map((k) => `<div><h2>${k.ad}: ${tl(k.satis)} TL</h2><p class="k">Alış ${tl(k.alis)}</p></div>`)
    .join('\n');
  const usd = doviz.liste.find((k) => k.ad === 'Dolar');
  const altin =
    ons && usd
      ? `<div><h2>Gram altın: ${tl((ons / 31.1035) * usd.satis)} TL</h2><p class="k">Ons fiyatından hesaplandı, kuyumcuda farklıdır.</p></div>`
      : '';
  return {
    baslik: 'Döviz ve altın',
    geri: DIGER,
    icerik: `${kurlar}\n${altin}\n<div class="k">Merkez Bankası, ${kacis(doviz.tarih)}</div>`,
  };
}

async function depremSayfasi() {
  const depremler = await depremAl();
  const icerik = depremler
    ? depremler
        .map((d) => `<div><b>${kacis(d.buyukluk)}</b> ${kacis(d.yer)}<p class="k">${zamanYaz(d.zaman)}</p></div>`)
        .join('\n')
    : ALINAMADI;
  return { baslik: 'Son depremler', icerik, geri: DIGER };
}

async function tarihSayfasi(q) {
  const tarih = new Date(Date.now() + 10800000);
  const bugun = Date.UTC(2024, tarih.getUTCMonth(), tarih.getUTCDate());
  const n = /^\d{1,3}$/.test(q.get('n')) ? Number(q.get('n')) % 366 : (bugun - Date.UTC(2024, 0, 1)) / 86400000;
  const sec = new Date(Date.UTC(2024, 0, 1 + n));
  const [ay, gun] = sec.toISOString().slice(5, 10).split('-');
  const olaylar = await tarihAl(ay, gun);
  const geri = OKUMA;
  const gezin = (b) =>
    baglanti(4, '/tarih?n=' + ((n + 365) % 366), 'Dün') +
    baglanti(6, '/tarih?n=' + ((n + 1) % 366), 'Ertesi gün') +
    baglanti(1, '/tarih?n=' + Math.floor(Math.random() * 366), 'Rastgele gün') +
    baglanti(2, '/tarih?n=' + n + (b ? '' : '&test=1'), b ? 'Olayları oku' : 'Hangi yıl?');
  const test = q.has('test');
  if (!olaylar) return { baslik: 'Tarih', icerik: ALINAMADI + gezin(test), geri };
  const icerik = olaylar
    .map((o, i) => {
      const acik = !test || String(i) === q.get('ac');
      const yil = acik
        ? '<b>' + kacis(o.year) + '</b>'
        : '<a href="/tarih?n=' + n + '&amp;test=1&amp;ac=' + i + '#z' + i + '">Yılı gör</a>';
      return '<div id="z' + i + '">' + yil + ' ' + kacis(kisalt(o.text, 260)) + '</div>';
    })
    .join('');
  return {
    baslik: gunAy.format(sec) + ' · Tarih',
    icerik: gezin(test) + icerik + '<div class="k">Kaynak · Vikipedi, CC BY-SA</div>',
    geri,
  };
}

const menuSayfasi = (baslik, satirlar) => () => ({ baslik, icerik: liste(satirlar), yenile: false });

const oyunMenusu = menuSayfasi('Oyunlar', [
  ['5', '/mini', 'Mini oyunlar'],
  ['1', '/sudoku', 'Sudoku (sayı bulmaca)'],
  ['2', '/asmaca', 'Adam asmaca (kelime bul)'],
  ['3', '/xox', 'XOX (üçü yan yana)'],
  ['4', '/mayin', 'Gizli kareler'],
  ['6', '/2048', '2048 (sayı birleştir)'],
  ['7', '/onbes', '15 taş (sıraya diz)'],
  ['8', '/hafiza', 'Hafıza (eşini bul)'],
  ['9', '/tahmin', 'Sayı tahmin'],
  ['*', '/yarisma', 'Bilgi yarışması'],
]);

const okumaMenusu = menuSayfasi('Hikâye ve fıkra', [
  ['5', '/sikildim', 'Canım sıkıldı'],
  ['9', '/kitap', 'Okuma merkezi'],
  ['1', '/tefrika', 'Ömer Seyfettin hikâyeleri'],
  ['2', '/hikaye', 'Sonunu sen seç'],
  ['3', '/hoca', 'Nasreddin Hoca'],
  ['4', '/fikra', 'Fıkra'],
  ['6', '/bilmece', 'Bilmece'],
  ['7', '/rastgele', 'Ansiklopediden bilgi'],
  ['8', '/tarih', 'Tarihte bugün'],
]);

const digerMenusu = menuSayfasi('Diğer', [
  ['1', '/surpriz', 'Günün sürprizi'],
  ['2', '/x', 'X’te konuşulanlar'],
  ['3', '/kultur', 'Kültür sanat haberleri'],
  ['4', '/ekonomi', 'Ekonomi haberleri'],
  ['6', '/doviz', 'Döviz ve altın'],
  ['7', '/deprem', 'Son depremler'],
  ['8', '/sozcuk', 'İngilizce kelime öğren'],
  ['9', '/rehber', 'Nasıl kullanılır?'],
]);

function rehber() {
  const satirlar = [
    ['Yön tuşları', 'Bağlantılar arasında gezer, onay tuşu açar'],
    ['0', 'Ana sayfa. Ana sayfada takvimi açar.'],
    ['5', 'Sayfayı yeniler, yeni haber ve mesajları getirir. Ana sayfada Oyunlar.'],
    ['#', 'Geri döner (ana sayfada ayarları açar)'],
    ['< Geri', 'Her sayfanın en üstünde de vardır'],
    ['*', 'Yeni oyun; ana sayfada rastgele içerik'],
    ['Oyunlar', 'Çıkıp dönünce kaldığın yerden devam eder'],
    ['Albüm', '1 büyütür ve küçültür, 6 sonraki, 4 önceki'],
    ['1 - 9', 'Bağlantının başında yazan numara'],
    ['Haber', 'Başlığı seçince tamamı açılır, 6 devamını gösterir'],
    ['Sudoku', 'Noktayı seç, sonra sayının tuşuna bas'],
    ['XOX', '1-9 karelerdir'],
    ['2048 ve 15 taş', '2 yukarı, 4 sola, 6 sağa, 8 aşağı'],
    ['Mesajlaşma', '1 ile yaz. Adını seç, mesajını yaz ve Gönder’e bas. 5 ile mesajları yenile.'],
    ['Günlük', 'Gününü yaz, sonra okuyabilirsin'],
  ]
    .map(([tus, is]) => `<div><b>${kacis(tus)}</b>: ${is}</div>`)
    .join('\n');
  const not =
    '<div class="k">Tuşlar çalışmazsa telefonunuz kısayolu desteklemiyordur; yön tuşlarıyla seçin.</div>';
  return { baslik: 'Nasıl kullanılır?', icerik: `${satirlar}\n${not}`, yenile: false };
}

const fotoIstegi = (env, url, n) => env.FOTO.fetch(new Request(new URL(`/${n}.jpg`, url)));

// Albüm ve JPEG istekleri aynı giriş denetiminden geçer.
async function album(soru, { env, url }) {
  const baslik = 'Albüm';
  let n = Math.max(Number.parseInt(soru.get('f') ?? '1', 10) || 1, 1);
  const varMi = async (i) => Boolean(env.FOTO) && (await fotoIstegi(env, url, i)).ok;
  // Olmayan numara ilk fotoğrafa döner.
  if (n > 1 && !(await varMi(n))) n = 1;
  if (!(await varMi(n))) return { baslik, icerik: '<div>Albümde fotoğraf yok.</div>', yenile: false };

  const buyuk = soru.get('b') === '1';
  const ek = buyuk ? '&b=1' : '';
  const gecis =
    baglanti('1', buyuk ? `/album?f=${n}` : `/album?f=${n}&b=1`, buyuk ? 'Küçült' : 'Büyüt') +
    ((await varMi(n + 1)) ? baglanti('6', `/album?f=${n + 1}${ek}`, 'Sonraki') : '') +
    (n > 1 ? baglanti('4', `/album?f=${n - 1}${ek}`, 'Önceki') : '');
  // Her yayında adres değişir; tarayıcı önceden sakladığı resmi göstermez.
  const surum = env.CF_VERSION_METADATA?.id;
  const adres = `/foto?f=${n}${ek}${surum ? '&s=' + surum.slice(0, 8) : ''}`;
  const resim = `<img src="${kacis(adres)}" alt="Fotoğraf ${n}"${buyuk ? ' style="max-width:none"' : ''}>`;
  return {
    baslik,
    icerik: `${resim}${baglanti('2', adres, 'Resmi aç')}${gecis}`,
    yenile: false,
    ...(buyuk && { geri: [`/album?f=${n}`, 'Küçük hali'] }),
  };
}

async function fotoVer(soru, env, url) {
  const n = Number.parseInt(soru.get('f') ?? '', 10);
  if (!env.FOTO || !(n >= 1)) return new Response('Yok', { status: 404 });
  let foto = await fotoIstegi(env, url, soru.get('b') === '1' ? n : `mini/${n}`);
  if (foto.status === 404 && soru.get('b') !== '1') foto = await fotoIstegi(env, url, n);
  if (!foto.ok) return new Response('Yok', { status: 404 });
  return new Response(foto.body, {
    headers: {
      'content-type': 'image/jpeg',
      'cache-control': 'private, no-store',
      'x-robots-tag': 'noindex, nofollow',
    },
  });
}

const denemeVideolari = {
  '3gp': { ad: 'ekran.3gp', tip: 'video/3gpp' },
  mp4: { ad: 'ekran.mp4', tip: 'video/mp4' },
};

function videolar() {
  return {
    baslik: 'Videolar',
    icerik: '<div>4 saniyelik renk ve ses denemesi. İndirip telefonun video oynatıcısından aç.</div>' +
      baglanti('1', '/video-indir?tur=3gp', '3GP indir (50 KB)') +
      baglanti('2', '/video-indir?tur=mp4', 'MP4 indir (29 KB)'),
    yenile: false,
  };
}

async function videoIndir(istek, env, url) {
  const tur = url.searchParams.get('tur');
  if (!env.FOTO || !Object.hasOwn(denemeVideolari, tur))
    return new Response('Video bulunamadı.', { status: 404 });

  const { ad, tip } = denemeVideolari[tur];
  const video = await env.FOTO.fetch(new Request(new URL('/deneme/' + ad, url), { method: istek.method }));
  if (!video.ok) return new Response('Video bulunamadı.', { status: 404 });

  const headers = new Headers({
    'content-type': tip,
    'content-disposition': 'attachment; filename="' + ad + '"',
    'cache-control': 'private, no-store',
    'x-robots-tag': 'noindex, nofollow',
  });
  const boyut = video.headers.get('content-length');
  if (boyut) headers.set('content-length', boyut);
  return new Response(video.body, { headers });
}

const altinda = (geri, ciz) => async (soru, ortam) => ({ geri, ...(await ciz(soru, ortam)) });
/**
 * Adres boşsa çerezdeki son durumdan devam eder, böylece ana sayfaya dönünce
 * oyun kaybolmaz. "onay" parametresi silmeden önce sorar.
 */
const kayitli = (ciz) => async (soru, ortam) => {
  const yol = ortam.url.pathname;
  if (soru.has('onay')) {
    return {
      baslik: 'Emin misin?',
      icerik: `<div>Bu oyun silinip yenisi açılsın mı?</div>\n${baglanti('1', `${yol}?yeni=1`, 'Evet')}${baglanti('2', yol, 'Hayır')}`,
      yenile: false,
    };
  }
  let istenen = soru;
  if (![...soru].length) {
    const kayit = ortam.istek.headers.get('cookie')?.match(/(?:^|;\s*)oyun=([^;]*)/)?.[1];
    if (kayit) {
      try {
        istenen = new URLSearchParams(decodeURIComponent(kayit));
      } catch {
        // bozuk kayıt yok sayılır
      }
    }
  }
  const veri = await ciz(istenen, ortam);
  if (veri.durum) {
    veri.cerez = `oyun=${encodeURIComponent(veri.durum)}; Path=${yol}; Max-Age=2592000; SameSite=Lax`;
  }
  return veri;
};

const oyun = (ciz) => altinda(OYUN, kayitli(ciz));
const oku = (ciz) => altinda(OKUMA, ciz);

const SAYFALAR = {
  '/': anaSayfa,
  '/menu': anaSayfa,
  '/hafif': anaSayfa,
  '/takvim': (soru, { env }) => takvim(env.HEDEF),
  '/hava': havaSayfasi,
  ...Object.fromEntries(Object.keys(HABER_BOLUMLERI).map((b) => [`/${b}`, () => haberListesi(b)])),
  '/oku': haberOku,
  '/trend': trendSayfasi,
  '/x': altinda(DIGER, xSayfasi),
  '/doviz': dovizSayfasi,
  '/deprem': depremSayfasi,
  '/surpriz': altinda(DIGER, surpriz),
  '/sozcuk': altinda(DIGER, sozcuk),
  '/diger': digerMenusu,
  '/rehber': rehber,
  '/oyun': oyunMenusu,
  '/soz': sozSayfasi,
  '/kapisma': kapisma,
  '/kilavuz': kilavuz,
  '/futbol': futbol,
  '/ayar': ayarlar,
  '/yenilik': () => ({
    baslik: 'Yenilikler',
    icerik:
      '<div>14 Aralık 2026<p>Tüm sayfalar artık sade görünümde açılıyor.</p></div>' +
      '<div>13 Aralık 2026<p>Arkadaş odaları, turnuvalar, grup panosu, futbol takibi, mini oyunlar ve oyun rehberi eklendi.</p></div>' +
      satir('/kilavuz', 'Kuralları oku'),
  }),
  '/son': (q, { istek }) => {
    const secim = q.get('kayit');
    const acik = secim === '1' || (secim !== '0' && gecmisAcik(istek));
    const adlar = acik ? sonListe(istek) : [];
    return {
      baslik: 'Son açılanlar',
      icerik: acik
        ? adlar.map((k) => satir('/' + k, bolumler[k])).join('') + satir('/son?kayit=0', 'Geçmişi sil ve kapat')
        : satir('/son?kayit=1', 'Bu telefonda geçmişi aç'),
      yenile: false,
      cerez: secim === '1' ? 'son=acik; Path=/; Max-Age=2592000; SameSite=Lax'
        : secim === '0' ? 'son=; Path=/; Max-Age=0; SameSite=Lax' : undefined,
    };
  },
  '/sikildim': karisik,
  '/kitap': kitap,
  '/mini': mini,
  '/kariyer': kariyer,
  '/sudoku': altinda(OYUN, sudoku),
  '/asmaca': oyun(asmaca),
  '/xox': oyun(xoxSayfasi),
  '/mayin': oyun(mayin),
  '/2048': oyun(iki048),
  '/onbes': oyun(onbes),
  '/hafiza': oyun(hafiza),
  '/tahmin': oyun(tahmin),
  '/yarisma': oyun(yarisma),
  '/okuma': okumaMenusu,
  '/tefrika': oku(kayitli(tefrika)),
  '/hikaye': oku(hikaye),
  '/hoca': oku(hoca),
  '/fikra': oku(fikra),
  '/bilmece': oku(bilmece),
  '/rastgele': oku(rastgele),
  '/tarih': tarihSayfasi,
  '/mesaj': mesajSayfasi,
  '/gunluk': gunlukSayfasi,
  '/album': album,
  '/videolar': videolar,
};

const bolumler = {
  ...Object.fromEntries(Object.entries(yardim).map(([k, v]) => [k, v[0]])),
  oyun: 'Oyunlar',
  soz: 'TABU',
  kulup: 'Kulüp',
  futbol: 'Futbol',
  mini: 'Mini oyunlar',
  kariyer: 'Kariyerler',
  kitap: 'Okuma merkezi',
  gundem: 'Haberler',
  okuma: 'Okuma',
  spor: 'Spor',
};
const gecmisAcik = (istek) => /(?:^|;\s*)son=acik(?:,|;|$)/.test(istek.headers.get('cookie') || '');
const sonListe = (istek) =>
  (istek.headers.get('cookie')?.match(/(?:^|;\s*)son=([a-z0-9,]+)/)?.[1] || '')
    .split(',')
    .filter((k) => Object.hasOwn(bolumler, k))
    .slice(0, 6);

const BASLIKLAR = {
  'content-type': 'text/html; charset=utf-8',
  'cache-control': 'private, no-store',
  'x-robots-tag': 'noindex, nofollow',
  'referrer-policy': 'same-origin',
};

const YAZILABILIR = { '/mesaj': 'mesaj', '/gunluk': 'gunluk' };

export default {
  async fetch(istek, env, ctx) {
    const iz = { asama: 'giris' };
    try {
      const yanit = await yanitla(istek, env, ctx, iz);
      if (yanit.status >= 500 || yanit.status === 429) {
        console.warn('gundem:' + iz.asama, yanit.status);
      }
      return yanit;
    } catch {
      // Kod, çerez, tam adres, form verisi veya hata metni kayda girmez.
      console.error('gundem:' + iz.asama);
      return new Response(
        '<html><body>Sayfa acilamadi. <a href="/menu">Menu</a></body></html>',
        { status: 503, headers: BASLIKLAR },
      );
    }
  },
};

async function yanitla(istek, env, ctx, iz) {
  const rol = {};
  const red = await girisDenetle(istek, env, rol);
  if (red) return red;

  const url = new URL(istek.url);
  const yol = url.pathname.replace(/(.)\/+$/, '$1');

  const ekran = ekranTercihi(istek);
  iz.asama = yol === '/kulup' ? 'kulup' : yol === '/foto' ? 'foto' : 'sayfa';
  if (yol === '/kulup' && ['GET', 'POST', 'HEAD'].includes(istek.method)) {
    const v = await kulupIstegi(istek, env).catch(() => {
      console.warn('gundem:kulup-servis');
      return { hata: 'Kulübe ulaşılamadı. Biraz sonra tekrar dene.' };
    });
    if (v.don)
      return new Response(null, { status: 303, headers: { location: v.don, 'cache-control': 'no-store' } });
    const h = new Headers(BASLIKLAR);
    if (v.cerez) h.set('set-cookie', v.cerez);
    const veri = v.hata
      ? {
          baslik: 'Kulüp',
          icerik:
            '<div>' +
            kacis(v.hata) +
            '</div>' +
            satir('/kulup?s=ben', 'Oyunlarım') +
            satir('/kulup', 'Kulübe dön'),
          yenile: false,
        }
      : v;
    return new Response(sayfa({ ...veri, adres: url, ekran, ...rol }), { headers: h });
  }
  if (istek.method === 'POST' && Object.hasOwn(YAZILABILIR, yol) && env.KAYIT) {
    const kaynak = istek.headers.get('origin');
    if (kaynak && kaynak !== url.origin) {
      const icerik = '<div>Yazı gönderilemedi. Sayfayı yenileyip tekrar deneyin.</div>';
      const red = sayfa({ baslik: 'Gönderilemedi', adres: url, icerik, geri: [yol, 'Geri dön'], yenile: false });
      return new Response(red, { status: 403, headers: BASLIKLAR });
    }
    const form = await istek.formData().catch(() => null);
    const adlar = kimler(env);
    const oldu = await yaz(env.KAYIT, YAZILABILIR[yol], form, adlar);
    // Yenilemede aynı yazı iki kez gitmesin diye yönlendirilir
    const basliklar = new Headers({ location: `${yol}?ok=${oldu ? 1 : 0}` });
    const kim = adlar.indexOf(form?.get('kim'));
    if (kim >= 0) {
      basliklar.set('set-cookie', `kim=${kim}; Path=/; Max-Age=2592000; SameSite=Lax`);
    }
    return new Response(null, { status: 303, headers: basliklar });
  }
  if (istek.method !== 'GET' && istek.method !== 'HEAD') {
    return new Response('Desteklenmiyor', { status: 405, headers: { allow: 'GET, HEAD' } });
  }
  if (yol === '/foto') return fotoVer(url.searchParams, env, url);
  if (yol === '/video-indir') return videoIndir(istek, env, url);

  const bul = Object.hasOwn(SAYFALAR, yol) ? SAYFALAR[yol] : null;
  if (bul === anaSayfa) iz.asama = 'ana-menu';
  const veri = bul
    ? await bul(url.searchParams, { env, url, istek, ctx, ...rol })
    : { baslik: 'Sayfa yok', icerik: '<div>Bu adreste sayfa yok.</div>', yenile: false };

  const basliklar = new Headers(BASLIKLAR);
  if (veri.cerez) basliklar.set('set-cookie', veri.cerez);
  const k = yol.slice(1);
  if (Object.hasOwn(yardim, k)) {
    veri.icerik =
      '<div class="k">' +
      yardim[k][1] +
      ' <a href="/kilavuz?k=' +
      k +
      '">Nasıl oynanır?</a></div>' +
      veri.icerik;
  }
  if (yol === '/oyun')
    veri.icerik =
      satir('/soz', 'TABU') +
      satir('/kariyer', 'Kariyer oyunları') +
      satir('/kulup', 'Arkadaşlarla oyna') +
      satir('/kapisma', 'Kodlu kapışma') +
      veri.icerik +
      satir('/kilavuz', 'Nasıl oynanır?');
  if (yol === '/kapisma') veri.icerik = satir('/kulup', 'Kulübe gir') + satir('/futbol', 'Futbol') + veri.icerik;
  if (yol === '/ayar') veri.icerik = satir('/kulup?s=profil', 'Oyuncu profilim') + veri.icerik;
  if (gecmisAcik(istek) && !veri.cerez && Object.hasOwn(bolumler, k) && sonListe(istek)[0] !== k) {
    const son = [k, ...sonListe(istek).filter((x) => x !== k)].slice(0, 6);
    basliklar.append('set-cookie', 'son=acik,' + son.join(',') + '; Path=/; Max-Age=2592000; SameSite=Lax');
  }
  if (ekran[2] === '1') veri.icerik = veri.icerik.replace(/<img [^>]+>/g, '');
  return new Response(sayfa({ ...rol, ekran, ...veri, adres: url, surum: env.CF_VERSION_METADATA?.timestamp }), {
    status: bul ? 200 : 404,
    headers: basliklar,
  });
}
