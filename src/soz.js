import { kartlar, kategoriler } from './soz-kartlari.js';
import { karistir, uretec, yeniTohum } from './ortak.js';
import { baglanti as b, kacis as e } from './sayfa.js';

export const ad = 'Söz Sırası';
export const kuralMetni =
  'Kartı sadece anlatıcı görür. Hedefi ve alttaki beş sözü kullanmadan ipucu yaz. Diğer herkes birer tahmin göndersin. Bilene 2, en az bir kişi bilirse anlatana 1 puan. Herkes bir kez anlatır, 2–4 kişide iki kez. En yüksek puan kazanır.';

const eglence = new Set(['Gülme krizi', 'Flört ve gaflar', 'Arkadaş ortamı']);
function deste(tohum, kategori = -1) {
  const kartNo = kartlar
    .map((_, i) => i)
    .filter((i) => {
      const konu = kartlar[i].kategori;
      return kategori === -1 || (kategori === -2 ? eglence.has(kategoriler[konu]) : konu === kategori);
    });
  return karistir(kartNo, uretec(tohum));
}

function kartYaz(kart) {
  return (
    '<div><b>' +
    e(kart.hedef.toLocaleUpperCase('tr')) +
    '</b><br>Söyleme<br>' +
    kart.yasak.map(e).join('<br>') +
    '</div>'
  );
}

const link = (adres, yazi) => '<a href="' + e(adres) + '">' + e(yazi) + '</a><br>';
const kisa = (q, ad, varsayilan = 0) => (/^\d{1,7}$/.test(q.get(ad)) ? Number(q.get(ad)) : varsayilan);

export function sozSayfasi(q) {
  const say = (icerik) => ({ baslik: ad, icerik, geri: ['/oyun', 'Oyunlar'], yenile: false });
  const yeni = '/soz?s=' + yeniTohum();
  if (q.has('konu')) {
    return say(
      '<div>Her konuda 50 kart var.</div>' +
        link(yeni, 'Hepsini karıştır') +
        kategoriler.map((konu, i) => link(yeni + '&k=' + i, konu)).join(''),
    );
  }
  if (!q.has('s'))
    return say(
      '<div>' +
        kartlar.length +
        ' kart · 2+ kişi</div>' +
        b(1, yeni, 'Tek telefon') +
        b(2, '/kulup?s=kural&tip=soz', 'Ayrı telefonlar') +
        b(3, '/soz?konu=1', 'Konu seç') +
        b(4, yeni + '&k=komik', 'Komik karışım') +
        '<div>4 ile tek telefonda 150 kartlık gülme, flört ve gaf destesi açılır.</div>' +
        '<div><b>Nasıl oynanır?</b><p>Tek telefonda yalnız anlatıcı ekrana baksın. Kalın yazan sözü, altındaki beş kelimeyi ve hedefin kendisini söylemeden anlat.</p>' +
        '<p>1 doğru, 2 pas, 3 yasak. Doğruya 1 puan. Pas ve yasak 0 puan. Beş karttan sonra telefonu devret. Herkesin tur puanını karşılaştırın.</p>' +
        '<p>Örnek: “Asansör” için “Merdiven çıkmadan yukarı taşır” diyebilirsin.</p>' +
        '<p>Ayrı telefonlarda oda kurup kodu paylaş. İpuçlarını yazın. 5 ile yenileyin.</p></div>',
    );
  const s = kisa(q, 's'),
    k = kisa(q, 'k', -1);
  const konu = q.get('k') === 'komik' ? -2 : k < kategoriler.length ? k : -1;
  const kartlarim = deste(s, konu);
  const n = Math.min(kisa(q, 'n'), kartlarim.length);
  const puan = Math.min(kisa(q, 'p'), n % 5 || 5);
  const ek = konu === -2 ? '&k=komik' : konu >= 0 ? '&k=' + konu : '';
  const adres = '/soz?s=' + s + ek;
  const gizle = n > 0 && n % 5 === 0 && !q.has('ac');
  if (gizle || n === kartlarim.length) {
    const devam = n === kartlarim.length ? yeni + ek : adres + '&n=' + n + '&ac=1';
    return say(
      '<div>Tur ' +
        n / 5 +
        ' bitti.<br><b>' +
        puan +
        '/5 doğru</b></div>' +
        '<div>Telefonu sıradaki anlatıcıya ver. Yeni kartı sadece o açsın.</div>' +
        b(1, devam, n === kartlarim.length ? 'Desteyi karıştır' : 'Kartı aç') +
        b(2, '/soz', 'Menü'),
    );
  }
  const sonraki = adres + '&n=' + (n + 1) + '&p=';
  const skor = n % 5 ? puan : 0;
  return say(
    '<small>Kart ' +
      ((n % 5) + 1) +
      '/5 · Puan ' +
      skor +
      '</small>' +
      kartYaz(kartlar[kartlarim[n]]) +
      b(1, sonraki + (skor + 1), 'Bildi') +
      b(2, sonraki + skor + '&a=p', 'Pas') +
      b(3, sonraki + skor + '&a=y', 'Yasak') +
      link('/soz', 'Kurallar'),
  );
}

// Telefonun Türkçe klavyesi olmayabilir. Sadece karşılaştırma için sadeleştir.
const yalın = (s) =>
  s
    .toLocaleLowerCase('tr')
    .replaceAll('ı', 'i')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const birlesik = (s) => yalın(s).replaceAll(' ', '');
const turSayisi = (r) => r.kisiler.length * (r.kisiler.length <= 4 ? 2 : 1);
function kartBul(r) {
  const sira = deste(r.tohum, r.komik ? -2 : -1);
  return kartlar[sira[(r.tur + r.pasSayisi) % sira.length]];
}
export function sozBaslat(r) {
  r.ipucu = '';
  r.pasSayisi = 0;
  r.pas = false;
}
export function sozSirasi(r, i) {
  return r.ipucu ? i !== r.sira && r.cevap[i] === undefined : i === r.sira;
}
export function sozGorunum(r, i) {
  if (i === r.sira && !r.ipucu) return { m: 'Sen anlat', kart: kartBul(r) };
  return { m: r.ipucu ? 'İpucu · ' + r.ipucu : 'Anlatıcı ipucu yazıyor.' };
}
function sakincali(kart, ipucu) {
  const sozler = yalın(ipucu).split(' ');
  const metin = birlesik(ipucu);
  return [kart.hedef, ...kart.yasak].some((k) => {
    const ara = birlesik(k);
    if (ara === metin) return true;
    return sozler.some((soz, i) => {
      if (ara.length < 4) return soz === ara;
      return sozler.slice(i).join('').startsWith(ara);
    });
  });
}
export function sozHamle(r, i, girdi) {
  const kart = kartBul(r);
  if (!r.ipucu) {
    if (girdi === '/pas' && !r.pas) {
      r.pas = true;
      r.pasSayisi++;
      return true;
    }
    if (birlesik(girdi).length < 2 || sakincali(kart, girdi) || girdi === '/pas') return false;
    r.ipucu = girdi;
    return true;
  }
  if (!birlesik(girdi)) return false;
  r.cevap[i] = birlesik(girdi) === birlesik(kart.hedef);
  if (Object.keys(r.cevap).length < r.kisiler.length - 1) return true;
  let bilen = 0;
  for (const [no, dogru] of Object.entries(r.cevap)) {
    if (dogru) {
      r.puan[Number(no)] += 2;
      bilen++;
    }
  }
  if (bilen) r.puan[r.sira]++;
  r.not = 'Cevap · ' + kart.hedef + ' (' + bilen + ' doğru)';
  r.tur++;
  r.sira = r.tur % r.kisiler.length;
  r.cevap = {};
  r.ipucu = '';
  r.pas = false;
  if (r.tur >= turSayisi(r)) r.durum = 'bitti';
  return true;
}

export function sozEkrani(r, i, isim, dugme, alan) {
  const g = sozGorunum(r, i);
  const no = { tur: r.tur, kart: r.pasSayisi };
  let html = '<small>Tur ' + (r.tur + 1) + '/' + turSayisi(r) + '</small>';
  if (g.kart) {
    html += kartYaz(g.kart) + dugme('oyna', 'Gönder', no, alan('v', 'İpucun', 140));
    if (!r.pas) html += dugme('oyna', 'Pas', { ...no, v: '/pas' }, '', 2);
  } else {
    html += '<div>Anlatan · ' + e(isim(r.kisiler[r.sira])) + '</div><div>' + e(g.m) + '</div>';
    if (sozSirasi(r, i)) html += dugme('oyna', 'Tahmin et', no, alan('v', 'Cevabın', 45));
    else html += '<div>5 ile yenile.</div>';
    if (r.ipucu)
      html += '<small>' + Object.keys(r.cevap).length + '/' + (r.kisiler.length - 1) + ' tahmin</small>';
  }
  return html;
}
