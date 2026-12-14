import { SUDOKULAR } from './bulmacalar.js';
import { KELIMELER } from './kelimeler.js';
import { karistir, sayi, uretec, yeniTohum } from './ortak.js';
import { baglanti, kacis } from './sayfa.js';

const tablo = (hucreler, en, sinif = 'x') => {
  const satirlar = [];
  for (let i = 0; i < hucreler.length; i += en) {
    satirlar.push(`<tr>${hucreler.slice(i, i + en).map((h) => `<td>${h}</td>`).join('')}</tr>`);
  }
  return `<table class="${sinif}" width="100%" cellpadding="0" cellspacing="0" border="1">${satirlar.join('')}</table>`;
};

const sonuc = (baslik, icerik, ek = {}) => ({ baslik, icerik, yenile: false, ...ek });

/* Sudoku */

export function sudoku(soru, { istek }) {
  const son = istek?.headers.get('cookie')?.match(/(?:^|;\s*)sudoku=(\d+)\./)?.[1];
  const n = sayi(soru.get('n') ?? son, 0, SUDOKULAR.length - 1);
  const [seviye, verilen, cozum] = SUDOKULAR[n];
  // Verilen sayılar değiştirilmiş bir tahta kabul edilmez
  const gecerli = (t) => /^\d{81}$/.test(t ?? '') && [...verilen].every((c, i) => c === '0' || t[i] === c);
  const kayit = istek?.headers.get('cookie')?.match(new RegExp(`(?:^|;\\s*)sudoku=${n}\\.(\\d{81})`))?.[1];
  let t = [soru.get('t'), kayit, verilen].find(gecerli);

  if (soru.has('sil')) {
    return sonuc(
      'Sudoku',
      `<div>Bu bulmacada yazdıkların silinsin mi?</div>\n${baglanti('1', `/sudoku?n=${n}&t=${verilen}`, 'Evet, sil')}${baglanti('2', `/sudoku?n=${n}`, 'Vazgeç')}`,
    );
  }

  const k = sayi(soru.get('k'), 0, 80, -1);
  const v = sayi(soru.get('v'), 0, 9, -1);
  if (k >= 0 && verilen[k] === '0') {
    if (v < 0) {
      const sayilar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
        .map((r) => baglanti(String(r), `/sudoku?n=${n}&t=${t}&k=${k}&v=${r}`, r ? 'yaz' : 'Sil'))
        .join('');
      return sonuc(`Kutu: satır ${Math.floor(k / 9) + 1}, sütun ${(k % 9) + 1}`, sayilar, { anaYok: true, geri: [`/sudoku?n=${n}&t=${t}`, 'Tahtaya dön'] });
    }
    t = t.slice(0, k) + v + t.slice(k + 1);
  }

  const cakisir = (i) =>
    [...t].some((c, j) => {
      if (j === i || c !== t[i]) return false;
      const ayniKutu = Math.floor(i / 27) === Math.floor(j / 27) && Math.floor((i % 9) / 3) === Math.floor((j % 9) / 3);
      return Math.floor(i / 9) === Math.floor(j / 9) || i % 9 === j % 9 || ayniKutu;
    });
  const hucreler = [...t].map((c, i) => {
    if (verilen[i] !== '0') return `<b>${c}</b>`;
    const ad = c === '0' ? '·' : cakisir(i) ? `<s>${c}</s>` : c;
    return `<a href="?n=${n}&amp;t=${t}&amp;k=${i}">${ad}</a>`;
  });
  // 3x3 kutuları ayırmak için satır aralarına boşluk bırakılır
  const izgara = [0, 27, 54].map((b) => tablo(hucreler.slice(b, b + 27), 9, 'sd')).join('');

  const icerik = `<div><p>Her satır, sütun ve kutuda 1-9 birer kez olmalı.</p>${t === cozum ? '<p><b>Tebrikler, çözdün!</b></p>' : ''}
<p class="k">${seviye} ${(n % 20) + 1}/20. Noktaya girip sayı seç. Üstü çizili: çakışıyor.</p>
${izgara}</div>
${baglanti('1', `/sudoku?n=${(n + 1) % SUDOKULAR.length}`, 'Sonraki bulmaca')}${baglanti('2', `/sudoku?n=${(n + 20) % SUDOKULAR.length}`, 'Seviye değiştir')}${baglanti('*', `/sudoku?n=${n}&sil=1`, 'Baştan')}`;
  return sonuc('Sudoku', icerik, { cerez: `sudoku=${n}.${t}; Path=/sudoku; Max-Age=2592000; SameSite=Lax` });
}

/* Adam asmaca */

const HARFLER = [...'abcçdefgğhıijklmnoöprsştuüvyz'];
const HAK = 6;

export function asmaca(soru) {
  const adlar = Object.keys(KELIMELER);
  const k = sayi(soru.get('k'), 0, adlar.length - 1, -1);
  if (k < 0) {
    return sonuc('Adam asmaca', adlar.map((ad, i) => baglanti(String(i + 1), `/asmaca?k=${i}&n=${yeniTohum()}`, ad)).join(''));
  }
  const liste = KELIMELER[adlar[k]];
  const n = sayi(soru.get('n'), 0);
  const kelime = liste[n % liste.length];
  const denenen = [...new Set([...(soru.get('h') ?? '')].filter((h) => HARFLER.includes(h)))];
  const yanlis = denenen.filter((h) => !kelime.includes(h)).length;
  const bildi = [...kelime].every((h) => h === ' ' || denenen.includes(h));
  const bitti = bildi || yanlis >= HAK;

  const gorunen = [...kelime]
    .map((h) => (h === ' ' ? '&nbsp;&nbsp;' : bitti || denenen.includes(h) ? h.toLocaleUpperCase('tr') : '_'))
    .join(' ');
  const harfler = bitti
    ? ''
    : `<p class="h">${HARFLER.filter((h) => !denenen.includes(h))
        .map((h) => `<a href="/asmaca?k=${k}&amp;n=${n}&amp;h=${encodeURIComponent(denenen.join('') + h)}">${h.toLocaleUpperCase('tr')}</a>`)
        .join(' ')}</p>`;
  const durum = bildi ? '<b>Bildin!</b>' : bitti ? '<b>Asıldın.</b>' : `Kalan hak: ${HAK - yanlis}`;

  return sonuc(
    `Adam asmaca: ${adlar[k]}`,
    `<div><p>Harf seçerek gizli kelimeyi bul.</p><p class="d">${gorunen}</p><p>${durum}</p>${harfler}</div>
${baglanti('1', `/asmaca?k=${k}&n=${n + 1}`, 'Sonraki kelime')}${baglanti('2', '/asmaca?yeni=1', 'Kategoriler')}`,
    { durum: `k=${k}&n=${n}&h=${encodeURIComponent(denenen.join(''))}` },
  );
}

/* Gizli kareler */

const EN = 6;
const MAYIN = 6;
const komsular = (i) => {
  const s = i % EN;
  const t = Math.floor(i / EN);
  const liste = [];
  for (let dt = -1; dt <= 1; dt++) {
    for (let ds = -1; ds <= 1; ds++) {
      if ((dt || ds) && t + dt >= 0 && t + dt < EN && s + ds >= 0 && s + ds < EN) liste.push((t + dt) * EN + s + ds);
    }
  }
  return liste;
};

export function mayin(soru) {
  const s = sayi(soru.get('s'), 0, undefined, yeniTohum());
  const ilk = sayi(soru.get('i'), 0, EN * EN - 1, -1);
  const acik = new Set([...(soru.get('a') ?? '')].flatMap((c, i) => (c === '1' && i < EN * EN ? [i] : [])));
  const h = sayi(soru.get('h'), 0, EN * EN - 1, -1);
  const baslangic = ilk >= 0 ? ilk : h;

  // İlk açılan kare hiç mayınlı olmaz
  const mayinlar = new Set(
    baslangic < 0 ? [] : karistir([...Array(EN * EN).keys()].filter((i) => i !== baslangic), uretec(s)).slice(0, MAYIN),
  );
  const cevre = (i) => komsular(i).filter((j) => mayinlar.has(j)).length;

  const kuyruk = h >= 0 ? [h] : [];
  while (kuyruk.length) {
    const i = kuyruk.pop();
    if (acik.has(i)) continue;
    acik.add(i);
    if (!mayinlar.has(i) && cevre(i) === 0) kuyruk.push(...komsular(i));
  }

  const patladi = [...acik].some((i) => mayinlar.has(i));
  const kazandi = !patladi && acik.size === EN * EN - MAYIN;
  const bitti = patladi || kazandi;
  const a = [...Array(EN * EN).keys()].map((i) => (acik.has(i) ? '1' : '0')).join('');
  const hucreler = [...Array(EN * EN).keys()].map((i) => {
    if (bitti && mayinlar.has(i)) return '<b>*</b>';
    if (acik.has(i)) return cevre(i) || '&nbsp;';
    return bitti ? '·' : `<a href="?s=${s}&amp;i=${baslangic < 0 ? i : baslangic}&amp;a=${a}&amp;h=${i}">·</a>`;
  });

  return sonuc(
    'Gizli kareler',
    `<div><p>${patladi ? '<b>Gizli kare açıldı!</b>' : kazandi ? '<b>Temizledin, kazandın!</b>' : `${MAYIN} gizli kare var. Sayı, komşu gizli kareleri gösterir.`}</p>
${tablo(hucreler, EN)}</div>
${baglanti('*', `/mayin?s=${yeniTohum()}`, 'Yeni oyun')}`,
    { durum: baslangic < 0 ? `s=${s}` : `s=${s}&i=${baslangic}&a=${a}` },
  );
}

/* 2048 */

const US = '0123456789abcdefgh';
const YONLER = { 2: 'yukari', 4: 'sola', 6: 'saga', 8: 'asagi' };

function sirala(degerler) {
  const dolu = degerler.filter(Boolean);
  const cikan = [];
  for (let i = 0; i < dolu.length; i++) {
    if (dolu[i] === dolu[i + 1]) cikan.push(dolu[i++] + 1);
    else cikan.push(dolu[i]);
  }
  return [...cikan, ...Array(4 - cikan.length).fill(0)];
}

export function kaydir(tahta, yon) {
  const yeni = [...tahta];
  for (let n = 0; n < 4; n++) {
    let yerler = [0, 1, 2, 3].map((i) => (yon === 'sola' || yon === 'saga' ? n * 4 + i : i * 4 + n));
    if (yon === 'saga' || yon === 'asagi') yerler = yerler.reverse();
    sirala(yerler.map((i) => tahta[i])).forEach((v, i) => (yeni[yerler[i]] = v));
  }
  return yeni;
}

function ekle(tahta) {
  const bos = tahta.flatMap((v, i) => (v ? [] : [i]));
  if (bos.length) tahta[bos[Math.floor(Math.random() * bos.length)]] = Math.random() < 0.9 ? 1 : 2;
  return tahta;
}

export function iki048(soru) {
  const ham = soru.get('t') ?? '';
  let tahta = /^[0-9a-h]{16}$/.test(ham) ? [...ham].map((c) => US.indexOf(c)) : ekle(ekle(Array(16).fill(0)));

  const yon = YONLER[soru.get('y')];
  if (yon) {
    const yeni = kaydir(tahta, yon);
    if (yeni.some((v, i) => v !== tahta[i])) tahta = ekle(yeni);
  }
  const t = tahta.map((v) => US[v] ?? 'h').join('');
  const tikali = Object.values(YONLER).every((y) => kaydir(tahta, y).every((v, i) => v === tahta[i]));
  const enBuyuk = 2 ** Math.max(...tahta);
  const tuslar = [['2', 'Yukarı'], ['4', 'Sola'], ['6', 'Sağa'], ['8', 'Aşağı']]
    .map(([tus, ad]) => baglanti(tus, `/2048?t=${t}&y=${tus}`, ad))
    .join('');

  return sonuc(
    '2048',
    `<div><p>${tikali ? '<b>Oyun bitti.</b> ' : enBuyuk >= 2048 ? '<b>2048 yaptın!</b> ' : ''}Aynı sayıları birleştirip 2048’e ulaş. En büyük: ${enBuyuk}</p>
${tablo(tahta.map((v) => (v ? `<b>${2 ** v}</b>` : '&nbsp;')), 4)}</div>
${tikali ? '' : tuslar}${baglanti('*', '/2048?onay=1', 'Yeni oyun')}`,
    { durum: `t=${t}` },
  );
}

/* 15 taş */

const COZULU = '123456789abcdef0';
// Tuşun yönünde kayacak taşın boşluğa göre yeri
const KAYMA = { 2: 4, 8: -4, 4: 1, 6: -1 };

export function kaydirTas(t, tus) {
  const bos = t.indexOf('0');
  const kaynak = bos + (KAYMA[tus] ?? 0);
  const ayniSatir = Math.floor(bos / 4) === Math.floor(kaynak / 4);
  if (!KAYMA[tus] || kaynak < 0 || kaynak > 15 || (Math.abs(KAYMA[tus]) === 1 && !ayniSatir)) return t;
  const d = [...t];
  [d[bos], d[kaynak]] = [d[kaynak], d[bos]];
  return d.join('');
}

export function onbes(soru) {
  const ham = soru.get('t') ?? '';
  let t = [...ham].sort().join('') === [...COZULU].sort().join('') ? ham : '';
  let n = sayi(soru.get('n'), 0);
  if (!t) {
    // Çözülü halden rastgele hamlelerle karıştırılır, böylece hep çözülebilir
    t = COZULU;
    for (let i = 0; i < 200; i++) t = kaydirTas(t, [2, 4, 6, 8][Math.floor(Math.random() * 4)]);
    n = 0;
  }
  const yeni = kaydirTas(t, soru.get('y'));
  if (yeni !== t) n += 1;
  const tuslar = [['2', 'Yukarı it'], ['4', 'Sola it'], ['6', 'Sağa it'], ['8', 'Aşağı it']]
    .map(([tus, ad]) => baglanti(tus, `/onbes?t=${yeni}&n=${n}&y=${tus}`, ad))
    .join('');
  const taslar = [...yeni].map((c) => (c === '0' ? '&nbsp;' : `<b>${parseInt(c, 16)}</b>`));

  return sonuc(
    '15 taş',
    `<div><p>${yeni === COZULU ? '<b>Çözdün!</b> ' : ''}Boşluğu kullanarak 1’den 15’e sırala. Hamle: ${n}</p>${tablo(taslar, 4)}</div>
${yeni === COZULU ? '' : tuslar}${baglanti('*', '/onbes?onay=1', 'Yeni oyun')}`,
    { durum: `t=${yeni}&n=${n}` },
  );
}

/* Hafıza */

export function hafiza(soru) {
  const s = sayi(soru.get('s'), 0, undefined, yeniTohum());
  const kartlar = karistir([...'AABBCCDDEEFF'], uretec(s));
  const bulunan = new Set([...(soru.get('b') ?? '')].filter((c) => 'ABCDEF'.includes(c)));
  const n = sayi(soru.get('n'), 0);
  const i = sayi(soru.get('i'), 0, 11, -1);
  const j = sayi(soru.get('j'), 0, 11, -1);
  const cift = i >= 0 && j >= 0 && i !== j;
  const eslesti = cift && kartlar[i] === kartlar[j];
  if (eslesti) bulunan.add(kartlar[i]);
  const hamle = cift ? n + 1 : n;
  const b = [...bulunan].join('');
  const temel = `?s=${s}&amp;b=${b}&amp;n=${hamle}`;

  const hucreler = kartlar.map((k, x) => {
    if (bulunan.has(k)) return k;
    if (x === i || x === j) return `<b>${k}</b>`;
    if (cift && !eslesti) return '?';
    return `<a href="${temel}&amp;i=${i >= 0 && !cift ? `${i}&amp;j=${x}` : x}">?</a>`;
  });
  const devam = cift && !eslesti ? baglanti('1', `/hafiza?s=${s}&b=${b}&n=${hamle}`, 'Kapat, devam et') : '';
  const bitti = bulunan.size === 6;

  return sonuc(
    'Hafıza',
    `<div><p>${bitti ? `<b>Hepsini buldun! ${hamle} hamle.</b>` : `İki ? seç, aynı harfleri eşleştir. Hamle: ${hamle}`}</p>${tablo(hucreler, 4)}</div>
${devam}${baglanti('*', '/hafiza?yeni=1', 'Yeni oyun')}`,
    { durum: `s=${s}&b=${b}&n=${hamle}${i >= 0 && !cift ? `&i=${i}` : ''}` },
  );
}

/* Sayı tahmin */

export function tahmin(soru) {
  const s = sayi(soru.get('s'), 0, undefined, yeniTohum());
  const hedef = 1 + Math.floor(uretec(s)() * 100);
  const gecmis = (soru.get('t') ?? '').split(',').map(Number).filter((x) => x >= 1 && x <= 100).slice(-20);
  const yeni = sayi(soru.get('g'), 1, 100, 0);
  if (yeni) gecmis.push(yeni);
  const bildi = gecmis.includes(hedef);

  const satirlar = gecmis
    .map((x) => `<p>${x}: ${x === hedef ? '<b>Doğru!</b>' : x < hedef ? 'daha büyük' : 'daha küçük'}</p>`)
    .join('');
  const form = bildi
    ? ''
    : `<form action="/tahmin" accept-charset="utf-8"><input type="hidden" name="s" value="${s}"><input type="hidden" name="t" value="${kacis(gecmis.join(','))}">
<p><input type="text" name="g" size="4" inputmode="numeric"> <input type="submit" value="Tahmin et"></p></form>`;

  return sonuc(
    'Sayı tahmin',
    `<div><p>1 ile 100 arasında bir sayı tuttum.</p>${satirlar}${bildi ? `<p>${gecmis.length} tahminde bildin.</p>` : ''}${form}</div>
${baglanti('*', '/tahmin?yeni=1', 'Yeni sayı')}`,
    { durum: `s=${s}&t=${gecmis.join(',')}` },
  );
}
