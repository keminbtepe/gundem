/** Aynı tohumla hep aynı sırayı veren rastgele sayı üreteci. */
export function uretec(tohum) {
  let a = tohum >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function karistir(liste, rastgele) {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rastgele() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Adresten gelen sayıyı sınırlar içinde tutar. */
export function sayi(deger, en = 0, cok = Number.MAX_SAFE_INTEGER, yoksa = en) {
  const n = Number.parseInt(deger ?? '', 10);
  return Number.isInteger(n) ? Math.min(Math.max(n, en), cok) : yoksa;
}

export const yeniTohum = () => Math.floor(Math.random() * 1_000_000);

// Türkiye saatine göre gün numarası; günlük içerikler buna göre döner
export const gunSirasi = () => Math.floor((Date.now() + 3 * 3600_000) / 86_400_000);
