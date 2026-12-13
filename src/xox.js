import { baglanti } from './sayfa.js';

const HATLAR = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6],
];
const BOS_TAHTA = '---------';

export function kazanan(tahta) {
  const hat = HATLAR.find((h) => tahta[h[0]] !== '-' && h.every((i) => tahta[i] === tahta[h[0]]));
  return hat ? tahta[hat[0]] : '';
}

const koy = (tahta, i, isaret) => tahta.slice(0, i) + isaret + tahta.slice(i + 1);

function telefonunHamlesi(tahta, sans) {
  const bos = [...tahta].flatMap((k, i) => (k === '-' ? [i] : []));
  const bitiren = (isaret) => bos.find((i) => kazanan(koy(tahta, i, isaret)) === isaret);

  const kazandiran = bitiren('O');
  if (kazandiran !== undefined) return kazandiran;
  // Arada bir dalgın davransın ki yenilebilsin
  if (sans() < 0.3) return bos[Math.floor(sans() * bos.length)];
  return bitiren('X') ?? [4, 0, 2, 6, 8].find((i) => tahta[i] === '-') ?? bos[0];
}

/** Adresten gelen tahtaya oyuncunun hamlesini ve telefonun cevabını işler. */
export function xoxOyna(ham, hamle, sans = Math.random) {
  const say = (t, k) => [...t].filter((c) => c === k).length;
  let tahta =
    /^[XO-]{9}$/.test(ham) && say(ham, 'X') === say(ham, 'O') ? ham : BOS_TAHTA;

  const i = Number(hamle) - 1;
  if (Number.isInteger(i) && tahta[i] === '-' && !kazanan(tahta)) {
    tahta = koy(tahta, i, 'X');
    if (!kazanan(tahta) && tahta.includes('-')) {
      tahta = koy(tahta, telefonunHamlesi(tahta, sans), 'O');
    }
  }
  return tahta;
}

export function xoxSayfasi(soru) {
  const tahta = xoxOyna(soru.get('t') ?? '', soru.get('h'));
  const galip = kazanan(tahta);
  const bitti = galip || !tahta.includes('-');
  const sonuc = galip === 'X' ? 'Kazandın!' : galip === 'O' ? 'Telefon kazandı.' : bitti ? 'Berabere.' : 'Sen X’sin. Üçünü yan yana diz: kare numarasına bas.';

  const kare = (k, i) =>
    k !== '-' || bitti
      ? `<b>${k === '-' ? '&nbsp;' : k}</b>`
      : `<a href="/xox?t=${tahta}&amp;h=${i + 1}" accesskey="${i + 1}">${i + 1}</a>`;
  const satirlar = [0, 3, 6]
    .map((b) => `<tr>${[0, 1, 2].map((s) => `<td>${kare(tahta[b + s], b + s)}</td>`).join('')}</tr>`)
    .join('');

  return {
    baslik: 'XOX',
    icerik: `<div><p>${sonuc}</p><table class="x" border="1">${satirlar}</table></div>
${baglanti('*', `/xox?t=${BOS_TAHTA}`, 'Yeni oyun')}`,
    yenile: false,
    durum: `t=${tahta}`,
  };
}

