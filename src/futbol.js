import { yerel, federasyon } from './tff.js';
import { baglanti as b, kacis as e, zamanYaz } from './sayfa.js';
import { haberAl } from './kaynaklar.js';

export const ligler = {
  'tur.1': 'Süper Lig',
  'tur.2': '1. Lig',
  'uefa.champions': 'Şampiyonlar Ligi',
  'uefa.europa': 'Avrupa Ligi',
  'uefa.europa.conf': 'Konferans Ligi',
  'eng.1': 'Premier League',
  'esp.1': 'La Liga',
  'ita.1': 'Serie A',
  'ger.1': 'Bundesliga',
  'fra.1': 'Ligue 1',
  'fifa.friendly': 'Milli hazırlık',
  'uefa.nations': 'Uluslar Ligi',
  'fifa.world': 'Dünya Kupası',
};
const link = (adres, ad) => `<div><a href="${e(adres)}">${e(ad)}</a></div>`;
const satir = (x) => `<div>${e(x)}</div>`;
const taban = 'https://site.api.espn.com/apis/';
async function veri(lig, yol) {
  const adres = taban + (yol === 'standings' ? '' : 'site/') + 'v2/sports/soccer/' + lig + '/' + yol;
  const r = await fetch(adres, { signal: AbortSignal.timeout(5500), cf: { cacheEverything: true, cacheTtl: 60 } });
  if (!r.ok) throw Error('Veri yok');
  return r.json();
}
const tarih = (fark) =>
  new Date(Date.now() + 10800000 + 86400000 * fark).toISOString().slice(0, 10).replaceAll('-', '');
const gun = (zaman) => new Date(Date.parse(zaman) + 10800000).toISOString().slice(0, 10).replaceAll('-', '');
const takimlar = (c) =>
  [...c.competitors].sort((a, b) => Number(b.homeAway === 'home') - Number(a.homeAway === 'home'));
const ad = (a) => a.team.displayName;
function mac(c) {
  const [ev, konuk] = takimlar(c);
  const durum = c.status.type.state;
  const skor = durum === 'pre' ? ' - ' : ` ${ev.score} - ${konuk.score} `;
  return `${ad(ev)}${skor}${ad(konuk)} · ${durum === 'post' ? 'Bitti' : durum === 'in' ? c.status.displayClock : 'Başlamadı'}`;
}
const olaylar = {
  goal: 'Gol',
  'goal---header': 'Kafa golü',
  'penalty---scored': 'Penaltı golü',
  'own-goal': 'Kendi kalesine',
  'yellow-card': 'Sarı kart',
  'red-card': 'Kırmızı kart',
  'yellow-red-card': 'İkinci sarı',
  substitution: 'Değişiklik',
};
const istatistik = {
  possessionPct: 'Topla oynama %',
  totalShots: 'Şut',
  shotsOnTarget: 'İsabetli şut',
  wonCorners: 'Korner',
  offsides: 'Ofsayt',
  foulsCommitted: 'Faul',
  saves: 'Kurtarış',
};
function detay(x, adres, sekme) {
  const c = x.header.competitions[0];
  let html =
    satir(mac(c)) +
    satir(zamanYaz(new Date(c.date))) +
    ['Olaylar', 'Kadro', 'İstatistik'].map((s, i) => b(i + 1, adres + '&s=' + i, s)).join('');
  if (sekme === '1')
    return (
      html +
      ((x.rosters || [])
        .map(
          (r) =>
            satir(r.team.displayName) +
            [true, false]
              .map((ilkonbir) =>
                satir(
                  (ilkonbir ? 'İlk 11' : 'Yedekler') +
                    ' · ' +
                    r.roster
                      .filter((o) => o.starter === ilkonbir)
                      .map((o) => o.athlete.displayName)
                      .join(', '),
                ),
              )
              .join(''),
        )
        .join('') || satir('Kadro yok.'))
    );
  if (sekme === '2') {
    const t = x.boxscore?.teams || [];
    if (t.length !== 2) return html + satir('İstatistik yok.');
    return (
      html +
      satir(t.map((a) => a.team.displayName).join(' / ')) +
      Object.entries(istatistik)
        .map(([k, v]) =>
          satir(v + ' ' + t.map((a) => a.statistics.find((y) => y.name === k)?.displayValue ?? '-').join(' / ')),
        )
        .join('')
    );
  }
  const tv = (x.broadcasts || [])
    .filter((a) => a.market?.country === 'tr' || a.region === 'tr')
    .flatMap((a) => a.names || []);
  html += satir(tv.length ? 'Yayın ' + tv.join(', ') : 'Türkiye yayın bilgisi yok.');
  const olay = (x.keyEvents || []).filter((a) => olaylar[a.type.type] || /goal/.test(a.type.type));
  return (
    html +
    (olay
      .map((a) =>
        satir(
          [
            a.clock?.displayValue,
            olaylar[a.type.type] || a.type.text,
            ...(a.participants || []).map((p) => p.athlete?.displayName),
          ].join(' '),
        ),
      )
      .join('') || satir('Henüz olay bilgisi yok.'))
  );
}
export async function futbol(q, { istek }) {
  if (Object.hasOwn(yerel, q.get('tff'))) return federasyon(q);
  const lig = Object.hasOwn(ligler, q.get('l')) ? q.get('l') : 'tur.1';
  const adres = '/futbol?l=' + lig;
  const say = (baslik, icerik, ek = {}) => ({ baslik, icerik, geri: [adres, 'Futbol'], ...ek });
  const is = q.get('is');
  const fav = istek.headers.get('cookie')?.match(/(?:^|;\s*)takim=([a-z0-9.]+)_(\d+)/);
  const takimLig = fav && Object.hasOwn(ligler, fav[1]) ? fav[1] : lig;
  if (!is)
    return say(
      'Futbol',
      link(adres + '&is=lig', ligler[lig] + ' · Lig değiştir') +
        [
          ['1', 'bugun', 'Bugün'],
          ['2', 'canli', 'Canlı'],
          ['3', 'puan', 'Puan tablosu'],
          ['4', 'hafta', '7 günlük fikstür'],
          ['6', 'dun', 'Dün'],
          ['7', 'yarin', 'Yarın'],
          ['8', 'lider', 'Gol ve asist'],
          ['9', 'takim', 'Takımım'],
          ['*', 'haber', 'Transfer ve haber'],
        ]
          .map(([n, k, v]) => b(n, adres + '&is=' + k, v))
          .join('') +
        link('/spor', 'Tüm spor haberleri') +
        satir('Saatler Türkiye saati. 5 ile veriyi yenile. Skorlar gecikebilir.'),
      { geri: undefined },
    );
  if (is === 'lig')
    return say(
      'Lig seç',
      Object.entries(yerel)
        .map(([k, v]) => link('/futbol?tff=' + k, v[1] + ' · TFF'))
        .join('') +
        Object.entries(ligler)
          .map(([k, v]) => link('/futbol?l=' + k, v))
          .join(''),
    );
  const bos = satir('Bu bölüm için veri bulunamadı.');
  try {
    if (is === 'mac' && /^\d{1,12}$/.test(q.get('id'))) {
      const id = q.get('id');
      return say('Maç', detay(await veri(lig, 'summary?event=' + id), adres + '&is=mac&id=' + id, q.get('s')));
    }
    if (is === 'lider') {
      const x = await veri(lig, 'statistics');
      return say(
        'Gol ve asist',
        (x.stats || [])
          .filter((a) => ['goalsLeaders', 'assistsLeaders'].includes(a.name))
          .map(
            (a) =>
              satir(a.name === 'goalsLeaders' ? 'Gol' : 'Asist') +
              a.leaders
                .slice(0, 10)
                .map((o) => satir(o.athlete.displayName + ' · ' + o.value))
                .join(''),
          )
          .join('') || bos,
      );
    }
    if (is === 'puan' || is === 'sec') {
      const x = await veri(lig, 'standings');
      const takim = x.children.flatMap((g) => g.standings?.entries || []);
      return say(
        is === 'sec' ? 'Takım seç' : 'Puan durumu',
        satir(ligler[lig]) +
          (takim
            .map((a) => {
              const sayi = (k) => a.stats.find((z) => z.name === k)?.displayValue ?? '-';
              return is === 'sec'
                ? link(adres + '&is=takim&t=' + a.team.id, ad(a))
                : satir(`${sayi('rank')}. ${ad(a)} · ${sayi('gamesPlayed')} maç, ${sayi('points')} puan`);
            })
            .join('') || bos),
      );
    }
    if (is === 'eksik' && /^\d{1,10}$/.test(q.get('t'))) {
      const x = await veri(lig, 'teams/' + q.get('t') + '/roster');
      const liste = (x.athletes || []).flatMap((a) =>
        (a.injuries || []).map((i) => satir(a.displayName + ' · ' + (i.status || 'Durumu belirsiz'))),
      );
      return say(
        'Eksik oyuncular',
        liste.join('') || satir('Kaynakta sakatlık veya ceza kaydı bulunamadı. Kadro kesinleşmiş olmayabilir.'),
      );
    }
    if (is === 'haber' || is === 'takim' || is === 'transfer') {
      const id = /^\d{1,10}$/.test(q.get('t')) ? q.get('t') : fav?.[2];
      const sec = link(adres + '&is=sec', 'Takım seç');
      if (is === 'takim' && !id) return say('Takımım', sec);
      let html = '',
        isim = '';
      if (is === 'takim') {
        const l = q.has('t') ? lig : takimLig;
        const x = await veri(l, 'teams/' + id + '/schedule?fixture=true');
        isim = x.team.displayName;
        const fikstur = (x.events || [])
          .filter((a) => Date.parse(a.date) > Date.now())
          .slice(0, 5)
          .map((a) => link('/futbol?l=' + l + '&is=mac&id=' + a.id, zamanYaz(new Date(a.date)) + ' ' + a.name))
          .join('');
        html =
          sec +
          satir(isim) +
          (fikstur || satir('Yaklaşan maç bilgisi yok.')) +
          link('/futbol?l=' + l + '&is=eksik&t=' + id, 'Eksik oyuncular');
      }
      const haber = await haberAl('spor');
      const yalın = (a) =>
        a
          .toLocaleLowerCase('tr')
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replaceAll('ı', 'i');
      const anahtar = isim ? yalın(isim.split(' ')[0]) : '';
      if (!isim) html += link(adres + '&is=transfer', 'Transfer haberleri');
      const liste = (haber?.liste || []).filter((a) =>
        isim
          ? yalın(a.baslik + ' ' + a.ozet).includes(anahtar)
          : is === 'transfer'
            ? /transfer|imza|kiralık/i.test(a.baslik + ' ' + a.ozet)
            : /transfer|futbol|lig|kupa|maç|gol|sakat|ceza/i.test(a.baslik + ' ' + a.ozet),
      );
      html +=
        liste
          .map((a) => (a.yol ? link('/oku?b=spor&h=' + encodeURIComponent(a.yol), a.baslik) : satir(a.baslik)))
          .join('') || bos;
      return say(
        isim || 'Futbol haberleri',
        html,
        isim ? { cerez: `takim=${q.has('t') ? lig : takimLig}_${id}; Path=/; Max-Age=2592000; SameSite=Lax` } : {},
      );
    }
    const fark = { dun: -1, yarin: 1 }[is] || 0;
    const ilk = tarih(fark),
      son = tarih(is === 'hafta' ? 6 : fark);
    const gunler = await Promise.allSettled(
      Array.from({ length: is === 'hafta' ? 8 : 2 }, (_, i) =>
        veri(lig, 'scoreboard?dates=' + tarih(fark + i - 1)),
      ),
    );
    const basarili = gunler.filter((g) => g.status === 'fulfilled');
    if (!basarili.length) throw Error('Fikstür yok');
    const x = { events: [...new Map(basarili.flatMap((g) => g.value.events).map((a) => [a.id, a])).values()] };
    const liste = x.events.filter(
      (a) => gun(a.date) >= ilk && gun(a.date) <= son && (is !== 'canli' || a.status.type.state === 'in'),
    );
    const html = liste
      .map((a) => link(adres + '&is=mac&id=' + a.id, zamanYaz(new Date(a.date)) + ' · ' + mac(a.competitions[0])))
      .join('');
    return say(
      ligler[lig],
      satir('ESPN · Türkiye saati') +
        (basarili.length < gunler.length ? satir('Bazı maçlar eksik olabilir.') : '') +
        (html || satir('Bu seçim için maç listelenmedi.')),
      { zaman: zamanYaz(new Date()) },
    );
  } catch {
    return say('Futbol', satir('Kaynağa ulaşılamadı. 5 ile tekrar dene.') + link('/spor', 'Spor haberleri'));
  }
}
