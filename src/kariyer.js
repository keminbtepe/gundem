import { baglanti as b, kacis as e } from './sayfa.js';
import { satir } from './rehber.js';
import { uretec, yeniTohum } from './ortak.js';

const oyun = {
  teknik: [
    'Menajer',
    '10 haftada 20 puan topla. Kadroyu geliştir, bir taktik seçip maça çık. Galibiyet 3, beraberlik 1 puan.',
    'Kadro',
    'Transfer yap',
    'Antrenman',
    'Maça çık',
  ],
  golcu: [
    'Futbolcu',
    '10 maçta 8 gol at. Şut çalış, formunu koru. Başarı yeni kulüp ve milli takım teklifleri getirir.',
    'Şut',
    'Özel hoca',
    'Şut çalış',
    'Maça çık',
  ],
  hayat: [
    'Hayat',
    'Eğitimle meslek edin, çalış ve ev ile araba al. 18 yaşında başlarsın. Her 4 tur bir yıl.',
    'Eğitim',
    'Kursa git',
    'Ders çalış',
    'Çalış',
  ],
  sirket: [
    'Şirket',
    'Sipariş topla. Çalışan alarak kapasiteyi büyüt. 5 şube aç.',
    'Çalışan',
    'İşe al',
    'Müşteri bul',
    'Sipariş teslim et',
  ],
  ciftlik: [
    'Çiftlik',
    'Tohum ek, ürününü topla, hayvan al. 10 hayvan ve 100 altına ulaş.',
    'Hayvan',
    'Hayvan al',
    'Tohum ek',
    'Hasat yap',
  ],
  ada: [
    'Ada',
    'Odun topla, barınağı 5. seviyeye getir. Haritanın 6 parçasıyla adayı keşfet.',
    'Barınak',
    'Barınak kur',
    'Odun topla',
    'Keşfe çık',
  ],
  dost: [
    'Sanal dost',
    'Minik kedinin açlığını gider, oynat ve dinlendir. 30 dostluk yıldızı biriktir.',
    'Oyuncak',
    'Oyuncak al',
    'Mama ver',
    'Oyna',
  ],
  kent: [
    'Şehir',
    'Ulaşım, eğitim ve mutluluğu birlikte büyüt. Mutluluğu 80’e çıkar.',
    'Ulaşım',
    'Otobüs al',
    'Okul aç',
    'Festival yap',
  ],
  dedektif: [
    'Dedektif',
    'Üç ifadeyi oku. Yalnız biri doğru. Kayıp eşyayı kimin aldığını bul. 10 vaka çöz.',
    'Vaka',
  ],
  lokanta: [
    'Lokanta',
    'Malzeme al, menüyü seç ve müşterilere servis yap. 5 şubeye ulaş.',
    'Aşçı',
    'Aşçı al',
    'Malzeme al',
    'Servis aç',
  ],
  galeri: [
    'Oto galerisi',
    'Araç al, bakımını yap, sat. 10 satış tamamla.',
    'Garaj',
    'Garajı büyüt',
    'Araç al',
    'Araç sat',
  ],
  masal: [
    'Gezgin',
    'Yeni yollar keşfet, bulduğun kristalleri taşı. 7 bölgeyi aç ve 25 kristal topla.',
    'Harita',
    'Harita al',
    'İz sür',
    'Yola çık',
  ],
};
const metin = (x) => '<div>' + e(x) + '</div>';
const takim = [
  'Kıyı FK',
  'Kavakspor',
  'Yelken FK',
  'Kuzey Yıldızı',
  'Köprüspor',
  'Göl FK',
  'Yayla SK',
  'Doruk SK',
  'Güney FK',
  'Meydan SK',
];
const karakter = ['Ece', 'Ali', 'Sena', 'Bora', 'Duru', 'Can', 'Oya', 'Mert', 'Melis', 'Yunus'];
const esya = [
  'anahtar',
  'not defteri',
  'kol saati',
  'mektup',
  'bilet',
  'pusula',
  'kupa',
  'tablo',
  'bisiklet',
  'keman',
];
export function vaka(n) {
  const isim = [karakter[n % 10], karakter[(n + 3) % 10], karakter[(n + 7) % 10]];
  const j = (n + Math.floor(n / 5)) % 3;
  const a = isim[j],
    b = isim[(j + 1) % 3],
    c = isim[(j + 2) % 3];
  const ifadeler = [
    [
      [a + ' aldı', a + ' almadı', b + ' almadı'],
      b,
      'İlk iki söz zıt. Son söz yanlış olduğuna göre ' + b + ' aldı.',
    ],
    [
      [a + ' almadı', b + ' aldı', b + ' almadı'],
      a,
      'Son iki sözden biri doğru. İlk söz yanlış, yani ' + a + ' aldı.',
    ],
    [
      [c + ' aldı', c + ' aldı', a + ' almadı'],
      b,
      'Aynı şeyi söyleyen iki kişi de yanılıyor. Ne ' + c + ' ne ' + a + ' olabilir.',
    ],
    [
      [a + ' aldı', a + ' aldı', b + ' almadı'],
      c,
      'İki tanık aynı kişiyi suçladığı için ikisi de yanılıyor. Son tanık da ' + b + ' adlı kişiyi eliyor.',
    ],
    [[b + ' almadı', c + ' almadı', c + ' aldı'], b, 'Son iki söz birbirini dışlıyor. İlk söz yanlış olmalı.'],
  ];
  const [soz, dogru, neden] = ifadeler[Math.floor(n / 10) % 5];
  const yazi =
    'Kayıp ' + esya[n % 10] + '. ' + [a, b, c].map((ad, i) => ad + ' diyor ki “' + soz[i] + '.”').join(' ');
  return { isim, dogru, yazi, neden };
}
const sayilar = ['tohum', 'tur', 'para', 'enerji', 'seviye', 'stok', 'puan', 'bonus', 'mod', 'sezon', 'kupa'];
const kodla = (x) => sayilar.map((k) => x[k]).join('.');
function oku(kod) {
  const a = kod.split('.').map(Number);
  if (a.length !== sayilar.length || a.some((n) => !Number.isSafeInteger(n) || n < 0 || n > 9999999)) return null;
  return Object.fromEntries(sayilar.map((k, i) => [k, a[i]]));
}
const ilk = () => oku(yeniTohum() + '.0.30.6.1.0.0.0.0.1.0');
const meslek = (n) =>
  ['Stajyer', 'Teknisyen', 'Tasarımcı', 'Mühendis', 'Yönetici'][Math.min(4, Math.floor(n / 2))];
const bolge = ['Liman', 'Kıyı', 'Orman', 'Geçit', 'Vadi', 'Göl', 'Kule', 'Zirve'];
function hamle(t, x, h) {
  const rng = uretec(x.tohum + 17 * x.tur);
  const at = (n) => Math.floor(rng() * n);
  let mesaj = '';
  const harca = (n) => {
    if (x.para < n) return false;
    x.para -= n;
    return true;
  };
  const gelir = (n) => {
    x.para += n;
    return '+' + n + ' kazandın.';
  };
  if (t === 'dedektif') {
    const v = vaka(x.tohum + x.tur),
      iyi = v.isim[h - 1] === v.dogru;
    x.puan += Number(iyi);
    mesaj = (iyi ? 'Buldun! ' : 'Çözüm ' + v.dogru + '. ') + v.neden;
  } else if (h === 4) {
    x.enerji = 6;
    mesaj = 'Dinlendin. ' + gelir(4);
  } else if (h === 6 && ['teknik', 'golcu', 'lokanta'].includes(t)) {
    x.mod = (x.mod + 1) % 3;
    return 'Seçim değişti.';
  } else if (h === 6 && t === 'galeri') {
    if (x.bonus >= x.stok) return 'Bakım bekleyen araç yok.';
    if (!x.stok || !harca(4)) return 'Araç ve 4 altın gerek.';
    x.bonus = Math.min(x.stok, x.bonus + 1);
    mesaj = 'Bakım tamam.';
  } else if (h === 6 && t === 'hayat') {
    if (x.bonus >= 2 || !harca(x.bonus ? 180 : 60)) return 'Birikimin yetmedi.';
    mesaj = x.bonus++ ? 'Evi aldın!' : 'Arabayı aldın!';
  } else if ((h === 6 && t === 'sirket') || (h === 7 && t === 'lokanta')) {
    if (!harca(60)) return '60 altın gerek.';
    x.bonus++;
    mesaj = 'Yeni şube açıldı!';
  } else if (h === 7 && t === 'golcu' && x.puan >= 4 && x.bonus < 3) {
    x.bonus++;
    mesaj = 'İmzayı attın. ' + gelir(12);
  } else if (![1, 2, 3].includes(h)) return 'Yeniden seç.';
  else if (!x.enerji) return 'Enerji bitti. 4 ile dinlen.';
  else if (h === 1) {
    const bedel = 8 + 3 * x.seviye;
    if (!harca(bedel)) return 'Bütçe yetmedi. Dinlenip birikim yap.';
    x.seviye++;
    mesaj = oyun[t][2] + ' gelişti.';
  } else if (h === 2) {
    if (['galeri', 'lokanta', 'kent'].includes(t) && !harca(t === 'galeri' ? 12 : 5)) return 'Bütçe yetersiz.';
    if (t === 'hayat') {
      x.seviye++;
      mesaj = 'Yeni beceri edindin.';
    } else if (t === 'galeri') {
      x.stok++;
      mesaj = 'Araç geldi.';
    } else if (t === 'ada') {
      mesaj = gelir(5 + at(6));
      x.stok++;
    } else {
      x.stok += 2 + at(3);
      mesaj = 'Hazırlık tamam.';
    }
    x.enerji--;
  } else {
    if (!x.stok && ['ada', 'masal', 'dost', 'galeri'].includes(t)) return 'Önce 2 ile hazırlık yap.';
    x.enerji--;
    const guc = x.seviye,
      stok = x.stok;
    if (t === 'teknik' || t === 'golcu') {
      const rakip = takim[x.kupa],
        risk = x.mod;
      const atti = Math.min(6, Math.floor((at(9) + guc + Math.min(5, stok) + risk * 2) / (t === 'golcu' ? 7 : 5)));
      const yedi = at(2 + risk) + Math.min(2, Math.floor(x.sezon / 4));
      x.puan += t === 'golcu' ? atti : atti > yedi ? 3 : atti === yedi ? 1 : 0;
      x.stok = Math.max(0, stok - 2);
      x.kupa++;
      mesaj =
        rakip + ' · ' + (t === 'golcu' ? atti + ' gol attın. ' : atti + ' - ' + yedi + ' · ') + gelir(5 + atti);
      if (x.kupa === 10) {
        const iyi = x.puan >= (t === 'golcu' ? 8 : 20);
        mesaj +=
          ' Sezon ' +
          x.sezon +
          ' · ' +
          x.puan +
          (t === 'golcu' ? ' gol' : ' puan') +
          (iyi ? (t === 'golcu' ? ' · Milli davet!' : ' · Şampiyonsun!') : ' · Sezon bitti.');
        if (iyi) x.para += 25;
        x.puan = 0;
        x.kupa = 0;
        x.sezon++;
      }
    } else if (t === 'hayat') mesaj = meslek(guc) + ' · ' + gelir(3 + 2 * guc + at(4));
    else if (t === 'kent') {
      x.puan += Math.min(stok, guc) + 1;
      mesaj = 'Mutluluk arttı. ' + gelir(guc + 3);
    } else if (t === 'ada' || t === 'masal') {
      if (!stok) return 'Önce 2 ile malzeme bul.';
      x.stok--;
      x.puan += 1 + at(t === 'ada' ? 1 : 3);
      mesaj = bolge[Math.min(7, guc)] + ' · ' + gelir(5 + guc);
    } else if (t === 'dost') {
      if (!stok) return 'Önce mama ver.';
      x.stok--;
      x.puan += guc + 1;
      mesaj = 'Kedin mırıldıyor. ' + gelir(4);
    } else if (t === 'galeri') {
      if (!stok) return 'Önce araç al.';
      x.stok--;
      x.puan++;
      mesaj = gelir(13 + at(7) + guc + (x.bonus ? 8 : 0));
      x.bonus = Math.max(0, x.bonus - 1);
    } else {
      const adet = Math.min(stok, guc + x.bonus + 1);
      x.stok -= adet;
      mesaj =
        adet +
        ' teslim. ' +
        gelir(adet * (4 + at(4) + (t === 'lokanta' ? x.mod : 0)) + (t === 'ciftlik' ? guc : 0));
    }
  }
  x.tur++;
  const tamam = {
    hayat: x.bonus >= 2,
    sirket: x.bonus >= 5,
    ciftlik: x.seviye >= 10 && x.para >= 100,
    ada: x.puan >= 6 && x.seviye >= 5,
    dost: x.puan >= 30,
    kent: x.puan >= 80,
    dedektif: x.puan >= 10,
    lokanta: x.bonus >= 5,
    galeri: x.puan >= 10,
    masal: x.seviye >= 7 && x.puan >= 25,
  };
  if (t === 'hayat' && x.tur % 4 === 0) {
    const olay = at(4);
    if (olay === 0) {
      mesaj += ' Burs aldın. Eğitim +1.';
      x.seviye++;
    }
    if (olay === 1) {
      mesaj += ' Yeni bir iş teklifi. ' + gelir(10);
    }
    if (olay === 2) {
      mesaj += ' Arkadaşlarla piknik. Enerji doldu.';
      x.enerji = 6;
    }
    if (olay === 3 && x.para >= 5) {
      mesaj += ' Bisikletin bakımı 5 tuttu.';
      x.para -= 5;
    }
  }
  if (tamam[t]) mesaj += ' Hedef tamamlandı!';
  return mesaj;
}
export function kariyer(q, { istek }) {
  const t = q.get('t');
  if (!Object.hasOwn(oyun, t))
    return {
      baslik: 'Kariyerler',
      geri: ['/oyun', 'Oyunlar'],
      yenile: false,
      icerik:
        metin('Her oyun ayrı kaydedilir. Birini seç.') +
        Object.entries(oyun)
          .map(([k, v]) => satir('/kariyer?t=' + k, v[0]))
          .join(''),
    };
  const [baslik, kural, ad, ...eylem] = oyun[t],
    yol = '/kariyer?t=' + t;
  const say = (icerik, cerez) => ({ baslik, icerik, geri: ['/kariyer', 'Kariyerler'], yenile: false, cerez });
  const kayit = istek.headers
    .get('cookie')
    ?.split(';')
    .map((x) => x.trim())
    .find((x) => x.startsWith(t + '='))
    ?.slice(t.length + 1);
  if (!q.has('s')) {
    const varmi = kayit && oku(kayit);
    return say(
      metin(kural) +
        metin('Her hamlede kaydolur. Aynı telefonda bu menüden devam et.') +
        (varmi ? b(1, yol + '&s=' + kayit, 'Devam et') : '') +
        (varmi && !q.has('onay')
          ? b(2, yol + '&onay=1', 'Baştan başla')
          : b(varmi ? 2 : 1, yol + '&s=' + kodla(ilk()), varmi ? 'Kaydı sil ve başla' : 'Başla')),
    );
  }
  const x = oku(q.get('s')) || ilk();
  const sonuc = q.has('h') ? hamle(t, x, Number(q.get('h'))) : '';
  const sec = (n, ad) => b(n, yol + '&s=' + kodla(x) + '&h=' + n, ad);
  let html = sonuc ? metin(sonuc) : '';
  if (t === 'dedektif') {
    const v = vaka(x.tohum + x.tur);
    html +=
      metin('Çözülen ' + x.puan + ' · Yalnız biri doğru söylüyor.') +
      metin(v.yazi) +
      v.isim.map((isim, i) => sec(i + 1, isim)).join('');
  } else {
    const mac = t === 'teknik' || t === 'golcu';
    const stok =
      {
        dost: 'Mama',
        kent: 'Okul',
        sirket: 'Sipariş',
        ciftlik: 'Ekin',
        galeri: 'Araç',
        ada: 'Odun',
        lokanta: 'Malzeme',
        masal: 'İz',
      }[t] || 'Hazırlık';
    html += metin(
      mac
        ? 'Sezon ' + x.sezon + ' · Maç ' + (x.kupa + 1) + ' · ' + x.puan + (t === 'golcu' ? ' gol' : ' puan')
        : t === 'hayat'
          ? 18 + Math.floor(x.tur / 4) + ' yaş · ' + meslek(x.seviye)
          : 'Tur ' + x.tur + ' · Puan ' + x.puan,
    );
    if (t === 'teknik') html += metin('Rakip ' + takim[x.kupa]);
    if (t === 'ada' || t === 'masal')
      html += metin(bolge[Math.min(7, x.seviye)] + ' · ' + (t === 'ada' ? 'Parça ' : 'Kristal ') + x.puan);
    if (t === 'kent') html += metin('Mutluluk ' + x.puan);
    if (t === 'dost') html += metin('Dostluk ' + x.puan);
    if (t === 'galeri') html += metin('Satış ' + x.puan + ' · Bakımlı ' + x.bonus);
    html += metin(
      'Bütçe ' + x.para + ' · Enerji ' + x.enerji + '/6 · ' + ad + ' ' + x.seviye + ' · ' + stok + ' ' + x.stok,
    );
    html +=
      eylem.map((m, i) => sec(i + 1, m + (i === 0 ? ' (' + (8 + x.seviye * 3) + ')' : ''))).join('') +
      sec(4, 'Dinlen (+4)');
    if (mac) html += sec(6, 'Taktik: ' + ['Temkinli', 'Dengeli', 'Hücum'][x.mod]);
    if (t === 'golcu')
      html += metin('Kulüp ' + takim[x.bonus]) + (x.puan >= 4 && x.bonus < 3 ? sec(7, 'Teklifi kabul et') : '');
    if (t === 'galeri') html += sec(6, 'Bakım (4)');
    if (t === 'hayat' && x.bonus < 2) html += sec(6, x.bonus ? 'Ev al (180)' : 'Araba al (60)');
    if (t === 'lokanta') html += sec(6, 'Menü: ' + ['Çorba', 'Pide', 'Tatlı'][x.mod]);
    if (['lokanta', 'sirket'].includes(t))
      html += metin('Şube ' + x.bonus) + sec(t === 'lokanta' ? 7 : 6, 'Şube aç (60)');
  }
  return say(
    html + satir(yol, 'Nasıl oynanır?'),
    t + '=' + kodla(x) + '; Path=/kariyer; Max-Age=7776000; SameSite=Lax',
  );
}
