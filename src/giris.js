import { kacis, sayfa } from './sayfa.js';

const CEREZ_SURESI = 30 * 24 * 3600; // saniye
const metinBayt = (metin) => new TextEncoder().encode(metin);
const onaltilik = (tampon) => [...new Uint8Array(tampon)].map((b) => b.toString(16).padStart(2, '0')).join('');

async function esit(a, b) {
  const [x, y] = await Promise.all(
    [a, b].map(async (m) => new Uint8Array(await crypto.subtle.digest('SHA-256', metinBayt(m)))),
  );
  return x.reduce((fark, bayt, i) => fark | (bayt ^ y[i]), 0) === 0;
}

/**
 * Çerez değeri gizli anahtarla imzalanır: kısa kod bilinse bile çerez
 * tahmin edilemez, yani deneme yalnız hız sınırlı giriş formundan yapılabilir.
 */
async function cerezDegeri(env) {
  const gizli = await crypto.subtle.importKey(
    'raw',
    metinBayt(env.ANAHTAR),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  return onaltilik(await crypto.subtle.sign('HMAC', gizli, metinBayt(env.KOD)));
}

/** Art arda deneme ile kod bulunmasını yavaşlatır: adres başına ve toplamda. */
async function sinirAsildi(istek, env) {
  const ip = istek.headers.get('cf-connecting-ip') ?? 'yerel';
  if (env.GIRIS && !(await env.GIRIS.limit({ key: ip })).success) return true;
  return Boolean(env.GENEL) && !(await env.GENEL.limit({ key: 'hepsi' })).success;
}

// Sitenin dışına yönlendirme yapılamaz
function donusAdresi(hedef, taban) {
  let url;
  try {
    url = new URL(hedef || '/', taban);
  } catch {
    return '/';
  }
  if (url.origin !== new URL(taban).origin || url.pathname === '/giris') return '/';
  return url.pathname.replace(/^\/+/, '/') + url.search;
}

function girisSayfasi(url, donus, mesaj = '', durum = 200) {
  const icerik = `<div>
${mesaj ? `<p><b>${kacis(mesaj)}</b></p>` : ''}
<form method="post" action="/giris?d=${encodeURIComponent(donus)}">
<p><label>Giriş kodu<br><input type="password" name="kod" inputmode="numeric" size="10"></label></p>
<p><input type="submit" value="Gir"></p>
</form>
</div>`;
  return new Response(sayfa({ baslik: 'Giriş', adres: new URL('/', url), icerik, yenile: false }), {
    status: durum,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'private, no-store',
      'x-robots-tag': 'noindex, nofollow',
      'referrer-policy': 'same-origin',
    },
  });
}

/**
 * Giriş yapılmışsa null, değilse dönülecek yanıt: kod formu ya da
 * doğru koddan sonra çerez veren yönlendirme.
 */
const misafirYollari = new Set([
  '/hafif',
  '/menu',
  '/kapisma',
  '/videolar',
  '/video-indir',
  '/soz',
  '/kulup',
  '/futbol',
  '/spor',
  '/kilavuz',
  '/rehber',
  '/ayar',
  '/mini',
  '/kariyer',
  '/oyun',
  '/oku',
  '/xox',
  '/sudoku',
  '/mayin',
  '/2048',
  '/onbes',
  '/hafiza',
  '/tahmin',
  '/asmaca',
  '/yarisma',
  '/kitap',
  '/sikildim',
  '/okuma',
  '/tefrika',
  '/hikaye',
  '/fikra',
  '/hoca',
  '/bilmece',
  '/rastgele',
  '/tarih',
  '/son',
  '/yenilik',
  '/gundem',
  '/turkiye',
  '/dunya',
  '/teknoloji',
  '/yasam',
  '/ekonomi',
  '/kultur',
]);
export async function girisDenetle(istek, env, rol = {}) {
  const url = new URL(istek.url);
  // Kod ve anahtar tanımlanmamışsa site kapalı kalır
  if (!env?.KOD || !env.ANAHTAR) return girisSayfasi(url, '/', 'Giriş kodu tanımlı değil.', 503);

  const misafirAcik = env.OYUN_KODU && env.OYUN_KODU !== env.KOD;
  const oyunImzasi = () => cerezDegeri({ ANAHTAR: env.ANAHTAR + ':arkadas', KOD: env.OYUN_KODU });

  if (url.pathname === '/giris' && istek.method === 'POST') {
    const donus = donusAdresi(url.searchParams.get('d'), url);
    if (await sinirAsildi(istek, env)) {
      return girisSayfasi(url, donus, 'Çok fazla deneme. Bir dakika sonra deneyin.', 429);
    }
    const girilen = (await istek.formData().catch(() => {
      console.warn('gundem:giris-form');
      return null;
    }))?.get('kod');
    const kod = typeof girilen === 'string' ? girilen.trim() : '';
    const misafir = misafirAcik && (await esit(kod, env.OYUN_KODU));
    if (!misafir && !(await esit(kod, env.KOD))) {
      return girisSayfasi(url, donus, 'Kod yanlış.');
    }
    const guvenli = url.protocol === 'https:' ? '; Secure' : '';
    return new Response(null, {
      status: 303,
      headers: {
        location: misafir
          ? misafirYollari.has(donus.split('?')[0])
            ? donus
            : donus === '/'
              ? '/menu'
              : '/kapisma'
          : donus,
        'set-cookie': misafir
          ? `rakip=${await oyunImzasi()}; Path=/; Max-Age=86400; HttpOnly; SameSite=Lax${guvenli}`
          : `giris=${await cerezDegeri(env)}; Path=/; Max-Age=${CEREZ_SURESI}; HttpOnly; SameSite=Lax${guvenli}`,
        'cache-control': 'no-store',
      },
    });
  }

  const cerez = (istek.headers.get('cookie') ?? '').match(/(?:^|;\s*)giris=([0-9a-f]{64})/)?.[1];
  if (cerez && (await esit(cerez, await cerezDegeri(env)))) return null;
  if (misafirAcik && misafirYollari.has(url.pathname)) {
    const rakip = istek.headers.get('cookie')?.match(/(?:^|;\s*)rakip=([0-9a-f]{64})/)?.[1];
    if (rakip && (await esit(rakip, await oyunImzasi()))) {
      rol.misafir = true;
      return null;
    }
  }
  return girisSayfasi(url, donusAdresi(url.pathname + url.search, url));
}
