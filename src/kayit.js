import { baglanti, zamanYaz, kacis } from './sayfa.js';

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
${secim ? `<b>Sen kimsin?</b>${adlar.map((k) => `<p><label><input type="radio" name="kim" value="${kacis(k)}"${k === kim ? ' checked' : ''}> ${kacis(k)}</label></p>`).join('')}` : ''}
<p><label>${secim ? 'Mesajın' : 'Notun'}<br><textarea name="metin" rows="3" cols="12" maxlength="${SINIR}"></textarea></label></p>
<p><input type="submit" value="Gönder"></p></form></div>`;

/** Mesaj ve günlük sayfaları aynı yapıdadır. */
async function defter({ tur, baslik, not, secim }, soru, { env, istek }) {
  // Son seçilen "Kimden" hatırlanır
  const adlar = kimler(env);
  const secilen = istek?.headers.get('cookie')?.match(/(?:^|;\s*)kim=([01])/)?.[1];
  const kim = adlar[secilen ?? 0];
  const bildirim = { 1: 'Gönderildi.', 0: 'Boş yazı gönderilmedi.' }[soru.get('ok')];
  if (!env.KAYIT) return { baslik, icerik: '<div>Kayıt alanı tanımlı değil.</div>' };
  if (secim && (soru.has('yaz') || soru.get('ok') === '0')) {
    return {
      baslik: 'Mesaj yaz', geri: ['/mesaj', 'Mesajlar'], yenile: false,
      icerik: (bildirim ? `<div>${bildirim}</div>` : '') + form('/mesaj', true, adlar, kim),
    };
  }
  const imlec = soru.get('c') || undefined;
  const sonuc = await oku(env.KAYIT, tur, imlec).catch(() => null);
  if (!sonuc) return { baslik, icerik: '<div>Şu an alınamadı.</div>' };

  const yazilar = sonuc.yazilar.length
    ? sonuc.yazilar
        .map((y) => {
          const ad = secim ? `<b>${kacis(y.kim)}${secilen && y.kim === kim ? ' (sen)' : ''}</b>` : '';
          const metin = kacis(y.metin).replace(/\n/g, '<br>');
          return `<div style="word-wrap:break-word">${ad}<p>${metin}</p><small>${zamanYaz(new Date(y.zaman))}</small></div>`;
        })
        .join('\n')
    : secim ? '<div>Henüz mesaj yok.</div>' : '<div>Henüz yazı yok.</div>';
  const eski = sonuc.sonraki
    ? baglanti('6', `/${tur}?c=${encodeURIComponent(sonuc.sonraki)}`, 'Daha eski')
    : '';
  const ust = bildirim ? `<div><b>${bildirim}</b></div>\n` : '';
  if (secim) {
    return {
      baslik: imlec ? 'Eski mesajlar' : baslik,
      icerik: ust + baglanti('1', '/mesaj?yaz=1', 'Mesaj yaz') + yazilar + eski,
      ...(imlec && { geri: ['/mesaj', 'Mesajlar'] }),
    };
  }
  return {
    baslik,
    icerik: `${ust}<div class="k">${not}</div>\n${form(`/${tur}`, secim, adlar, kim)}\n${yazilar}\n${eski}`,
    ...(imlec && { geri: [`/${tur}`, 'En yeniler'] }),
  };
}

export const mesajSayfasi = (soru, ortam) =>
  defter(
    { tur: 'mesaj', baslik: 'Mesajlar', secim: true },
    soru,
    ortam,
  );

export const gunlukSayfasi = (soru, ortam) =>
  defter(
    { tur: 'gunluk', baslik: 'Günlük', not: 'Günün nasıl geçti, yaz. Kodu bilen herkes okur; yer ve iş ayrıntısı yazma.', secim: false },
    soru,
    ortam,
  );
