import { zamanYaz, kacis } from './sayfa.js';

const SINIR = 1000; // bir yazının en fazla harf sayısı
const ADET = 8; // bir sayfadaki yazı sayısı
// Gönderen adları ortam ayarından değiştirilebilir: "Birinci,İkinci"
export const kimler = (env) => (env?.KIMLER || 'Telefondaki,Arkadaş').split(',');

// Yeni kayıtlar listede önce gelsin diye anahtar zamanın tersiyle başlar
const anahtar = (tur) =>
  `${tur}:${String(1e13 - Date.now()).padStart(14, '0')}:${Math.random().toString(36).slice(2, 8)}`;

export async function yaz(depo, tur, form, adlar) {
  const metin = String(form?.get('metin') ?? '').trim().slice(0, SINIR);
  if (!metin) return false;
  const kim = adlar.includes(form.get('kim')) ? form.get('kim') : adlar[0];
  await depo.put(anahtar(tur), JSON.stringify({ kim, metin, zaman: Date.now() }));
  return true;
}

async function oku(depo, tur, imlec) {
  const { keys, list_complete: bitti, cursor } = await depo.list({ prefix: `${tur}:`, limit: ADET, cursor: imlec });
  const yazilar = await Promise.all(keys.map((k) => depo.get(k.name, 'json')));
  return { yazilar: yazilar.filter(Boolean), sonraki: bitti ? '' : cursor };
}

const form = (yol, secim, adlar, kim) => `<div><form method="post" action="${yol}" accept-charset="utf-8">
${secim ? `<p>Yazan kim?<br>${adlar.map((k) => `<input type="radio" name="kim" value="${k}"${k === kim ? ' checked' : ''}> ${k}`).join(' ')}</p>` : ''}
<p><textarea name="metin" rows="4" cols="24" maxlength="${SINIR}"></textarea></p>
<p><input type="submit" value="Gönder"></p></form></div>`;

/** Mesaj ve günlük sayfaları aynı yapıdadır. */
async function defter({ tur, baslik, not, secim }, soru, { env, istek }) {
  // Son seçilen "Kimden" hatırlanır
  const adlar = kimler(env);
  const kim = adlar[istek?.headers.get('cookie')?.match(/(?:^|;\s*)kim=([01])/)?.[1] ?? 0];
  const bildirim = { 1: 'Gönderildi.', 0: 'Boş yazı gönderilmedi.' }[soru.get('ok')];
  if (!env.KAYIT) return { baslik, icerik: '<div>Kayıt alanı tanımlı değil.</div>' };
  const imlec = soru.get('c') || undefined;
  const sonuc = await oku(env.KAYIT, tur, imlec).catch(() => null);
  if (!sonuc) return { baslik, icerik: '<div>Şu an alınamadı.</div>' };

  const yazilar = sonuc.yazilar.length
    ? sonuc.yazilar
        .map((y) => `<div><p class="k">${secim ? `<b>${kacis(y.kim)}</b>, ` : ''}${zamanYaz(new Date(y.zaman))}</p><p>${kacis(y.metin).replace(/\n/g, '<br>')}</p></div>`)
        .join('\n')
    : '<div>Henüz yazı yok.</div>';
  const eski = sonuc.sonraki
    ? `<p class="m"><a href="/${tur}?c=${encodeURIComponent(sonuc.sonraki)}">Daha eskiler</a></p>`
    : '';
  const ust = bildirim ? `<div><b>${bildirim}</b></div>\n` : '';
  return {
    baslik,
    icerik: `${ust}<div class="k">${not}</div>\n${form(`/${tur}`, secim, adlar, kim)}\n${yazilar}\n${eski}`,
    ...(imlec && { geri: [`/${tur}`, 'En yeniler'] }),
  };
}

export const mesajSayfasi = (soru, ortam) =>
  defter(
    { tur: 'mesaj', baslik: 'Mesajlaşma', not: 'İki taraf da buradan yazışır. Yeni mesaj var mı diye bakmak için 5.', secim: true },
    soru,
    ortam,
  );

export const gunlukSayfasi = (soru, ortam) =>
  defter(
    { tur: 'gunluk', baslik: 'Günlük', not: 'Günün nasıl geçti, yaz. Kodu bilen herkes okur; yer ve iş ayrıntısı yazma.', secim: false },
    soru,
    ortam,
  );
