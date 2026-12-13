import { temizle } from './kaynaklar.js';
import { kacis, baglanti } from './sayfa.js';
import { satir } from './rehber.js';

export const yerel = {
  bir: [142, '1. Lig'],
  iki: [976, '2. Lig'],
  uc: [971, '3. Lig'],
  kupa: [598, 'Türkiye Kupası'],
};
export function tffCoz(html) {
  const gruplar = [...html.matchAll(/grupID=(\d+)#hmac[^>]*>([^<]+)/gi)].map((m) => [m[1], temizle(m[2])]);
  const maclar = [],
    puan = [];
  const gorulen = new Set();
  for (const m of html.matchAll(/<tr\b[^>]*>((?:(?!<tr\b)[\s\S])*?)<\/tr>/gi)) {
    const row = m[1];
    if (row.length > 12000) continue;
    const id = row.match(/macId=(\d+)/i)?.[1];
    if (!id && !row.includes('kulupID') && !row.includes('kulupId') && !/puan|cetvel/i.test(row)) continue;
    const s = temizle(row)
      .replace(/ Detaylar$/i, '')
      .trim();
    if (id) {
      if (!gorulen.has(id) && /^\d{1,2}(?:\.\d{1,2}\.|\s+\S+\s+)20\d{2}/.test(s)) {
        maclar.push(s);
        gorulen.add(id);
      }
    } else if (/^\d+\. ?/.test(s) && !s.includes('Devre') && /(\s-?\d+){8}$/.test(s)) {
      const a = s.split(' ');
      puan.push(a.slice(0, -8).join(' ') + ' · ' + a.at(-8) + ' maç, ' + a.at(-1) + ' puan');
    }
  }
  return { gruplar, maclar, puan };
}
export async function federasyon(q) {
  const k = q.get('tff'),
    [id, baslik] = yerel[k];
  const g = q.get('grup');
  const grup = /^\d{1,6}$/.test(g) ? g : '';
  const adres = '/futbol?tff=' + k;
  const yol = adres + (grup ? '&grup=' + grup : '');
  const geri = ['/futbol?is=lig', 'Ligler'];
  let icerik = '<div>Kaynak · TFF</div>';
  try {
    const r = await fetch('https://www.tff.org/default.aspx?pageID=' + id + (grup ? '&grupID=' + grup : ''), {
      signal: AbortSignal.timeout(6500),
      cf: { cacheEverything: true, cacheTtl: 600 },
    });
    if (!r.ok) throw Error();
    const veri = await r.arrayBuffer();
    const html = new TextDecoder('windows-1254').decode(veri);
    const { gruplar, maclar, puan } = tffCoz(html);
    icerik += gruplar.map(([no, ad]) => satir(adres + '&grup=' + no, 'Grup ' + ad)).join('');
    const tablo = q.has('puan');
    const liste = tablo ? puan : maclar;
    const n = Math.max(0, Math.min(parseInt(q.get('p'), 10) || 0, Math.ceil(liste.length / 10) - 1));
    if (k !== 'kupa')
      icerik += baglanti(1, tablo ? yol : yol + '&puan=1', tablo ? 'Haftanın maçları' : 'Puan durumu');
    icerik += tablo ? '<div>Genel sıralama</div>' : '<div>Yayımlanan maçlar</div>';
    icerik +=
      liste
        .slice(n * 10, n * 10 + 10)
        .map((x) => '<div>' + kacis(x) + '</div>')
        .join('') || '<div>Bu bölümde veri yok.</div>';
    const sayfa = yol + (tablo ? '&puan=1' : '') + '&p=';
    if ((n + 1) * 10 < liste.length) icerik += baglanti(6, sayfa + (n + 1), 'Devamı');
    if (n) icerik += baglanti(4, sayfa + (n - 1), 'Önceki');
  } catch {
    icerik += '<div>TFF verisi şu an alınamadı. 5 ile tekrar dene.</div>';
  }
  return { baslik, icerik, geri };
}
