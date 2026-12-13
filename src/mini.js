import { baglanti as b, kacis as e } from './sayfa.js';
import { kural as soruKurali } from './masa.js';
import { satir } from './rehber.js';
import { gunSirasi, uretec, yeniTohum } from './ortak.js';
import { soruUret, testler, kelimeler } from './sorular.js';
const ozel = {
  labirent: ['Labirent', '@ sensin, X çıkış. # duvar. 2 yukarı, 4 sola, 6 sağa, 8 aşağı.'],
  hazine: [
    'Gizli hazine',
    '1–9 arası kare seç. Sayı, hazineye kaç yatay ve dikey adım kaldığını gösterir. 4 hakkın var.',
  ],
  sos: ['SOS', 'Bir kare ve S veya O seç. Yatay, dikey, çapraz her SOS 1 puan. Tek başına 3 puana ulaş.'],
  kelime: ['Kelime dedektifi', '5 harfli kelimeyi 6 denemede bul. + doğru yer, ? yanlış yer, - harf yok.'],
  gunun: ['Günün kelimesi', 'Bugün herkeste aynı 5 harfli kelime. + doğru yer, ? yanlış yer, - harf yok.'],
  yirmi: [
    '20 soru',
    '1–1.000.000 arasında sayı tut. Telefonun sorduğu sınırla karşılaştır. En fazla 20 cevapta bulur.',
  ],
  joker: ['Jokerli yarışma', '12 soruyu yanlış yapmadan bitir. Bir defa 4 ile bir yanlışı ele.'],
  rekor: ['Rekor modu', 'İlk yanlışa kadar doğru cevap ver. En uzun seri bu telefonda kalır.'],
};
const katalog = { ...Object.fromEntries(Object.entries(ozel).map(([k, a]) => [k, a[0]])), ...testler };
const div = (x) => '<div>' + e(x) + '</div>';
const al = (istek, k) =>
  istek.headers
    .get('cookie')
    ?.split(';')
    .map((x) => x.trim())
    .find((x) => x.startsWith(k + '='))
    ?.slice(k.length + 1);
const sakla = (k, v) => k + '=' + v + '; Path=/mini; Max-Age=2592000; SameSite=Lax';
export function mini(q, { istek }) {
  const k = q.get('k');
  const ana = { baslik: 'Mini oyunlar', yenile: false, geri: ['/oyun', 'Oyunlar'] };
  if (!Object.hasOwn(katalog, k)) {
    const p = Math.max(0, Math.min(3, parseInt(q.get('p'), 10) || 0));
    return {
      ...ana,
      icerik:
        div('Oyun seç. Kuralları okuyup 1 ile başla.') +
        Object.entries(katalog)
          .slice(9 * p, 9 * p + 9)
          .map(([t, ad], i) => b(i + 1, '/mini?k=' + t, ad))
          .join('') +
        (p < 3 ? b('*', '/mini?p=' + (p + 1), 'Devamı') : '') +
        (p ? satir('/mini?p=' + (p - 1), 'Önceki') : ''),
    };
  }
  const say = (icerik, cerez) => ({ ...ana, baslik: katalog[k], geri: ['/mini', 'Mini oyunlar'], icerik, cerez });
  const yol = '/mini?k=' + k;
  const gunluk = ['gunun', 'gunluk', 'lig'].includes(k);
  const tohum = gunluk ? gunSirasi() : yeniTohum();
  const anahtar = 'mini_' + k;
  const kayit = al(istek, anahtar);
  const kural = ozel[k]?.[1] || soruKurali(k);
  if (!q.has('s')) {
    const uygun = kayit && /^[0-9a-z%_.~-]+$/i.test(kayit) && (!gunluk || kayit.startsWith(tohum + '_'));
    const devam = uygun ? yol + '&s=' + kayit.split('_')[0] + '&h=' + kayit.split('_')[1] : '';
    return say(
      div(kural) +
        div('Dönüşte bu oyunu açıp Devam et seç.') +
        (uygun ? b(1, devam, 'Devam et') : '') +
        b(uygun ? 2 : 1, yol + '&s=' + tohum, 'Yeni oyun'),
    );
  }
  const s = !gunluk && /^\d{1,7}$/.test(q.get('s')) ? Number(q.get('s')) : tohum;
  const rng = uretec(s);
  const h = (q.get('h') || '').slice(0, 300);
  const adres = yol + '&s=' + s;
  const hamle = (n, v, ad) => b(n, adres + '&h=' + encodeURIComponent(h + v), ad);
  let html = '',
    son = false;
  const bitir = (m) => {
    son = true;
    html += div(m);
  };
  if (k === 'labirent') {
    const tahta = ['#######', '# #   #', '# # # #', '#   # #', '### # #', '#   #X#', '#######'].join('');
    let p = 8;
    for (const c of h) {
      const n = p + ({ 2: -7, 4: -1, 6: 1, 8: 7 }[c] || 0);
      if (tahta[n] !== '#') p = n;
    }
    html =
      '<pre>' +
      tahta
        .replace(/ /g, '.')
        .split('')
        .map((a, i) => (p === i ? '@' : a) + (i % 7 === 6 ? '\n' : ''))
        .join('') +
      '</pre>';
    if (p === 40) bitir('Çıktın! ' + h.length + ' hamle.');
    else if (h.length >= 280) bitir('Yeni tur dene.');
    else html += ['2', '4', '6', '8'].map((a, i) => hamle(a, a, ['Yukarı', 'Sol', 'Sağ', 'Aşağı'][i])).join('');
  } else if (k === 'sos' || k === 'hazine') {
    const tablo = Array.from('123456789'),
      hedef = Math.floor(rng() * 9);
    for (let j = 0; j < h.length; j += k === 'sos' ? 2 : 1) {
      const i = Number(h[j]) - 1;
      if (i < 0 || i > 8 || !Number.isInteger(i)) continue;
      if (k === 'hazine')
        tablo[i] =
          i === hedef
            ? 'X'
            : String(Math.abs((i % 3) - (hedef % 3)) + Math.abs(Math.floor(i / 3) - Math.floor(hedef / 3)));
      else if (/[so]/.test(h[j + 1] || '')) tablo[i] = h[j + 1].toUpperCase();
    }
    const sec = k === 'sos' && h.length % 2;
    html =
      '<table class="x" border="1">' +
      [0, 3, 6]
        .map(
          (i) =>
            '<tr>' +
            tablo
              .slice(i, i + 3)
              .map((x, j) => {
                const n = i + j + 1;
                return (
                  '<td>' +
                  (h.includes(String(n)) || sec || tablo.includes('X') || (k === 'hazine' && h.length >= 4)
                    ? x
                    : `<a href="${e(adres + '&h=' + h + n)}" accesskey="${n}">${n}</a>`) +
                  '</td>'
                );
              })
              .join('') +
            '</tr>',
        )
        .join('') +
      '</table>';
    if (k === 'hazine') {
      if (tablo.includes('X')) bitir('Buldun!');
      else if (h.length >= 4) bitir('Hazine ' + (hedef + 1) + ' numaradaydı.');
      else html += div('Seçilen kareler ' + (h || '-'));
    } else {
      const puan = ['012', '345', '678', '036', '147', '258', '048', '246'].filter(
        (d) => [...d].map((i) => tablo[i]).join('') === 'SOS',
      ).length;
      if (h.length >= 18) bitir('Puan ' + puan);
      else html += sec ? hamle(1, 's', 'S koy') + hamle(2, 'o', 'O koy') : div('Puan ' + puan + ' · Kare seç');
    }
  } else if (k === 'yirmi') {
    let alt = 1,
      ust = 1000000;
    for (const c of h) {
      const orta = Math.floor((alt + ust) / 2);
      if (c === '1') ust = orta;
      else alt = orta + 1;
    }
    if (alt >= ust) bitir('Sayın ' + alt + ' · ' + h.length + ' soru');
    else
      html =
        div('Sayın ' + Math.floor((alt + ust) / 2) + ' veya daha küçük mü?') +
        hamle(1, '1', 'Evet') +
        hamle(2, '2', 'Hayır');
  } else if (k === 'kelime' || k === 'gunun') {
    const liste = kelimeler.filter((w) => w.length === 5),
      kelime = liste[Math.floor(rng() * liste.length)];
    const deneme = (h + '.' + (q.get('v') || '').toLocaleLowerCase('tr'))
      .split('.')
      .filter((x) => /^[a-zçğıöşü]{5}$/.test(x))
      .slice(0, 6);
    if (q.has('v') && deneme.length === h.split('.').filter(Boolean).length) html += div('Beş harf yaz.');
    for (const d of deneme) {
      const harf = [...kelime],
        iz = [...d].map((c, i) => {
          if (c === harf[i]) {
            harf[i] = '';
            return '+';
          }
          return '-';
        });
      [...d].forEach((c, i) => {
        if (iz[i] !== '+' && harf.includes(c)) {
          iz[i] = '?';
          harf[harf.indexOf(c)] = '';
        }
      });
      html += div(d + ' ' + iz.join(''));
    }
    if (deneme.includes(kelime) || deneme.length === 6)
      bitir((deneme.includes(kelime) ? 'Buldun! ' : 'Cevap ') + kelime);
    else
      html += `<form action="/mini"><input type="hidden" name="k" value="${k}"><input type="hidden" name="s" value="${s}"><input type="hidden" name="h" value="${deneme.join('.')}"><input name="v" maxlength="5" size="6"><input type="submit" value="Dene"></form>`;
    return say(
      html + satir(yol, 'Nasıl oynanır?'),
      sakla(anahtar, s + '_' + encodeURIComponent(deneme.join('.'))),
    );
  } else {
    let p = 0,
      i = 0,
      once = '',
      joker = false;
    const sinir = k === 'joker' ? 12 : k === 'rekor' ? 200 : 5;
    for (const c of h) {
      if (c === 'j') {
        joker = true;
        continue;
      }
      if (i >= sinir || !/[123]/.test(c)) break;
      const soru = soruUret(k, s + i++);
      const iyi = c === soru.cevap;
      if (iyi) p++;
      once = (iyi ? 'Doğru! ' : 'Cevap ') + soru.sec[Number(soru.cevap) - 1];
      if (!iyi && ['joker', 'rekor', 'eleme'].includes(k)) {
        son = true;
        break;
      }
    }
    html = (once ? div(once) : '') + div('Puan ' + p + ' · ' + i + '/' + sinir);
    if (son || i >= sinir) {
      bitir('Tur bitti.');
      if (k === 'rekor') {
        const en = Math.max(Number(al(istek, 'rekor')) || 0, p);
        return say(html + div('Rekor ' + en) + b(1, yol + '&s=' + yeniTohum(), 'Tekrar'), sakla('rekor', en));
      }
    } else {
      const soru = soruUret(k, s + i);
      const ele = h.endsWith('j') ? soru.sec.findIndex((_, j) => String(j + 1) !== soru.cevap) : -1;
      html += div(soru.metin) + soru.sec.map((ad, j) => (j === ele ? '' : hamle(j + 1, j + 1, ad))).join('');
      if (k === 'joker' && !joker) html += hamle(4, 'j', 'Joker kullan');
    }
  }
  return say(
    html + satir(yol, 'Nasıl oynanır?') + (son ? b('*', yol, 'Yeni tur') : ''),
    sakla(anahtar, son ? '' : s + '_' + encodeURIComponent(h)),
  );
}
