export function kacis(deger) {
  return String(deger).replace(
    /[&<>"']/g,
    (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[k],
  );
}

export function kisalt(metin, sinir) {
  if (metin.length <= sinir) return metin;
  const parca = metin.slice(0, sinir);
  const bosluk = parca.lastIndexOf(' ');
  return `${(bosluk > 0 ? parca.slice(0, bosluk) : parca).replace(/[.,;:]+$/, '')}…`;
}

const saatBicimi = new Intl.DateTimeFormat('tr-TR', {
  timeZone: 'Europe/Istanbul',
  day: 'numeric',
  month: 'long',
  hour: '2-digit',
  minute: '2-digit',
});

export const zamanYaz = (tarih) => saatBicimi.format(tarih);

/** Uzun metni, paragrafları bölmeden parçalara ayırır. */
export function parcala(paragraflar, sinir) {
  const parcalar = [[]];
  let boy = 0;
  for (const p of paragraflar) {
    if (boy && boy + p.length > sinir) {
      parcalar.push([]);
      boy = 0;
    }
    parcalar.at(-1).push(p);
    boy += p.length;
  }
  return parcalar;
}

/** Numarası görünen, tuşla açılabilen büyük bağlantı. */
export const baglanti = (tus, hedef, ad) =>
  `<a href="${kacis(hedef)}" accesskey="${tus}">${tus} ${kacis(ad)}</a><br>`;

// Yayın anını Türkiye saatiyle gün, ay, yıl, saat ve dakika olarak yazar.
function yayinZamani(surum) {
  const t = new Date(surum ?? NaN);
  if (Number.isNaN(t.getTime())) return '';
  const yaz = (secenek) => new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', ...secenek }).format(t);
  return yaz({ day: 'numeric', month: 'long', year: 'numeric' }) + ' ' + yaz({ hour: '2-digit', minute: '2-digit' });
}

/**
 * geri: [adres, ad] üst bölüm bağlantısı. yenile: 5 tuşuyla yenileme sunulsun mu
 * (5'i başka işe kullanan sayfalar kapatır).
 */
export function sayfa({
  baslik,
  adres,
  icerik,
  zaman = '',
  geri,
  yenile = true,
  anaYok = false,
  ekran = '000',
  surum,
  misafir = false,
}) {
  const ana = misafir ? '/menu' : '/';
  const anaEkran = ['/', '/hafif', '/menu'].includes(adres.pathname);
  if (misafir && (!geri || geri[0] === '/')) geri = [ana, 'Menü'];
  let menu = '';
  if (yenile) {
    // "y" değeri, telefonun eski sayfayı önbellekten göstermesini önler
    const hedef = new URL(adres);
    if (hedef.pathname === '/hafif') hedef.pathname = ana;
    hedef.searchParams.delete('ok');
    hedef.searchParams.set('y', Math.floor(Date.now() / 1000).toString(36));
    menu += baglanti('5', hedef.pathname + hedef.search, 'Yenile');
  }
  if (!anaEkran) {
    menu += baglanti('#', geri?.[0] ?? '/', geri ? `Geri: ${geri[1]}` : 'Geri');
    if (!anaYok) menu += baglanti('0', ana, 'Ana sayfa');
  }

  // Uzun sayfalarda aşağı inmeden geri dönebilmek için üstte de bağlantı durur
  const ust =
    anaEkran
      ? ''
      : `<div class="u"><a href="${kacis(geri?.[0] ?? '/')}">&lt; Geri</a> | <a href="${ana}">Ana sayfa</a></div>\n`;

  const yayin = anaEkran && baslik === 'Gündem' ? yayinZamani(surum) : '';
  const tarih = yayin ? '<div class="k">Site güncellemesi<br>' + yayin + '</div>' : '';
  // Eski tarayıcılarda da çalışan tek şablon. Normal görünüm ek stil taşımaz.
  const renk = ekran[0] === '1' ? ' bgcolor="#10191c" text="#ffffff" link="#9ddcff" vlink="#9ddcff"' : '';
  const buyuk = ekran[1] === '1';
  const saat = zaman ? '<div>Güncellendi: ' + kacis(zaman) + '</div>' : '';
  const ad = kacis(baslik);
  return `<!DOCTYPE html><html lang="tr"><head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${ad}</title></head><body${renk}>${buyuk ? '<font size="4">' : ''}<b>${ad}</b><br>${ust}${icerik}${saat}${menu}${buyuk ? '</font>' : ''}${tarih}</body></html>`;
}
