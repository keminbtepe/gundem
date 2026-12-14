import { kacis as e, baglanti as b, zamanYaz } from './sayfa.js';
import { sozEkrani } from './soz.js';
import { gunSirasi, yeniTohum, karistir, uretec } from './ortak.js';
import { oyunlar, iki, kurallar, kural, baslat, sirada, gorunum, oyna } from './masa.js';

const kok = '/kulup';
const kutu = (x) => `<div>${e(x)}</div>`;
const link = (yol, ad) => `<a href="${e(yol)}">${e(ad)}</a><br>`;
const alan = (ad, baslik, boy = 18, sayisal = false) =>
  `<p><label>${e(baslik)}<br><input name="${ad}" size="9" maxlength="${boy}"${sayisal ? ' inputmode="numeric"' : ''}></label></p>`;
const gizli = (ad, deger) => `<input type="hidden" name="${ad}" value="${e(deger)}">`;
const sira = (a, s) => a.slice(s * 10, s * 10 + 10);
const sayi = () => crypto.getRandomValues(new Uint32Array(1))[0];
const tarih = () => gunSirasi();
const hafta = () => Math.floor((tarih() + 3) / 7);
const istatistik = () => ({ mac: 0, galibiyet: 0, puan: 0, seri: 0, rekor: 0, enIyi: 0 });
const ozet = (o) => `${o.mac} oyun · ${o.galibiyet} galibiyet · ${o.puan} puan`;
function kaydet(a, puan, kazan) {
  a.mac++;
  a.puan += puan;
  a.galibiyet += Number(kazan);
  a.seri = kazan ? a.seri + 1 : 0;
  a.rekor = Math.max(a.rekor, a.seri);
  a.enIyi = Math.max(a.enIyi, puan);
}
function guncelle(p, r, i) {
  const puan = r.puan[i],
    kazandi = puan === Math.max(...r.puan) && r.puan.filter((a) => a === puan).length === 1;
  p.gecmis = [r.kod, ...p.gecmis].slice(0, 40);
  if (r.tip === 'hikaye' || r.iptal) return;
  for (const anahtar of ['genel', 'g' + tarih(), 'h' + hafta(), r.tip]) {
    kaydet((p.skor[anahtar] ??= istatistik()), puan, kazandi);
  }
  for (const k of Object.keys(p.skor))
    if (/^[gh]\d+$/.test(k) && !['g' + tarih(), 'h' + hafta()].includes(k)) delete p.skor[k];
}
function turYap(r) {
  const liste = r.aktif;
  r.esler = [];
  for (let i = 0; i < liste.length / 2; i++) {
    const a = liste[i],
      b = liste[liste.length - i - 1];
    if (a !== null && b !== null && a !== b) r.esler.push([a, b]);
  }
  r.turPuan = r.kisiler.map(() => 0);
  r.adim = {};
  r.bitiren = r.kisiler.map((_, i) => i).filter((i) => !r.esler.some((c) => c.includes(i)));
  r.tohum += 7;
}
function turnuva(r, i, v) {
  const asil = r.puan;
  r.puan = r.turPuan;
  const ok = oyna(r, i, v);
  r.puan = asil;
  if (!ok || r.durum !== 'bitti') return ok;
  const kalan = [];
  for (const [a, b] of r.esler) {
    const fark = r.turPuan[a] - r.turPuan[b];
    if (fark === 0 && r.format === 'lig') {
      r.puan[a]++;
      r.puan[b]++;
      continue;
    }
    const kazanan = fark > 0 || (fark === 0 && r.tohum % 2 === 0) ? a : b;
    r.puan[kazanan] += r.format === 'lig' ? 3 : 1;
    kalan.push(kazanan);
  }
  r.not = 'Tur ' + (r.tur + 1) + ' bitti.';
  r.tur++;
  if (r.format === 'eleme') {
    if (r.aktif.length % 2) kalan.push(r.aktif[Math.floor(r.aktif.length / 2)]);
    if (kalan.length === 1) {
      r.puan[kalan[0]] += r.kisiler.length;
      return true;
    }
    r.aktif = kalan;
  } else {
    if (r.tur >= r.aktif.length - 1) return true;
    r.aktif.splice(1, 0, r.aktif.pop());
  }
  r.durum = 'oyun';
  turYap(r);
  return true;
}

// Bütün değişiklikler tek nesnede, eşzamanlı bir depolama işlemi içinde yapılır.
export class Kulup {
  constructor(ctx) {
    this.ctx = ctx;
  }
  async fetch(req) {
    const veri = await req.json();
    const sonuc = this.ctx.storage.transactionSync(() => kulup(this.ctx.storage.kv, veri));
    return Response.json(sonuc);
  }
}
export function kulup(db, { token, query, form }) {
  const q = new URLSearchParams(query);
  const al = (k) => db.get(k),
    yaz = (k, v) => db.put(k, v);
  const uye = (id) => al('u' + id);
  const isim = (id) => uye(id)?.ad || 'Oyuncu';
  const oda = (k) => (/^\d{6}$/.test(k) ? al('o' + k) : null);
  const adres = (k) => kok + '?oda=' + k;
  const hedef = q.get('s') || '';
  const say = Math.max(0, parseInt(q.get('p'), 10) || 0);
  const uyeler = al('uyeler') || [];
  const odalar = al('odalar') || [];
  const id = al('kim' + token);
  let p = id && uye(id);
  const hata = (mesaj) => ({ hata: mesaj });
  const don = (yol) => ({ don: yol });
  const gor = (baslik, icerik, geri = [kok, 'Kulüp']) => ({ baslik, icerik, geri });
  const devam = (a, url) =>
    (say ? b('4', url + '&p=' + (say - 1), 'Önceki') : '') +
    (a.length > (say + 1) * 10 ? b('6', url + '&p=' + (say + 1), 'Sonraki') : '');
  const f = (is, ad, ek = {}, girdi = '', tus = '') =>
    `<form method="post" action="/kulup" accept-charset="utf-8">${gizli('is', is)}${gizli('no', p?.no ?? 0)}${Object.entries(
      ek,
    )
      .map(([k, v]) => gizli(k, v))
      .join(
        '',
      )}${girdi}<p><input type="submit"${tus ? ` accesskey="${tus}"` : ''} value="${e((tus ? tus + ' ' : '') + ad)}"></p></form>`;
  if (!p) {
    if (form?.is === 'kayit') {
      const ad = (form.ad || '').trim();
      if (!/^[a-zA-ZçğıöşüÇĞİÖŞÜ0-9 _-]{2,15}$/.test(ad)) return hata('2–15 harf veya rakam kullan.');
      const anahtar = 'ad' + ad.toLocaleLowerCase('tr');
      if (al(anahtar)) return hata('Bu ad kullanılıyor. Başka ad seç.');
      const yeni = uyeler.length + 1;
      yaz('kim' + token, yeni);
      yaz(anahtar, yeni);
      yaz('uyeler', [...uyeler, yeni]);
      yaz('u' + yeni, {
        id: yeni,
        no: 1,
        ad,
        son: Date.now(),
        skor: {},
        gecmis: [],
        engelli: [],
        davet: [],
        odalar: [],
      });
      return don(kok);
    }
    return gor(
      'Oyuncu ol',
      kutu('Bir takma ad seç. Bu telefon seni çerezle hatırlar. Gerçek ad veya telefon yazma.') +
        '<div>' +
        f('kayit', 'Kaydet', {}, alan('ad', 'Takma ad', 15)) +
        '</div>' +
        link('/kapisma', 'Kayıtsız kapışma'),
      ['/', 'Ana sayfa'],
    );
  }
  const engel = (k) => p.engelli.includes(k) || uye(k)?.engelli.includes(id);
  const zaman = Date.now();
  const pano = al('pano') || [];
  const oku = (k) => al('m' + k);
  if (zaman - p.son > 30000) {
    p.son = zaman;
    yaz('u' + id, p);
  }
  const duzenle = (k, fn) => {
    const u = k === id ? p : uye(k);
    fn(u);
    yaz('u' + k, u);
  };
  function yeniOda(tip, ozel, format = '', komik = false) {
    let kod;
    do {
      kod = String(100000 + (sayi() % 900000));
    } while (oda(kod));
    const r = { tip, ozel, format, komik, kod, kisiler: [id], durum: 'bekle', zaman, tohum: yeniTohum() };
    yaz('o' + kod, r);
    yaz('odalar', [kod, ...odalar].slice(0, 300));
    p.odalar = [kod, ...p.odalar];
    return r;
  }
  const kapat = (r) => {
    for (const [i, k] of r.kisiler.entries()) {
      duzenle(k, (u) => {
        u.odalar = u.odalar.filter((a) => a !== r.kod);
        guncelle(u, r, i);
      });
    }
  };
  const r = oda(form?.kod || q.get('oda'));
  const i = r?.kisiler.indexOf(id) ?? -1;
  if (form) {
    if (+form.no !== p.no) return hata('Bu sayfa eski. Kulüpten oyunu yeniden aç.');
    const is = form.is;
    const basarili = (yol) => {
      p.no++;
      yaz('u' + id, p);
      return don(yol);
    };
    if (is === 'kur' && Object.hasOwn(oyunlar, form.tip)) {
      const format = form.tip === 'bilgi' && ['lig', 'eleme'].includes(form.format) ? form.format : '';
      const komik = form.tip === 'soz' && form.komik === '1';
      return basarili(adres(yeniOda(form.tip, form.ozel === '1', format, komik).kod));
    }
    const k = Number(form.kisi);
    if (is === 'engel' && k !== id && uye(k)) {
      p.engelli = p.engelli.includes(k) ? p.engelli.filter((a) => a !== k) : [...p.engelli, k];
      p.davet = p.davet.filter((d) => d.kim !== k);
      return basarili(kok + '?s=uyeler');
    }
    if (is === 'paylas') {
      const metin = (form.metin || '').trim();
      if (!metin || metin.length > 200 || zaman - (p.yazi || 0) < 2000)
        return hata('1–200 karakter yaz. İki gönderi arasında 2 saniye bekle.');
      const kod = (al('sonMesaj') || 0) + 1;
      yaz('sonMesaj', kod);
      const yanit = oku(+form.yanit);
      if (yanit && engel(yanit.id)) return hata('Bu gönderi kapalı.');
      const tur = ['anket', 'duyuru'].includes(form.tur) ? form.tur : 'sohbet';
      yaz('m' + kod, { kod, id, metin, tur, yanit: yanit?.kod, zaman, oy: {}, begen: [] });
      pano.unshift(kod);
      if (pano.length > 300) db.delete('m' + pano.pop());
      yaz('pano', pano);
      p.yazi = zaman;
      return basarili(kok + '?s=pano');
    }
    if (['sil', 'begen', 'oy'].includes(is)) {
      const m = oku(+form.m);
      if (!m || engel(m.id)) return hata('Gönderi bulunamadı.');
      if (is === 'sil') {
        if (m.id !== id) return hata('Yalnız kendi yazını silebilirsin.');
        db.delete('m' + m.kod);
        yaz(
          'pano',
          pano.filter((k) => k !== m.kod),
        );
      } else {
        if (is === 'oy' && m.tur === 'anket' && ['1', '2'].includes(form.v)) m.oy[id] = form.v;
        if (is === 'begen') m.begen = m.begen.includes(id) ? m.begen.filter((k) => k !== id) : [...m.begen, id];
        yaz('m' + m.kod, m);
      }
      return basarili(kok + '?s=pano');
    }
    if (!r) return hata('Oda kodu bulunamadı.');
    if (
      is === 'katil' &&
      i < 0 &&
      r.durum === 'bekle' &&
      !r.kisiler.some(engel) &&
      (!iki.includes(r.tip) || r.kisiler.length < 2)
    ) {
      r.kisiler.push(id);
      p.odalar.unshift(r.kod);
      p.davet = p.davet.filter((d) => d.kod !== r.kod);
    } else if (i < 0) return hata('Oda dolu veya oyun başladı.');
    else if (is === 'davet' && r.durum === 'bekle' && uye(k) && !engel(k) && !r.kisiler.includes(k)) {
      duzenle(k, (u) => {
        u.davet = [{ kim: id, kod: r.kod }, ...u.davet.filter((a) => a.kod !== r.kod)].slice(0, 20);
      });
    } else if (is === 'basla' && i === 0 && r.durum === 'bekle' && r.kisiler.length >= 2) {
      baslat(r);
      if (r.format) {
        r.aktif = karistir(
          r.kisiler.map((_, i) => i),
          uretec(r.tohum),
        );
        if (r.format === 'lig' && r.aktif.length % 2) r.aktif.push(null);
        turYap(r);
      }
    } else if (is === 'cik' && r.durum === 'bekle') {
      r.kisiler.splice(i, 1);
      p.odalar = p.odalar.filter((a) => a !== r.kod);
      if (!r.kisiler.length) {
        r.durum = 'bitti';
        r.puan = [];
        r.iptal = true;
      }
      yaz('o' + r.kod, r);
      return basarili(kok);
    } else if (is === 'iptal' && r.durum === 'oyun' && (i === 0 || zaman - r.zaman > 86400000)) {
      r.iptal = true;
      r.durum = 'bitti';
      kapat(r);
    } else if (is === 'rovans' && r.durum === 'bitti') {
      const yeni = yeniOda(r.tip, true, r.format, r.komik);
      for (const a of r.kisiler)
        if (a !== id && !engel(a))
          duzenle(a, (u) => {
            u.davet = [{ kim: id, kod: yeni.kod }, ...u.davet].slice(0, 20);
          });
      return basarili(adres(yeni.kod));
    } else if (is === 'oyna' && sirada(r, i)) {
      if (r.tip === 'soz' && (form.tur !== String(r.tur) || form.kart !== String(r.pasSayisi)))
        return basarili(adres(r.kod));
      if (!(r.format ? turnuva : oyna)(r, i, form.v || ''))
        return r.tip === 'soz'
          ? basarili(adres(r.kod) + '&tekrar=1')
          : hata('Geçersiz hamle. Geri dönüp kurallara bak.');
      if (r.durum === 'bitti') kapat(r);
    } else return hata('Bu işlem artık geçerli değil.');
    r.zaman = zaman;
    yaz('o' + r.kod, r);
    return basarili(adres(r.kod));
  }
  const oyuncular = () => uyeler.map(uye);
  if (q.has('oda')) {
    if (!r) return gor('Oda', kutu('Kod bulunamadı.'));
    const baslik =
      r.format === 'lig' ? 'Lig turnuvası' : r.format === 'eleme' ? 'Eleme turnuvası' : oyunlar[r.tip];
    let html = kutu('Oda ' + r.kod + ' · ' + r.kisiler.length + ' kişi' + (r.komik ? ' · Komik karışım' : ''));
    if (i < 0)
      return gor(
        baslik,
        html +
          kutu(kural(r.tip)) +
          (r.durum === 'bekle' ? f('katil', 'Katıl', { kod: r.kod }) : kutu('Oyun başladı.')),
      );
    const dugme = (is, ad, ek = {}, alanlar = '', tus = '') => f(is, ad, { kod: r.kod, ...ek }, alanlar, tus);
    const kur = link(kok + '?s=kural&tip=' + r.tip + '&don=' + r.kod, 'Nasıl oynanır?');
    if (r.durum === 'bekle') {
      html +=
        kutu(kural(r.tip)) +
        kutu('Kurucu ' + isim(r.kisiler[0]) + '. Kodu paylaş. Diğerleri Katıl seçsin. 5 ile yenile.');
      if (i === 0 && r.kisiler.length > 1) html += dugme('basla', 'Başlat', {}, '', '1');
      html += kur + link(kok + '?s=uyeler&davet=' + r.kod, 'Oyuncu davet et') + dugme('cik', 'Odadan çık');
    } else if (r.durum === 'oyun') {
      if (r.format) {
        const es = r.esler.find((c) => c.includes(i));
        html += kutu(
          'Tur ' +
            (r.tur + 1) +
            (es ? ' · Rakip ' + isim(r.kisiler[es.find((a) => a !== i)]) : ' · Bu tur dışarıdasın'),
        );
      }
      if (r.not) html += kutu(r.not);
      const ben = sirada(r, i);
      const tahta = ['xox', 'dort', 'satranc', 'dama'].includes(r.tip);
      if (r.tip === 'soz') {
        if (ben && q.has('tekrar')) html += kutu(i === r.sira
          ? 'İpucu çok kısa veya yasaklı söz içeriyor. Başka türlü anlat.'
          : 'Bir tahmin yaz.');
        html += sozEkrani(r, i, isim, dugme, alan);
      } else if (ben || tahta) {
        const g = gorunum(r, i);
        if (g.tahta) {
          const d = g.en;
          const satirlar = [];
          for (let k = 0; k < g.tahta.length; k += d) {
            const s = g.tahta.slice(k, k + d).map((x, j) => (d === 3 && x === '-' ? k + j + 1 : x));
            satirlar.push((d === 8 ? 8 - k / d + ' ' : '') + s.join(' '));
          }
          if (d === 8) satirlar.push('  a b c d e f g h');
          if (d === 7) satirlar.push('1 2 3 4 5 6 7');
          html += '<pre style="font:11px/1.6 monospace">' + e(satirlar.join('\n')) + '</pre>';
        }
        if (ben) {
          html += kutu('Sıra sende · ' + g.m);
          if (g.a)
            html += g.a
              .map((a, k) =>
                dugme(
                  'oyna',
                  r.tip === 'penalti'
                    ? ['Sol üst', 'Üst', 'Sağ üst', 'Sol', 'Orta', 'Sağ', 'Sol alt', 'Alt', 'Sağ alt'][k]
                    : a,
                  { v: k + 1 },
                  '',
                  k + 1,
                ),
              )
              .join('');
          else html += dugme('oyna', 'Oyna', {}, alan('v', 'Hamlen', 140, g.sayi));
        }
      }
      if (!ben && r.tip !== 'soz') html += kutu('Bekle. 5 ile yenile.');
      html += kur;
      if (i === 0 || zaman - r.zaman > 86400000)
        html += q.get('iptal')
          ? dugme('iptal', 'Evet, puansız bitir')
          : link(adres(r.kod) + '&iptal=1', 'Oyunu durdur');
    } else {
      const en = Math.max(...r.puan);
      html += kutu(
        r.iptal
          ? 'İptal edildi'
          : r.tip === 'hikaye'
            ? 'Hikâye tamamlandı'
            : r.puan.filter((a) => a === en).length > 1
              ? 'Zirve paylaşıldı'
              : 'Kazanan ' + isim(r.kisiler[r.puan.indexOf(en)]),
      );
      if (r.not) html += kutu(r.not);
      html += kur + dugme('rovans', 'Rövanş daveti') + link(kok + '?s=puan', 'Sıralama');
    }
    if (r.tip === 'hikaye' && r.durum === 'oyun' && r.liste.length) html += kutu('Son cümle · ' + r.liste.at(-1));
    if (['hikaye', 'zincir', 'komik', 'sehir'].includes(r.tip) && r.liste?.length) {
      const l = r.liste;
      html +=
        sira(l, say)
          .map((a, j) => kutu(say * 10 + j + 1 + '. ' + a))
          .join('') + devam(l, adres(r.kod));
    }
    html +=
      sira(r.kisiler, say)
        .map((k, j) => {
          const n = say * 10 + j;
          return kutu(
            isim(k) +
              (i === n ? ' (sen)' : '') +
              (r.puan ? ' · ' + r.puan[n] : '') +
              (sirada(r, n) ? ' · oynuyor' : ''),
          );
        })
        .join('') + devam(r.kisiler, adres(r.kod));
    return { ...gor(baslik, html), yenile: !(r.tip === 'penalti' && sirada(r, i)) };
  }
  if (hedef === 'kur' || hedef === 'ikili') {
    const adlar = Object.keys(oyunlar).filter((t) => t !== 'soz' && iki.includes(t) === (hedef === 'ikili'));
    if (hedef === 'kur') adlar.unshift('soz');
    return gor(
      'Oda kur',
      link(
        kok + '?s=' + (hedef === 'kur' ? 'ikili' : 'kur'),
        hedef === 'kur' ? 'İki kişilik oyunlar' : 'Grup oyunları',
      ) +
        sira(adlar, say)
          .map((t) => link(kok + '?s=kural&tip=' + t, oyunlar[t]))
          .join('') +
        devam(adlar, kok + '?s=' + hedef),
    );
  }
  if (hedef === 'kural' && Object.hasOwn(oyunlar, q.get('tip'))) {
    const t = q.get('tip'),
      format = ['lig', 'eleme'].includes(q.get('format')) ? q.get('format') : '';
    const d = oda(q.get('don'));
    return gor(
      oyunlar[t],
      kutu(kural(t)) +
        kutu(iki.includes(t) ? '2 kişi.' : 'En az 2 kişi. Kurucu başlatana kadar herkes katılabilir.') +
        kutu('5 ile yenile. Çıkarsan Kulüp > Oyunlarım. Aynı telefonda çerezleri koru.') +
        (d
          ? link(adres(d.kod), 'Odama dön')
          : f('kur', 'Açık oda kur', { tip: t, format }) +
            f('kur', 'Özel oda kur', { tip: t, format, ozel: 1 }) +
            (t === 'soz' ? kutu('Yalnız komik kartlarla') +
              f('kur', 'Komik açık oda', { tip: t, komik: 1 }) +
              f('kur', 'Komik özel oda', { tip: t, komik: 1, ozel: 1 }) : '') +
            kutu('Açık oda listelenir. Özel odaya kodu bilen katılır.')),
      d ? [adres(d.kod), 'Odaya dön'] : undefined,
    );
  }
  if (hedef === 'turnuva')
    return gor(
      'Turnuva',
      kutu(
        'Her eşleşme 5 sorudur. Tek kalan oyuncu o turu atlar. Lig galibiyeti 3, beraberlik 1 puan. Elemede beraberlik kurayla çözülür. Son kazanan katılımcı sayısı kadar bonus alır.',
      ) +
        b(1, kok + '?s=kural&tip=bilgi&format=lig', 'Herkesle lig') +
        b(2, kok + '?s=kural&tip=bilgi&format=eleme', 'Eleme usulü'),
    );
  if (['acik', 'ben', 'gecmis'].includes(hedef)) {
    const liste = (hedef === 'acik' ? odalar : hedef === 'ben' ? p.odalar : p.gecmis)
      .map(oda)
      .filter(
        (a) =>
          a &&
          (hedef !== 'acik' ||
            (!a.ozel &&
              a.durum === 'bekle' &&
              !a.kisiler.some(engel) &&
              (!iki.includes(a.tip) || a.kisiler.length < 2))),
      );
    return gor(
      hedef === 'acik' ? 'Açık odalar' : hedef === 'ben' ? 'Oyunlarım' : 'Geçmiş',
      (sira(liste, say)
        .map((a) =>
          link(
            adres(a.kod),
            oyunlar[a.tip] +
              ' ' +
              a.kod +
              ' · ' +
              a.kisiler.length +
              ' kişi' +
              (sirada(a, a.kisiler.indexOf(id)) ? ' · sıra sende' : ''),
          ),
        )
        .join('') || kutu('Henüz oda yok.')) + devam(liste, kok + '?s=' + hedef),
    );
  }
  if (hedef === 'uyeler') {
    const d = oda(q.get('davet')),
      liste = oyuncular().filter((u) => u.id !== id);
    return gor(
      'Oyuncular',
      kutu('Son 3 dakikada gelenler aktif görünür.') +
        sira(liste, say)
          .map(
            (u) =>
              '<div>' +
              e(u.ad) +
              (zaman - u.son < 180000 ? ' · aktif' : '') +
              (d && d.kisiler.includes(id) && !d.kisiler.includes(u.id) && !engel(u.id)
                ? f('davet', 'Davet et', { kod: d.kod, kisi: u.id })
                : '') +
              f('engel', p.engelli.includes(u.id) ? 'Engeli kaldır' : 'Engelle', { kisi: u.id }) +
              '</div>',
          )
          .join('') +
        devam(liste, kok + '?s=uyeler' + (d ? '&davet=' + d.kod : '')),
    );
  }
  if (hedef === 'puan') {
    const tur = q.get('tur');
    const key =
      tur === 'gun'
        ? 'g' + tarih()
        : tur === 'hafta'
          ? 'h' + hafta()
          : Object.hasOwn(oyunlar, tur)
            ? tur
            : 'genel';
    const liste = oyuncular()
      .filter((u) => u.skor[key])
      .sort((a, b) => b.skor[key].puan - a.skor[key].puan);
    const secim =
      '<form action="/kulup">' +
      gizli('s', 'puan') +
      '<select name="tur" style="width:95%">' +
      Object.entries(oyunlar)
        .map(([t, v]) => `<option value="${t}">${e(v)}</option>`)
        .join('') +
      '</select><input type="submit" value="Göster"></form>';
    const lider = liste[0]?.skor[key]?.puan;
    const sampiyon = liste
      .filter((u) => u.skor[key].puan === lider)
      .map((u) => u.ad)
      .slice(0, 5);
    const rekortmen = [...liste].sort((a, b) => b.skor[key].rekor - a.skor[key].rekor)[0];
    return gor(
      'Sıralama',
      (sampiyon.length
        ? kutu(
            (tur === 'gun' ? 'Günün lideri' : tur === 'hafta' ? 'Haftanın lideri' : 'Lider') +
              ' · ' +
              sampiyon.join(', '),
          )
        : '') +
        (rekortmen ? kutu('En uzun seri · ' + rekortmen.ad + ' ' + rekortmen.skor[key].rekor) : '') +
        b(1, kok + '?s=puan&tur=gun', 'Günlük') +
        b(2, kok + '?s=puan&tur=hafta', 'Haftalık') +
        b(3, kok + '?s=puan', 'Genel') +
        secim +
        kutu(oyunlar[key] || { gun: 'Bugün', hafta: 'Bu hafta' }[tur] || 'Tüm zamanlar') +
        (sira(liste, say)
          .map((u, j) => kutu(say * 10 + j + 1 + '. ' + u.ad + ' · ' + u.skor[key].puan))
          .join('') || kutu('Henüz skor yok.')) +
        devam(liste, kok + '?s=puan&tur=' + encodeURIComponent(tur || '')),
    );
  }
  if (hedef === 'profil') {
    const a = p.skor.genel || istatistik();
    return gor(
      p.ad,
      kutu(ozet(a)) +
        kutu('Seviye ' + (1 + Math.floor(a.puan / 20)) + ' · En iyi puan ' + a.enIyi) +
        kutu('Seri ' + a.seri + ' · Rekor ' + a.rekor) +
        kutu(
          'Rozetler ' +
            ([
              a.mac && 'İlk tur',
              a.galibiyet && 'İlk zafer',
              a.rekor >= 3 && 'Seri ustası',
              a.mac >= 20 && 'Müdavim',
            ]
              .filter(Boolean)
              .join(', ') || 'İlk oyununu tamamla.'),
        ) +
        link(kok + '?s=gecmis', 'Geçmiş') +
        Object.keys(oyunlar)
          .filter((k) => p.skor[k])
          .map((k) => kutu(oyunlar[k] + ' · ' + ozet(p.skor[k])))
          .join(''),
    );
  }
  if (hedef === 'pano') {
    if (say === 0) {
      p.okudu = pano[0] || 0;
      yaz('u' + id, p);
    }
    const ms = pano.map(oku).filter((m) => m && !engel(m.id));
    const gunluk = [
      'En iyi deplasman neresi?',
      'Bir yetenek seçsen ne olurdu?',
      'En sevdiğin tatlı?',
      'Bugün ne dinlerdin?',
      'Bir günlüğüne hangi şehre giderdin?',
      'En komik film?',
      'Favori oyun?',
    ];
    return gor(
      'Grup panosu',
      b(1, kok + '?s=yaz', 'Yaz veya anket aç') +
        kutu('Günün sorusu · ' + gunluk[tarih() % 7]) +
        sira(ms, say)
          .map((m) => {
            const alinti = oku(m.yanit);
            return (
              '<div><b>' +
              e(isim(m.id)) +
              '</b> ' +
              e(zamanYaz(new Date(m.zaman))) +
              (m.tur === 'duyuru' ? ' · Duyuru' : '') +
              (alinti && !engel(alinti.id) ? '<p>Yanıt · ' + e(alinti.metin.slice(0, 40)) + '</p>' : '') +
              '<p>' +
              e(m.metin) +
              '</p>' +
              (m.tur === 'anket'
                ? ['Evet', 'Hayır']
                    .map((a, i) =>
                      f('oy', a + ' ' + Object.values(m.oy).filter((y) => +y === i + 1).length, {
                        m: m.kod,
                        v: i + 1,
                      }),
                    )
                    .join('')
                : '') +
              `<a href="/kulup?s=yaz&amp;m=${m.kod}">Yanıtla</a>` +
              f('begen', (m.begen.includes(id) ? 'Geri al ' : 'Beğen ') + m.begen.length, { m: m.kod }) +
              (m.id === id ? f('sil', 'Sil', { m: m.kod }) : '') +
              '</div>'
            );
          })
          .join('') +
        devam(ms, kok + '?s=pano'),
    );
  }
  if (hedef === 'yaz') {
    const mesaj = oku(+q.get('m'));
    const yanit = mesaj && !engel(mesaj.id) ? mesaj.kod : '';
    return gor(
      'Gruba yaz',
      kutu('Herkes okur. Özel bilgi yazma.') +
        (yanit ? kutu(mesaj.metin) : '') +
        f(
          'paylas',
          'Gönder',
          { yanit },
          '<select name="tur"><option value="sohbet">Mesaj</option><option value="anket">Anket</option><option value="duyuru">Duyuru</option></select><textarea name="metin" rows="3" cols="10" maxlength="200"></textarea>',
        ) +
        ['Hazırım', 'Bir tur daha?', 'İyi oyundu!'].map((m) => f('paylas', m, { metin: m, yanit })).join(''),
      [kok + '?s=pano', 'Pano'],
    );
  }
  const davet = p.davet.filter((d) => oda(d.kod)?.durum === 'bekle' && !engel(d.kim));
  const bekle = p.odalar.filter((k) => {
    const a = oda(k);
    return a && sirada(a, a.kisiler.indexOf(id));
  });
  const yeni = pano.filter((k) => k > (p.okudu || 0) && !engel(oku(k).id) && oku(k).id !== id);
  return gor(
    'Kulüp',
    kutu(p.ad + ' · ' + bekle.length + ' sıra sende') +
      davet.map((d) => link(adres(d.kod), isim(d.kim) + ' davet etti')).join('') +
      b(1, kok + '?s=kur', 'Oda kur') +
      link('/soz', 'Söz Sırası · Yasaklı kelimeler') +
      '<form action="/kulup">' +
      alan('oda', '6 haneli oda', 6, true) +
      '<input type="submit" value="Katıl"></form>' +
      b(2, kok + '?s=acik', 'Açık odalar') +
      b(3, kok + '?s=ben', 'Oyunlarım') +
      b(4, kok + '?s=pano', 'Grup · ' + yeni.length + ' yeni') +
      b(6, kok + '?s=turnuva', 'Turnuva') +
      b(7, kok + '?s=puan', 'Sıralama') +
      b(8, kok + '?s=profil', 'Profilim') +
      b(9, kok + '?s=uyeler', 'Oyuncular') +
      link('/kapisma', 'Kodlu kapışma') +
      link('/oyun', 'Tek kişilik oyunlar') +
      link('/futbol', 'Futbol') +
      link('/okuma', 'Okuma') +
      link('/ayar', 'Ayarlar') +
      link('/kilavuz', 'Nasıl oynanır?') +
      kutu(
        'Oda kur, kodu arkadaşına söyle. Katılınca 5 ile yenile ve başlat. Sıranı Oyunlarım bölümünden takip et.',
      ),
    ['/', 'Ana sayfa'],
  );
}

export async function kulupIstegi(istek, env) {
  if (!env.KULUP)
    return { baslik: 'Kulüp', icerik: kutu('Oda servisi bağlı değil.') + link('/kapisma', 'Kodlu kapışma') };
  const url = new URL(istek.url);
  const eski = istek.headers.get('cookie')?.match(/(?:^|;\s*)oyuncu=([a-f0-9-]{36})(?:;|$)/)?.[1];
  const token = eski || crypto.randomUUID();
  if (
    istek.method === 'POST' &&
    (!eski || (istek.headers.get('origin') && istek.headers.get('origin') !== url.origin))
  )
    return { hata: 'Kulübü yeniden aç.' };
  const form = istek.method === 'POST' ? Object.fromEntries(await istek.formData()) : null;
  if (form && Object.values(form).some((v) => typeof v !== 'string' || v.length > 256))
    return { hata: 'Yazıyı kısalt.' };
  const stub = env.KULUP.get(env.KULUP.idFromName('arkadaslar'));
  const r = await stub.fetch('https://kulup.local/', {
    method: 'POST',
    body: JSON.stringify({ token, query: url.search, form }),
  });
  if (!r.ok) throw Error('Kulüp kapalı');
  const veri = await r.json();
  if (!eski)
    veri.cerez =
      'oyuncu=' +
      token +
      '; Path=/kulup; HttpOnly; Max-Age=7776000; SameSite=Lax' +
      (url.protocol === 'https:' ? '; Secure' : '');
  return veri;
}

