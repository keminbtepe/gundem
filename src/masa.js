import { Chess } from 'chess.js';
import { ad as sozAdi, kuralMetni, sozBaslat, sozSirasi, sozHamle, sozGorunum } from './soz.js';
import { kazanan } from './xox.js';
import { karistir, uretec, gunSirasi } from './ortak.js';
import { kelimeler, soruUret, testler } from './sorular.js';

export const kurallar = {
  soz: [sozAdi, kuralMetni],
  penalti: [
    'Penaltı',
    '1–9 arasında bir köşe seç. İlk oyuncu vurur, diğeri kurtarmaya çalışır. Aynı seçim kurtarış. Sıra değişir, beşer atış yapılır.',
  ],
  tas: ['Taş kâğıt makas', 'Taş makası, makas kâğıdı, kâğıt taşı yener. 5 turda daha çok galibiyet kazanır.'],
  xox: ['XOX', 'Sırayla 1–9 arasından boş kare seç. Yatay, dikey veya çapraz üç işaretini birleştir.'],
  dort: ['Dört taş', '1–7 ile sütun seç. Taş en alta düşer. Yatay, dikey veya çapraz dört taşını birleştir.'],
  satranc: [
    'Satranç',
    'Büyük harf beyazdır. Başlangıç ve hedefi e2e4 gibi yaz. K şah, Q vezir, R kale, N at, B fil, P piyon. Terfide sona q, r, b veya n ekle. Mat yapan kazanır.',
  ],
  dama: [
    'Çapraz dama',
    'Beyaz b ile başlar. a3b4 gibi yaz. İleri çapraz bir kare yürü. Rakip taş üzerinden boş kareye atlamak zorunlu. Son sırada dama ol, iki yönde yürü. Hamlesiz kalan kaybeder.',
  ],
  sayi: [
    'Sayı düellosu',
    '1–100 arasındaki ortak sayıyı sırayla tahmin edin. Büyük veya küçük ipucunu takip et. İlk bilen kazanır.',
  ],
  es: [
    'Hafıza',
    '1–12 arasından sırayla iki kart aç. Çift bulursan 1 puan alıp tekrar oyna. Son açılan kartlar altta görünür.',
  ],
  asmaca: [
    'Harf bul',
    'Sırayla bir harf yaz. Açtığın her harf 1 puan. Kelime açıldığında en yüksek puan kazanır.',
  ],
  gizli: [
    'Gizli kelime',
    'İlk oyuncu bir kelime yazar. Diğeri 8 denemede harf veya kelime tahmini yapar. Bilirse o kazanır.',
  ],
  tani: [
    'Beni tanı',
    'İlk oyuncu tercih yapar, ikinci onun ne seçeceğini tahmin eder. Doğru tahmin ikinciye, yanlış ilk oyuncuya 1 puan. 5 tur.',
  ],
  yakin: ['En yakın tahmin', 'Sorunun sayısal cevabını yaz. Her tur en yakın cevaplar 1 puan kazanır. 5 tur.'],
  cogunluk: ['Çoğunluk', 'En çok seçileceğini düşündüğün şıkkı işaretle. En kalabalık şık 1 puan alır. 5 tur.'],
  sehir: [
    'İsim şehir',
    'Verilen harfle ad, şehir ve hayvan yaz. Boşlukla ayır. Geçerli her baş harf 1 puan. Yazılanları tur sonunda birlikte kontrol edin.',
  ],
  zincir: [
    'Kelime zinciri',
    'Sırayla son harfle başlayan yeni bir kelime yaz. Tekrar olmaz. Her doğru giriş 1 puan. Herkes 3 kez oynar.',
  ],
  fabrika: [
    'Kelime fabrikası',
    'Verilen harflerle oluşan kelimeleri aralarında boşlukla tek seferde yaz. Listede bulunan her farklı sözcük 1 puan.',
  ],
  hikaye: [
    'Ortak hikâye',
    'Sıran geldiğinde bir cümle ekle. Herkes üçer cümle yazınca hikâye tamamlanır. Puan yok.',
  ],
  komik: [
    'En komik cevap',
    'Soruya bir cevap yaz. Herkes bitirince başkasının cevabına oy ver. En çok oyu alan kazanır.',
  ],
  anlat: [
    'Kelimeyi anlat',
    'Kurucu gördüğü kelimeyi adını yazmadan anlatsın. Diğerleri birer tahmin yapsın. Doğru bilenler ve en az bir kişi bilirse anlatıcı kazanır.',
  ],
};
export const iki = 'penalti tas xox dort satranc dama sayi es asmaca gizli tani'.split(' ');
export const oyunlar = { ...testler, ...Object.fromEntries(Object.entries(kurallar).map(([k, v]) => [k, v[0]])) };
export function kural(t) {
  if (kurallar[t]) return kurallar[t][1];
  const aciklama =
    {
      spor: 'Skorda soldaki sayı ilk takımın golüdür. Penaltı serisi ve uzatma sayılmaz.',
      futbol: 'Kulüpler kariyer sırasındadır. Aradaki bazı takımlar atlanmış olabilir.',
      bayrak: 'Renk ve simge tarifinden ülkeyi bul.',
      plaka: 'Şehirden plakayı veya plakadan şehri bul.',
      film: 'Konusu verilen filmi seç.',
      muzik: 'Şarkıcı ve ipucundan parçayı bul.',
      eski: 'En önce gerçekleşen olayı seç.',
      buyuk: 'İşlemleri çöz, en büyük sonucu seç.',
      dogru: 'Verilen cevabın doğru olup olmadığını seç.',
      karisik: 'Harflerin tamamıyla oluşan sözcüğü seç.',
      harf: 'Dağınık harflerin doğru sırasını bul.',
      dizi: 'Sayılar arasındaki farkı bul ve diziyi tamamla.',
      eksik: 'Boşluğu tamamlayan kelimeyi seç.',
      gunluk: 'Aynı gün bütün odalarda aynı sorular çıkar.',
      lig: 'Her gün yenilenir. Kulüp sıralamasında haftalık puanını takip et.',
    }[t] || '';
  if (aciklama) return aciklama + ' Numarayı seç. 5 soruda her doğru 1 puan, en yüksek puan kazanır.';
  return (
    'Soruyu oku, numarayla cevabını seç. Her doğru 1 puan. ' +
    (t === 'eleme' ? 'İlk yanlışta dur. En uzun seri kazanır.' : '5 soruda en çok doğruyu yapan kazanır.')
  );
}
const tektek = ['xox', 'dort', 'satranc', 'dama', 'sayi', 'es', 'asmaca', 'gizli', 'zincir', 'hikaye'];
const tercihler = [
  ['Deniz', 'Dağ'],
  ['Çay', 'Kahve'],
  ['Erken kalkmak', 'Geç yatmak'],
  ['Kitap', 'Film'],
  ['Kedi', 'Köpek'],
];
const soz = (x) => x.trim().toLocaleLowerCase('tr');
const harf = /^[a-zçğıöşü]+$/;
const sonraki = (r) => {
  r.sira = (r.sira + 1) % r.kisiler.length;
};
export function baslat(r) {
  Object.assign(r, {
    tur: 0,
    sira: 0,
    hamle: 0,
    cevap: {},
    puan: r.kisiler.map(() => 0),
    bitiren: [],
    not: '',
    liste: [],
    durum: 'oyun',
  });
  const t = r.tip;
  if (t === 'soz') sozBaslat(r);
  if (t === 'gunluk' || t === 'lig') r.tohum = gunSirasi();
  const rng = uretec(r.tohum);
  if (t === 'xox' || t === 'dort') r.tahta = '-'.repeat(t === 'xox' ? 9 : 42).split('');
  if (t === 'dama')
    r.tahta = Array.from({ length: 64 }, (_, i) =>
      (i + Math.floor(i / 8)) % 2 && (i < 24 || i >= 40) ? (i < 24 ? 's' : 'b') : '-',
    );
  if (t === 'es') r.kart = karistir([...'AABBCCDDEEFF'], rng);
  if (t === 'sayi') r.hedef = 1 + Math.floor(rng() * 100);
  if (['asmaca', 'anlat'].includes(t)) r.kelime = kelimeler[Math.floor(rng() * kelimeler.length)];
  if (t === 'fabrika') {
    r.havuz = karistir(
      kelimeler.filter((x) => x.length < 6),
      rng,
    ).slice(0, 4);
    r.harfler = karistir([...r.havuz.join('')], rng).join('');
  }
}
export function sirada(r, i) {
  if (i < 0 || r.durum !== 'oyun' || r.bitiren.includes(i)) return false;
  if (r.tip === 'soz') return sozSirasi(r, i);
  if (r.tip === 'anlat') return r.ipucu ? i !== 0 && r.cevap[i] === undefined : i === 0;
  if (tektek.includes(r.tip)) return r.sira === i;
  return r.cevap[i] === undefined;
}
const soru = (r, i) => soruUret(r.tip, r.tohum + (r.adim?.[i] || 0));
const oruntu = (r) => [...r.kelime].map((c) => (r.liste.includes(c) ? c : '_')).join(' ');
const koordinat = (i) => 'abcdefgh'[i % 8] + (8 - Math.floor(i / 8));
function damaHamle(r) {
  const taraf = r.sira ? 's' : 'b',
    yuru = [],
    al = [];
  r.tahta.forEach((c, i) => {
    if (c.toLowerCase() !== taraf || (r.zor != null && r.zor !== i)) return;
    for (const dy of c !== taraf ? [1, -1] : [r.sira ? 1 : -1])
      for (const dx of [-1, 1]) {
        const k = i + 8 * dy + dx,
          h = i + 16 * dy + 2 * dx;
        if (Math.abs((k % 8) - (i % 8)) !== 1 || !r.tahta[k]) continue;
        if (r.tahta[k] === '-') yuru.push([i, k]);
        else if (r.tahta[k].toLowerCase() !== taraf && r.tahta[h] === '-' && Math.abs((h % 8) - (i % 8)) === 2)
          al.push([i, h, k]);
      }
  });
  return (al.length ? al : r.zor != null ? [] : yuru).map(([i, h, k]) => ({
    i,
    h,
    k,
    ad: koordinat(i) + koordinat(h),
  }));
}
const satranc = (r) => new Chess(r.fen);
const yakin = (r) => [17 + (r.tohum % 44) + r.tur, 11 + r.tur * 4];
export function gorunum(r, i) {
  const t = r.tip;
  if (t === 'soz') return sozGorunum(r, i);
  const sec = (m, a) => ({ m, a });
  if (testler[t]) {
    const s = soru(r, i);
    return sec('Soru ' + ((r.adim?.[i] || 0) + 1) + ' · ' + s.metin, s.sec);
  }
  if (t === 'penalti')
    return sec(
      (i === r.tur % 2 ? 'Şut çek' : 'Kurtar') + ' · Üst 1 2 3, orta 4 5 6, alt 7 8 9',
      Array.from('123456789'),
    );
  if (t === 'tas') return sec('Seçimini yap', ['Taş', 'Kâğıt', 'Makas']);
  if (t === 'tani' || t === 'cogunluk')
    return sec(t === 'tani' && i ? 'Kurucunun tercihi?' : 'Hangisi?', tercihler[r.tur]);
  if (t === 'sayi') return { m: '1–100 arası tahminin', sayi: true };
  if (t === 'yakin') return { m: yakin(r).join(' x ') + ' kaç eder?', sayi: true };
  if (t === 'sehir') return { m: 'Baş harf ' + 'ABEKMS'[r.tohum % 6] + '. Ad şehir hayvan' };
  if (t === 'anlat') return { m: i ? 'İpucu: ' + r.ipucu : 'Anlat: ' + r.kelime };
  if (t === 'komik')
    return r.oy ? { m: 'Oy vereceğin cevap numarası', sayi: true } : { m: 'Telefonun dile gelse ilk ne derdi?' };
  if (t === 'zincir') return { m: r.liste.length ? 'Baş harf: ' + r.liste.at(-1).slice(-1) : 'İlk kelimeyi yaz' };
  if (t === 'fabrika') return { m: 'Harfler: ' + r.harfler };
  if (t === 'hikaye') return { m: 'Bir cümle ekle' };
  if (t === 'gizli' && !r.kelime) return { m: '3–15 harflik kelime belirle' };
  if (t === 'gizli' || t === 'asmaca') return { m: oruntu(r) + ' · Denenenler ' + r.liste.join(', ') };
  if (t === 'es')
    return {
      m: r.kart.map((x, j) => (x === '-' ? '-' : r.acik === j ? x : j + 1)).join(' ') + ' · Kart numarası',
      sayi: true,
    };
  if (t === 'satranc' || t === 'dama') {
    const tahta =
      t === 'dama'
        ? r.tahta
        : satranc(r)
            .board()
            .flat()
            .map((x) => (!x ? '-' : x.color === 'w' ? x.type.toUpperCase() : x.type));
    const ornek = t === 'dama' ? damaHamle(r)[0]?.ad : satranc(r).moves({ verbose: true })[0]?.lan;
    return { tahta, en: 8, m: (r.sira ? 'Siyah' : 'Beyaz') + ' · Örnek ' + ornek };
  }
  return {
    m: (i ? 'O' : 'X') + (t === 'xox' ? ' kare seç' : ' sütun seç'),
    tahta: r.tahta,
    en: t === 'xox' ? 3 : 7,
    sayi: true,
  };
}
const bitir = (r, i) => {
  if (i != null) r.puan[i]++;
  r.durum = 'bitti';
};
export function oyna(r, i, girdi) {
  if (!sirada(r, i)) return false;
  const t = r.tip,
    v = soz(girdi),
    n = Number(v);
  if (!v || v.length > 140) return false;
  if (t === 'soz') return sozHamle(r, i, girdi.trim());
  if (testler[t]) {
    const s = soru(r, i);
    if (!s.sec[n - 1]) return false;
    const dogru = s.cevap === v;
    r.adim ??= {};
    r.adim[i] = (r.adim[i] || 0) + 1;
    if (dogru) r.puan[i]++;
    if (r.adim[i] === 5 || (t === 'eleme' && !dogru)) r.bitiren.push(i);
    if (r.bitiren.length === r.kisiler.length) bitir(r);
    return true;
  }
  if (t === 'satranc') {
    const c = satranc(r);
    if (!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(v)) return false;
    try {
      c.move({ from: v.slice(0, 2), to: v.slice(2, 4), promotion: v[4] || 'q' });
    } catch {
      return false;
    }
    r.fen = c.fen();
    r.not = v;
    const konum = c.fen().split(' ').slice(0, 4).join(' ');
    r.liste.push(konum);
    if (c.isGameOver() || r.liste.filter((k) => k === konum).length >= 3) bitir(r, c.isCheckmate() ? i : null);
    sonraki(r);
  } else if (t === 'dama') {
    const h = damaHamle(r).find((m) => m.ad === v);
    if (!h) return false;
    r.tahta[h.h] = r.tahta[h.i];
    r.tahta[h.i] = '-';
    if (h.h < 8 || h.h >= 56) r.tahta[h.h] = r.tahta[h.h].toUpperCase();
    if (h.k != null) {
      r.tahta[h.k] = '-';
      r.zor = h.h;
    }
    if (r.zor == null || !damaHamle(r).length) {
      r.zor = null;
      sonraki(r);
    }
    if (!damaHamle(r).length) bitir(r, i);
    r.not = v;
  } else if (t === 'xox' || t === 'dort') {
    const en = t === 'xox' ? 3 : 7;
    if (!Number.isInteger(n) || n < 1 || n > (en === 3 ? 9 : 7)) return false;
    let k = n - 1;
    if (en === 7) while (r.tahta[k + 7] === '-') k += 7;
    if (r.tahta[k] !== '-') return false;
    const c = i ? 'O' : 'X';
    r.tahta[k] = c;
    const dort = () =>
      r.tahta.some((_, p) =>
        [
          [1, 0],
          [0, 1],
          [1, 1],
          [-1, 1],
        ].some(([x, y]) =>
          [0, 1, 2, 3].every(
            (a) => (p % 7) + a * x >= 0 && (p % 7) + a * x < 7 && r.tahta[p + (x + y * 7) * a] === c,
          ),
        ),
      );
    if (en === 3 ? kazanan(r.tahta.join('')) : dort()) bitir(r, i);
    else if (!r.tahta.includes('-')) bitir(r);
    sonraki(r);
  } else if (t === 'es') {
    const k = n - 1;
    if (!r.kart[k] || r.kart[k] === '-' || k === r.acik) return false;
    if (r.acik == null) r.acik = k;
    else {
      const a = r.acik;
      r.not = a + 1 + '=' + r.kart[a] + ' ' + n + '=' + r.kart[k];
      if (r.kart[a] === r.kart[k]) {
        r.puan[i]++;
        r.kart[a] = r.kart[k] = '-';
      } else sonraki(r);
      r.acik = null;
      if (r.kart.every((c) => c === '-')) bitir(r);
    }
  } else if (t === 'sayi') {
    if (!Number.isInteger(n) || n < 1 || n > 100) return false;
    r.not = n + (n === r.hedef ? ' doğru' : n < r.hedef ? ' · Daha büyük' : ' · Daha küçük');
    if (n === r.hedef) bitir(r, i);
    sonraki(r);
  } else if (t === 'gizli' || t === 'asmaca') {
    if (!harf.test(v) || r.liste.includes(v)) return false;
    if (!r.kelime) {
      if (v.length < 3 || v.length > 15) return false;
      r.kelime = v;
      sonraki(r);
      return true;
    }
    if (t === 'asmaca' && v.length !== 1) return false;
    r.liste.push(v);
    if (t === 'asmaca') {
      r.puan[i] += [...r.kelime].filter((c) => c === v).length;
      if (!oruntu(r).includes('_')) bitir(r);
      sonraki(r);
    } else if (v === r.kelime || !oruntu(r).includes('_')) bitir(r, 1);
    else if (r.liste.length >= 8) bitir(r, 0);
    if (r.durum === 'bitti') r.not = r.kelime;
  } else if (t === 'zincir' || t === 'hikaye') {
    if (t === 'zincir') {
      if (
        !harf.test(v) ||
        v.length < 2 ||
        r.liste.includes(v) ||
        (r.liste.length && !v.startsWith(r.liste.at(-1).slice(-1)))
      )
        return false;
      r.puan[i]++;
    }
    r.liste.push(t === 'zincir' ? v : girdi);
    sonraki(r);
    if (r.liste.length === 3 * r.kisiler.length) bitir(r);
  } else if (t === 'anlat' && !i) {
    if (v.includes(r.kelime)) return false;
    r.ipucu = girdi;
  } else {
    const { a } = gorunum(r, i);
    if (
      (a && (!/^[1-9]$/.test(v) || !a[n - 1])) ||
      (t === 'yakin' && (!Number.isInteger(n) || n < 0 || n > 100000))
    )
      return false;
    if (t === 'komik' && r.oy && (!r.liste[n - 1] || n - 1 === i)) return false;
    r.cevap[i] = v;
    if (Object.keys(r.cevap).length < r.kisiler.length - Number(t === 'anlat')) return true;
    const cevap = r.kisiler.map((_, k) => r.cevap[k]);
    const [x, y] = cevap;
    if (t === 'penalti') {
      const gol = x !== y;
      if (gol) r.puan[r.tur % 2]++;
      r.not = (gol ? 'Gol! ' : 'Kurtarış! ') + x + ' / ' + y;
    } else if (t === 'tas') {
      if (x !== y) r.puan[(Number(x) - Number(y) + 3) % 3 === 1 ? 0 : 1]++;
      r.not = a[x - 1] + ' / ' + a[y - 1];
    } else if (t === 'tani') {
      r.puan[x === y ? 1 : 0]++;
      r.not = a[x - 1] + ' / ' + a[y - 1];
    } else if (t === 'cogunluk') {
      const c = cevap.filter((y) => y === '1').length;
      cevap.forEach((y, k) => {
        if ((y === '1' ? c : cevap.length - c) >= cevap.length / 2) r.puan[k]++;
      });
      r.not = a[0] + ' ' + c + ' / ' + a[1] + ' ' + (cevap.length - c);
    } else if (t === 'yakin') {
      const [a, b] = yakin(r),
        fark = cevap.map((y) => Math.abs(Number(y) - a * b)),
        min = Math.min(...fark);
      fark.forEach((y, k) => {
        if (y === min) r.puan[k]++;
      });
      r.not = 'Sonuç ' + a * b;
    } else if (t === 'komik') {
      if (!r.oy) {
        r.liste = cevap;
        r.oy = true;
        r.cevap = {};
        return true;
      }
      cevap.forEach((y) => r.puan[y - 1]++);
    } else if (t === 'anlat') {
      cevap.forEach((y, k) => {
        if (y === r.kelime) r.puan[k]++;
      });
      if (r.puan.some(Boolean)) r.puan[0]++;
      r.not = 'Kelime ' + r.kelime;
    } else if (t === 'fabrika') {
      cevap.forEach((y, k) => {
        r.puan[k] = kelimeler.filter(
          (w) => y.split(/\s+/).includes(w) && [...w].every((c) => w.split(c).length <= r.harfler.split(c).length),
        ).length;
      });
      r.not = 'Örnekler ' + r.havuz.join(', ');
    } else if (t === 'sehir') {
      r.liste = cevap;
      cevap.forEach((y, k) => {
        r.puan[k] = [...new Set(y.split(/\s+/).slice(0, 3))].filter(
          (w) => harf.test(w) && w.startsWith('abekms'[r.tohum % 6]),
        ).length;
      });
    }
    r.tur++;
    r.cevap = {};
    if (r.tur >= ({ penalti: 10, tas: 5, tani: 5, yakin: 5, cogunluk: 5 }[t] || 1)) bitir(r);
  }
  return true;
}
