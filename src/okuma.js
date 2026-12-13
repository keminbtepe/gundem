import { HIKAYELER } from './hikayeler.js';
import { BILMECELER, FIKRALAR, HOCA, NOTLAR, SORULAR, SOZCUKLER } from './icerik.js';
import { rastgeleAl, tefrikaAl } from './kaynaklar.js';
import { gunSirasi, karistir, sayi, uretec } from './ortak.js';
import { baglanti, kacis, parcala } from './sayfa.js';

const ALINAMADI = '<div>Şu an alınamadı. Biraz sonra yeniden deneyin.</div>';
const sonuc = (baslik, icerik, ek = {}) => ({ baslik, icerik, yenile: false, ...ek });

// Telif süresi dolmuş Ömer Seyfettin hikâyeleri, Vikikaynak sayfa adlarıyla
export const TEFRIKALAR = ['Kaşağı', 'Falaka', 'Forsa', 'Diyet', 'Pembe İncili Kaftan', 'Yüksek Ökçeler', 'Üç Nasihat'];

export async function tefrika(soru) {
  const n = sayi(soru.get('n'), 0, TEFRIKALAR.length - 1, -1);
  if (n < 0) {
    const bugun = gunSirasi() % TEFRIKALAR.length;
    const liste = TEFRIKALAR.map((ad, i) =>
      baglanti(String(i + 1), `/tefrika?n=${i}`, i === bugun ? `${ad} (bugün)` : ad),
    ).join('');
    return sonuc('Ömer Seyfettin', `<div class="k">Ömer Seyfettin, Vikikaynak’tan.</div>\n${liste}`);
  }
  const paragraflar = await tefrikaAl(TEFRIKALAR[n]);
  if (!paragraflar) return sonuc(TEFRIKALAR[n], ALINAMADI);
  const bolumler = parcala(paragraflar, 2200);
  const b = sayi(soru.get('b'), 1, bolumler.length);
  const gecis =
    (b < bolumler.length ? baglanti('6', `/tefrika?n=${n}&b=${b + 1}`, 'Devamı') : '') +
    (b > 1 ? baglanti('4', `/tefrika?n=${n}&b=${b - 1}`, 'Önceki') : '') +
    baglanti('1', '/tefrika?yeni=1', 'Hikâye listesi');
  return sonuc(
    TEFRIKALAR[n],
    `<div><p class="k">Bölüm ${b}/${bolumler.length}</p>${bolumler[b - 1].map((p) => `<p>${kacis(p)}</p>`).join('\n')}</div>\n${gecis}`,
    { geri: ['/tefrika?yeni=1', 'Hikâye listesi'], durum: `n=${n}&b=${b}` },
  );
}

export function hikaye(soru) {
  const h = soru.get('h') ?? '';
  if (!Object.hasOwn(HIKAYELER, h)) {
    const liste = Object.entries(HIKAYELER)
      .map(([k, v], i) => baglanti(String(i + 1), `/hikaye?h=${k}`, v.ad))
      .join('');
    return sonuc('Sonunu sen seç', liste);
  }
  const { ad, sahneler } = HIKAYELER[h];
  const s = soru.get('s') ?? 'bas';
  const [metin, ...secenekler] = Object.hasOwn(sahneler, s) ? sahneler[s] : sahneler.bas;
  const bag = secenekler.length
    ? secenekler.map(([yazi, hedef], i) => baglanti(String(i + 1), `/hikaye?h=${h}&s=${hedef}`, yazi)).join('')
    : baglanti('1', `/hikaye?h=${h}`, 'Baştan oyna') + baglanti('2', '/hikaye', 'Başka hikâye');
  return sonuc(ad, `<div>${kacis(metin)}</div>\n${bag}`, { geri: ['/hikaye', 'Sonunu sen seç'] });
}

// Belirtilmemişse her gün listenin başka yerinden başlar
const sira = (soru, liste) => sayi(soru.get('n'), 0, undefined, gunSirasi() * 3) % liste.length;

const tekil = (yol, baslik, liste, dugme) => (soru) => {
  const n = sira(soru, liste);
  return sonuc(
    baslik,
    `<div><p>${kacis(liste[n])}</p><p class="k">${n + 1}/${liste.length}</p></div>\n${baglanti('1', `${yol}?n=${n + 1}`, dugme)}`,
  );
};

export const fikra = tekil('/fikra', 'Fıkra', FIKRALAR, 'Başka fıkra');
export const hoca = tekil('/hoca', 'Nasreddin Hoca', HOCA, 'Sonraki');

export function bilmece(soru) {
  const n = sira(soru, BILMECELER);
  const [metin, cevap] = BILMECELER[n].split('|');
  const acik = soru.get('c') === '1';
  return sonuc(
    'Bilmece',
    `<div><h2>${kacis(metin)}</h2>${acik ? `<p>Cevap: <b>${kacis(cevap)}</b></p>` : ''}<p class="k">${n + 1}/${BILMECELER.length}</p></div>
${acik ? '' : baglanti('1', `/bilmece?n=${n}&c=1`, 'Cevabı göster')}${baglanti('2', `/bilmece?n=${n + 1}`, 'Başka bilmece')}`,
  );
}

export function yarisma(soru) {
  const s = sayi(soru.get('s'), 0, SORULAR.length - 1);
  const puan = sayi(soru.get('d'), 0, SORULAR.length);
  const [metin, dogruSik, ...yanlislar] = SORULAR[s].split('|');
  // Şıkların sırası soruya göre sabit karışır
  const siklar = karistir([dogruSik, ...yanlislar], uretec(s + 1));
  const dogru = siklar.indexOf(dogruSik);
  const cevap = sayi(soru.get('c'), 0, siklar.length - 1, -1);

  if (cevap < 0) {
    return sonuc(
      'Bilgi yarışması',
      `<div><p class="k">Soru ${s + 1}/${SORULAR.length}, doğru ${puan}</p><h2>${kacis(metin)}</h2></div>
${siklar.map((sik, i) => baglanti(String(i + 1), `/yarisma?s=${s}&d=${puan}&c=${i}`, sik)).join('')}${baglanti('*', '/yarisma?onay=1', 'Baştan başla')}`,
      { durum: `s=${s}&d=${puan}` },
    );
  }
  const bildi = cevap === dogru;
  const yeni = bildi ? puan + 1 : puan;
  return sonuc(
    'Bilgi yarışması',
    `<div><h2>${bildi ? 'Doğru!' : 'Yanlış.'}</h2><p>${kacis(metin)}</p><p>Cevap: <b>${kacis(dogruSik)}</b></p><p>Toplam doğru: ${yeni}</p></div>
${baglanti('1', `/yarisma?s=${(s + 1) % SORULAR.length}&d=${yeni}`, 'Sonraki soru')}`,
    { durum: `s=${(s + 1) % SORULAR.length}&d=${yeni}` },
  );
}

export function sozcuk(soru) {
  const BES = 5;
  const gun = gunSirasi() % Math.floor(SOZCUKLER.length / BES);
  const bugunku = SOZCUKLER.slice(gun * BES, gun * BES + BES).map((s) => s.split('='));
  const q = sayi(soru.get('q'), 0, BES - 1, -1);

  if (q < 0) {
    const liste = bugunku.map(([en, tr]) => `<div><b>${en}</b>: ${tr}</div>`).join('\n');
    return sonuc('Günün İngilizcesi', `${liste}\n${baglanti('1', '/sozcuk?q=0', 'Kendini dene')}`);
  }
  const [en, tr] = bugunku[q];
  const siklar = karistir(bugunku.map((x) => x[1]), uretec(gun * BES + q + 1));
  const cevap = sayi(soru.get('c'), 0, BES - 1, -1);
  const icerik =
    cevap < 0
      ? `<div><h2>“${en}” ne demek?</h2></div>\n${siklar.map((s, i) => baglanti(String(i + 1), `/sozcuk?q=${q}&c=${i}`, s)).join('')}`
      : `<div><h2>${siklar[cevap] === tr ? 'Doğru!' : 'Yanlış.'}</h2><p><b>${en}</b>: ${tr}</p></div>
${q < BES - 1 ? baglanti('1', `/sozcuk?q=${q + 1}`, 'Sonraki') : baglanti('1', '/sozcuk', 'Listeye dön')}`;
  return sonuc('Günün İngilizcesi', icerik);
}

export async function rastgele() {
  const madde = await rastgeleAl();
  const icerik = madde
    ? `<div><h2>${kacis(madde.baslik)}</h2><p>${kacis(madde.ozet)}</p></div>`
    : ALINAMADI;
  return sonuc('Ansiklopediden bilgi', `${icerik}\n${baglanti('1', `/rastgele?n=${Date.now().toString(36)}`, 'Bir tane daha')}`);
}

export function surpriz() {
  const gun = gunSirasi();
  return sonuc(
    'Günün sürprizi',
    `<div><p>${kacis(NOTLAR[gun % NOTLAR.length])}</p></div>\n${baglanti('1', `/album?f=${(gun % 10) + 1}`, 'Günün fotoğrafı')}`,
  );
}
