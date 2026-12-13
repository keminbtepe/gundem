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
  `<p class="m"><a href="${kacis(hedef)}" accesskey="${tus}">${tus} ${kacis(ad)}</a></p>\n`;

const STIL =
  'body{margin:0;word-wrap:break-word;background:#fff;color:#000;font:15px/1.35 sans-serif}' +
  'h1{margin:0;padding:5px 6px;background:#00525c;color:#fff;font-size:17px}' +
  'h2{margin:0 0 2px;font-size:15px}' +
  'div{padding:6px;border-bottom:1px solid #999}' +
  'p{margin:3px 0}' +
  'a{color:#0033a0}' +
  '.m{margin:0}' +
  '.m a{display:block;padding:7px 6px;border-bottom:1px solid #999;font-size:17px;font-weight:bold}' +
  'a:focus{background:#ffdd00;color:#000}' +
  '.d{font-size:40px;font-weight:bold;line-height:1.1}' +
  '.k{color:#444;font-size:13px}' +
  'img{max-width:100%;height:auto}' +
  '.x td{width:52px;height:44px;text-align:center;font-size:22px}' +
  '.x a{display:block;line-height:44px}' +
  '.sd{border-collapse:collapse;margin-bottom:3px}' +
  '.sd td{width:22px;height:22px;padding:0;text-align:center}' +
  '.sd a{display:block;line-height:22px}' +
  '.h a{display:inline-block;padding:4px 7px;font-size:18px}' +
  'textarea{width:95%}' +
  '.u{background:#eee}' +
  '.u a{font-weight:bold}';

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
  misafir = false,
}) {
  const ana = misafir ? '/kulup' : '/';
  if (misafir && (!geri || geri[0] === '/')) geri = ['/kulup', 'Kulüp'];
  let menu = '';
  if (yenile) {
    // "y" değeri, telefonun eski sayfayı önbellekten göstermesini önler
    const hedef = new URL(adres);
    hedef.searchParams.delete('ok');
    hedef.searchParams.set('y', Math.floor(Date.now() / 1000).toString(36));
    menu += baglanti('5', hedef.pathname + hedef.search, 'Yenile');
  }
  if (adres.pathname !== '/') {
    menu += baglanti('#', geri?.[0] ?? '/', geri ? `Geri: ${geri[1]}` : 'Geri');
    if (!anaYok) menu += baglanti('0', ana, misafir ? 'Kulüp' : 'Ana sayfa');
  }

  // Uzun sayfalarda aşağı inmeden geri dönebilmek için üstte de bağlantı durur
  const ust =
    adres.pathname === '/'
      ? ''
      : `<div class="u"><a href="${kacis(geri?.[0] ?? '/')}">&lt; Geri</a> | <a href="${ana}">${misafir ? 'Kulüp' : 'Ana sayfa'}</a></div>\n`;

  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${kacis(baslik)}</title>
<style>${STIL}input[type=submit],select{max-width:100%;white-space:normal;font-size:15px}form{margin:4px}input[type=text],input:not([type]){max-width:90%}.sd{width:100%;table-layout:fixed}.sd td{width:auto}.x{width:100%;table-layout:fixed}.x td{width:auto}
${ekran[0] === '1' ? 'body,.u{background:#10191c;color:#fff}td b[style]{color:#000}a{color:#9ddcff}.k{color:#d1e2e6}' : ''}
${ekran[1] === '1' ? 'body,h1,h2,.m a,input,textarea{font-size:19px}.k{font-size:16px}' : ''}</style>
</head>
<body bgcolor="#ffffff" text="#000000" link="#0033a0">
<h1>${kacis(baslik)}</h1>
${ust}${icerik}
${zaman ? `<div class="k">Güncellendi: ${kacis(zaman)}</div>\n` : ''}${menu}${adres.pathname === '/' && baslik === 'Gündem' ? '<div class="k">Site güncellemesi<br>13 Aralık 2026</div>' : ''}</body>
</html>
`;
}
